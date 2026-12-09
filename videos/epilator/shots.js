// مكنة إزالة الشعر: مشهد لكل سطر (0 لـ21)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// قطاع الجلد مع أسطوانة الملاقيط (skinSec + drumSec) للسطور 2–3 و7–14، المكنة من قدام (epil) للسطور 0 و4–5 و15–16.
var STILL = {};
var MILK = "#fbfaf2";
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function E(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function card(x, y, w, h, fill) { return R(x + 5, y + 6, w, h, INK, 0, 14) + R(x, y, w, h, fill || "#f8f2e4", 2.6, 14); }
function tag(text, x, y, k, col, sz, fill) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.62 + 40; return G(x, y, k, card(-w / 2, -sz * 0.9, w, sz * 1.8, fill) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
function along(P, p) {
  var L = [0], i; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  var tgt = clamp(p) * L[L.length - 1]; for (i = 1; i < P.length; i++) if (L[i] >= tgt) { var k = (tgt - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]; }
  return P[P.length - 1];
}
function poly(P) { return P.map(function (q, i) { return (i ? "L" : "M") + f(q[0]) + " " + f(q[1]); }).join(" "); }
function smooth(P) { var d = "M" + f(P[0][0]) + " " + f(P[0][1]); for (var i = 0; i < P.length - 1; i++) { var p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)]; d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6) + " " + f(p1[1] + (p2[1] - p0[1]) / 6) + " " + f(p2[0] - (p3[0] - p1[0]) / 6) + " " + f(p2[1] - (p3[1] - p1[1]) / 6) + " " + f(p2[0]) + " " + f(p2[1]); } return d; }
function tube(P, w, col) { var d = smooth(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 3.4) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
function flow(P, t, n, col, sp, r, maxp, stroke) { var s = ""; for (var i = 0; i < n; i++) { var p = ((t * (sp || 0.35) + i / n) % 1) * (maxp == null ? 1 : maxp), q = along(P, p); s += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + (r || 5) + '" fill="' + (col || DRUG) + '" stroke="' + (stroke || INK) + '" stroke-width="1.2"/>'; } return s; }
function wrap(v, a, b) { var w = b - a; return a + (((v - a) % w) + w) % w; }
function pbub(x, y, k, inner) { k = pop(k); return k <= 0 ? "" : G(x, y, k, inner); }
function clipD(d, inner) { var id = "cd" + (++CLIPN); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function nb(text, x, y, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = (sz || 22) * 1.45; var w = text.length * sz * 0.56 + 28; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')"><rect x="' + f(-w / 2) + '" y="' + f(-sz * 0.95) + '" width="' + f(w) + '" height="' + f(sz * 1.6) + '" rx="5" fill="' + INK + '"/><text x="0" y="' + f(sz * 0.32) + '" text-anchor="middle" style="font:800 ' + sz + 'px Noto Sans Arabic;fill:#fff;direction:rtl">' + text + '</text></g>'; }
function check(x, y, k) { return pbub(x, y, k, circle(0, 0, 46, OLIVE, false, 3) + '<path d="M-20 2 L-6 16 L22 -14" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); }
function counter(u, d0, d1, a, b) { return Math.round(lerp(a, b, ease((u - d0) / (d1 - d0)))); }
function dropS(x, y, s, col) { return G(x, y, s || 1, shape("M0 -34 C14 -12 22 0 22 12 A22 22 0 0 1 -22 12 C-22 0 -14 -12 0 -34 Z", col || MILK, false, 2.4) + '<path d="M-10 8 a10 10 0 0 0 8 12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'); }
function heart(x, y, s, col) { return G(x, y, s, shape("M0 18 C-30 -4 -26 -26 -12 -26 C-4 -26 0 -18 0 -14 C0 -18 4 -26 12 -26 C26 -26 30 -4 0 18 Z", col || ORANGE, false, 2.4)); }
function qMark(x, y, k, t, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 1), circle(0, 0, 58, BONE, false, 3) + T("؟", 0, 32, 96, ORANGE, 900), Math.sin((t || 0) * 3) * 8); }
function bubble(text, x, y, k, sz, tx) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.6 + 40; return G(x, y, k, '<path d="M' + f(-w / 2 + 14) + ' ' + f(-sz) + ' H' + f(w / 2 - 14) + ' Q' + f(w / 2) + ' ' + f(-sz) + ' ' + f(w / 2) + ' ' + f(-sz + 14) + ' V' + f(sz - 14) + ' Q' + f(w / 2) + ' ' + f(sz) + ' ' + f(w / 2 - 14) + ' ' + f(sz) + ' H' + f((tx || 0) + 14) + ' L' + f(tx || 0) + ' ' + f(sz + 26) + ' L' + f((tx || 0) - 4) + ' ' + f(sz) + ' H' + f(-w / 2 + 14) + ' Q' + f(-w / 2) + ' ' + f(sz) + ' ' + f(-w / 2) + ' ' + f(sz - 14) + ' V' + f(-sz + 14) + ' Q' + f(-w / 2) + ' ' + f(-sz) + ' ' + f(-w / 2 + 14) + ' ' + f(-sz) + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="2.6"/>' + T(text, 0, sz * 0.36, sz, INK, 800)); }
function zzz(x, y, t, k, col) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 3; i++) { var p = (t * 0.45 + i / 3) % 1; s += op(k * Math.sin(p * Math.PI), T("z", x + p * 40 + i * 4, y - p * 70, 20 + p * 22, col || BLUE, 900)); } return s; }
function hsh(i) { var x = Math.sin(i * 91.7 + 7.3) * 43758.5; return x - Math.floor(x); }
var LEGC = "#f0c6a8", LEGS = "#dea585", HAIRC = "#3a2a1e", DEV = "#f7f1f2", DEVP = "#d98fa6", DEVD = "#b8607c", METAL = "#c3c6ca", METALD = "#8d9196", LED = "#5fb0e8";
var EPI = "#efbfa2", DERM = "#f6d9c8", FAT = "#f3dc8e", SHEATH = "#e6b39b", BULB = "#c98a6e", NERVE = "#e0b13a", SEPIA = "#e2cfa6", GOLD = "#d4a537", AMBER = "#d9902a";
var SK = 640;   // سطح الجلد في القطاع
var HX = [50, 140, 230, 320, 410, 500, 590];

// ── المكنة من قدام: الأصل في نص الأسطوانة، والجسم لتحت ──────────
function epil(x, y, s, rot, t, o) {
  o = o || {}; var sp = o.speed == null ? 1 : o.speed, d = "";
  d += '<path d="M-52 34 C-66 120 -58 220 -44 300 C-38 330 38 330 44 300 C58 220 66 120 52 34 Z" fill="' + DEV + '" stroke="' + INK + '" stroke-width="2.6"/>';
  d += '<path d="M-52 34 C-66 120 -58 220 -44 300 C-42 312 -34 320 -24 324 C-40 240 -44 130 -36 40 Z" fill="' + DEVP + '" stroke="' + INK + '" stroke-width="1.6"/>';
  d += '<path d="M52 34 C66 120 58 220 44 300 C42 312 34 320 24 324 C40 240 44 130 36 40 Z" fill="' + DEVP + '" stroke="' + INK + '" stroke-width="1.6"/>';
  d += '<path d="M-20 60 C-24 140 -22 220 -14 290" stroke="#fff" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round"/>';
  var on = o.on == null ? 1 : o.on;
  d += circle(0, 150, 20, "#eee6e8", false, 2.2) + '<circle cx="0" cy="150" r="13" fill="' + DEVD + '"/>' + '<circle cx="0" cy="150" r="24" fill="none" stroke="' + LED + '" stroke-width="3" opacity="' + f(on * (0.5 + 0.5 * Math.sin(t * 5))) + '"/>';
  d += R(-78, -48, 156, 84, "#ece3e5", 2.6, 26);
  // الأسطوانة: ملاقيط بتلف (صفوف بتطلع لفوق)
  var id = "dr" + (++CLIPN);
  d += '<clipPath id="' + id + '"><rect x="-62" y="-34" width="124" height="52" rx="10"/></clipPath>' + R(-62, -34, 124, 52, METAL, 2.2, 10);
  d += '<g clip-path="url(#' + id + ')">';
  var ph = (t * 60 * sp) % 13;
  for (var r = -1; r < 6; r++) { var yy = -34 + r * 13 - ph; for (var c = 0; c < 10; c++) { var xx = -56 + c * 12.4 + (r % 2 ? 6 : 0); d += '<rect x="' + f(xx) + '" y="' + f(yy) + '" width="4" height="9" fill="' + METALD + '"/><rect x="' + f(xx + 4.6) + '" y="' + f(yy) + '" width="4" height="9" fill="#e9ecef"/>'; } }
  d += '<rect x="-62" y="-34" width="124" height="52" fill="url(#hatch)" opacity=".25"/></g>';
  if (o.rollers) { var vb = o.vib || 0; for (var k = 0; k < 7; k++) { var jx = Math.sin(t * 40 + k) * 2.2 * vb; d += E(-54 + k * 18 + jx, 28, 8, 7, "#f2d7df", 1.8); } }
  d += R(-30, 40, 60, 5, LED, 0, 2, ' opacity="' + f(on * (0.55 + 0.45 * Math.sin(t * 6))) + '"');
  return G(x, y, s, d, rot);
}
// المكنة من الجنب: الأسطوانة دايرة فوق
function epilSide(x, y, s, rot, t) {
  var d = '<path d="M-30 24 C-40 120 -36 220 -26 300 C-22 330 22 330 26 300 C36 220 40 120 30 24 Z" fill="' + DEV + '" stroke="' + INK + '" stroke-width="2.6"/>';
  d += '<path d="M10 40 C18 140 16 220 12 300" stroke="' + DEVP + '" stroke-width="12" fill="none" stroke-linecap="round"/>';
  d += R(-40, -40, 80, 70, "#ece3e5", 2.6, 22) + circle(0, -18, 28, METAL, false, 2.2);
  for (var i = 0; i < 8; i++) { var a = t * 8 + i * Math.PI / 4; d += line(18 * Math.cos(a), -18 + 18 * Math.sin(a), 26 * Math.cos(a), -18 + 26 * Math.sin(a), METALD, 3); }
  return G(x, y, s, d, rot);
}
function razor(x, y, s, rot) {
  var d = R(-8, 0, 16, 200, "#5b7fa3", 2.4, 6) + '<rect x="-8" y="0" width="16" height="200" fill="url(#hatch)" opacity=".4"/>' + R(-50, -28, 100, 30, "#e9ecef", 2.4, 6) + line(-44, -18, 44, -18, METALD, 2) + line(-44, -10, 44, -10, METALD, 2);
  return G(x, y, s, d, rot);
}
// رجل (سمانة) بالعرض فيها شعر، والشعر اللي x بتاعه أقل من clearTo بيختفي
function leg(t, o) {
  o = o || {}; var d = '<path d="M-200 520 C100 500 400 520 840 560 L840 690 C600 700 420 760 220 740 C80 726 -60 700 -200 700 Z" fill="' + LEGC + '" stroke="' + INK + '" stroke-width="2.6"/>';
  d += '<path d="M-200 680 C-60 690 80 712 220 724 C420 742 600 684 840 676 L840 690 C600 700 420 760 220 740 C80 726 -60 700 -200 700 Z" fill="url(#hatch)" opacity=".45"/>';
  var cl = o.clear == null ? -999 : o.clear, s = "";
  for (var i = 0; i < 90; i++) { var hx = -180 + (i % 30) * 34 + hsh(i) * 18, hy = 548 + Math.floor(i / 30) * 52 + hsh(i + 50) * 30; if (hx < cl) continue; s += line(hx, hy, hx + 8, hy - 12, HAIRC, 2.2); }
  return d + s;
}
// ── قطاع الجلد ──────────────────────────────────────────────
// o.hair(i) بيرجع {len: طول اللي فوق الجلد, w: تخن, gone: مفيش شعرة, tip: لو الشعرة لسه طالعة (y)}، o.lean ميل الشعر
function follicle(x) { return '<path d="M' + f(x - 11) + ' ' + SK + ' L' + f(x - 11) + ' 800 L' + f(x + 11) + ' 800 L' + f(x + 11) + ' ' + SK + ' Z" fill="' + SHEATH + '" stroke="' + INK + '" stroke-width="1.6"/>' + E(x, 815, 18, 20, BULB, 2) + E(x, 826, 8, 7, "#b8483e", 1.4); }
function hairPath(P, w) { var d = poly(P); return '<path d="' + d + '" stroke="' + HAIRC + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
function hairRoot(x, y, w) { return E(x, y, w * 1.4 + 2, w * 1.8 + 3, "#5a3a28", 1.4); }
function skinSec(t, o) {
  o = o || {}; var s = paper();
  s += R(-300, SK + 26, 1240, 200, DERM, 0, 0) + '<rect x="-300" y="' + (SK + 26) + '" width="1240" height="200" fill="url(#hatch)" opacity=".18"/>';
  s += R(-300, SK + 226, 1240, 300, FAT, 0, 0);
  for (var i = 0; i < 16; i++) s += E(-260 + i * 72 + (i % 2) * 20, SK + 270 + (i % 3) * 40, 34, 22, "#f7e6a8", 1.4);
  s += R(-300, SK, 1240, 26, EPI, 0, 0) + line(-300, SK, 940, SK, INK, 2.6) + line(-300, SK + 26, 940, SK + 26, INK, 1.2, ' opacity=".5"');
  // عصب صغير
  s += '<path d="M-300 ' + (SK + 190) + ' C0 ' + (SK + 170) + ' 300 ' + (SK + 210) + ' 940 ' + (SK + 180) + '" stroke="' + NERVE + '" stroke-width="5" fill="none" opacity=".8"/>';
  var lean = o.lean || 0;
  for (var j = 0; j < HX.length; j++) {
    var x = HX[j], h = o.hair ? o.hair(j) : {}; s += follicle(x);
    if (h.gone || h.custom) continue;
    var w = h.w || 4.5, len = h.len == null ? 70 : h.len, top = h.tip == null ? SK - len : h.tip;
    var P = [[x, 806], [x, Math.max(top, SK)]]; if (top < SK) P.push([x + lean * (SK - top) / 70, top]);
    s += hairRoot(x, 806, w) + hairPath(P, w);
  }
  return s;
}
// أسطوانة الملاقيط من الجنب (قطاع): ang زاوية الملقاط رقم 0 بالدرجات (90 = لتحت ناحية الجلد)
var NT = 10;
function gapAt(a) { a = ((a % 360) + 360) % 360; var c = clamp(1 - Math.abs(a - 95) / 22), o2 = clamp((a - 150) / 30); return a < 95 ? lerp(12, 1.5, clamp((a - 50) / 40)) : (a < 160 ? 1.5 : lerp(1.5, 12, clamp((a - 160) / 30))); }
function drumSec(cx, cy, r, ang, t, o) {
  o = o || {}; var s = circle(cx, cy, r + 10, "#ece3e5", false, 2.6) + circle(cx, cy, r * 0.42, METALD, false, 2.2) + circle(cx, cy, 8, INK, false, 0);
  for (var i = 0; i < NT; i++) {
    var a = ang + i * 360 / NT, rad = a * Math.PI / 180, g = gapAt(a), ux = Math.cos(rad), uy = Math.sin(rad), px = -uy, py = ux;
    var hl = o.hl === i;
    for (var sd = -1; sd <= 1; sd += 2) {
      var ox = px * sd * (g / 2 + 3), oy = py * sd * (g / 2 + 3);
      s += '<path d="M' + f(cx + ux * r * 0.45 + ox) + ' ' + f(cy + uy * r * 0.45 + oy) + ' L' + f(cx + ux * r + ox) + ' ' + f(cy + uy * r + oy) + '" stroke="' + INK + '" stroke-width="8" stroke-linecap="round"/>';
      s += '<path d="M' + f(cx + ux * r * 0.45 + ox) + ' ' + f(cy + uy * r * 0.45 + oy) + ' L' + f(cx + ux * r + ox) + ' ' + f(cy + uy * r + oy) + '" stroke="' + (hl ? ORANGE : (sd < 0 ? METAL : "#e9ecef")) + '" stroke-width="5" stroke-linecap="round"/>';
    }
  }
  return s;
}
// شعرة بيشدها ملقاط: a زاوية الملقاط، والشعرة بتمشي على طريق الجريب ثم قوس الأسطوانة
function pulledHair(x, cx, cy, r, a, w, fly, t) {
  var P = [[x, 806], [x, SK]], n = 0;
  for (var b = 90; b <= a; b += 4) P.push([cx + r * Math.cos(b * Math.PI / 180), cy + r * Math.sin(b * Math.PI / 180)]);
  P.push([cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)]);
  var Lt = 0; for (var i = 1; i < P.length; i++) Lt += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
  var start = Math.max(0, (Lt - 166) / Lt), Q = [], K = 24;
  for (var k = 0; k <= K; k++) Q.push(along(P, lerp(start, 1, k / K)));
  var root = Q[0], tip = Q[Q.length - 1];
  // الطرف اللي برا الملقاط (الجزء اللي كان فوق الجلد) داخل جوه الأسطوانة
  var rad = a * Math.PI / 180; Q.push([tip[0] - Math.cos(rad) * 40, tip[1] - Math.sin(rad) * 40]);
  var g = hairRoot(root[0], root[1], w) + hairPath(Q, w);
  if (fly > 0) { g = '<g opacity="' + f(1 - fly) + '" transform="translate(' + f(-160 * fly) + ' ' + f(-200 * fly + 260 * fly * fly) + ') rotate(' + f(-120 * fly) + ' ' + f(tip[0]) + ' ' + f(tip[1]) + ')">' + g + '</g>'; }
  return { svg: g, root: root, tip: tip };
}
// مخ بسيط
function brain(x, y, s) { var d = '<path d="M-90 10 C-100 -50 -50 -80 0 -74 C50 -84 100 -50 92 6 C96 46 60 66 20 60 C0 72 -30 70 -46 58 C-80 60 -96 40 -90 10 Z" fill="#f2b9b4" stroke="' + INK + '" stroke-width="2.6"/>';
  d += '<path d="M-60 -30 q14 -14 28 0 t28 0 M-70 4 q16 -12 30 2 t30 0 t30 -2 M-30 34 q12 -10 26 0 t26 0 M0 -70 C-6 -30 6 0 0 58" stroke="' + INK + '" stroke-width="1.8" fill="none" opacity=".6"/>'; return G(x, y, s, d); }
// عمود فرعوني
function column(x, yB, h) { var d = R(x - 26, yB - h, 52, h, "#e8d3a6", 2.4, 2) + '<rect x="' + f(x - 26) + '" y="' + f(yB - h) + '" width="52" height="' + f(h) + '" fill="url(#hatch)" opacity=".25"/>';
  d += '<path d="M' + f(x - 26) + ' ' + f(yB - h) + ' C' + f(x - 60) + ' ' + f(yB - h - 30) + ' ' + f(x - 50) + ' ' + f(yB - h - 60) + ' ' + f(x - 44) + ' ' + f(yB - h - 66) + ' L' + f(x + 44) + ' ' + f(yB - h - 66) + ' C' + f(x + 50) + ' ' + f(yB - h - 60) + ' ' + f(x + 60) + ' ' + f(yB - h - 30) + ' ' + f(x + 26) + ' ' + f(yB - h) + ' Z" fill="#c9a66a" stroke="' + INK + '" stroke-width="2.4"/>';
  for (var i = 0; i < 3; i++) d += line(x - 26, yB - h * (0.3 + i * 0.12), x + 26, yB - h * (0.3 + i * 0.12), ORANGE, 2.2);
  return d; }
function temple(t) { var s = '<rect x="-600" y="-600" width="1840" height="2000" fill="#f2dfb4"/>' + sunS(520, 220, 50, t);
  s += '<path d="M-600 900 C-200 860 200 880 1240 860 L1240 1400 L-600 1400 Z" fill="#e0c088" stroke="' + INK + '" stroke-width="2.4"/>';
  s += R(40, 380, 560, 50, "#d8bd88", 2.6, 2) + '<rect x="40" y="380" width="560" height="50" fill="url(#hatch)" opacity=".3"/>';
  for (var i = 0; i < 4; i++) s += column(110 + i * 140, 900, 404);
  for (var k = 0; k < 5; k++) { var ax = 120 + k * 100; s += '<path d="M' + ax + ' 392 c-10 0 -10 14 0 14 c10 0 10 -14 0 -14 M' + (ax - 12) + ' 408 h24 M' + ax + ' 406 v18" stroke="' + INK + '" stroke-width="2.6" fill="none"/>'; }
  return s + dots(t, -100, 860, 840, 80, 20, "#c9a66a", 0.6); }
// ست فرعونية من الجنب (وشها يمين)
function pharaoWoman(x, y, s, t, pull) {
  var d = '<path d="M-60 120 C-70 220 -80 330 -90 420 L90 420 C80 330 70 220 60 120 Z" fill="#fbf6ea" stroke="' + INK + '" stroke-width="2.4"/>';
  d += '<path d="M-62 110 C-40 150 40 150 62 110 C60 90 -60 90 -62 110 Z" fill="' + GOLD + '" stroke="' + INK + '" stroke-width="2.2"/>';
  for (var i = 0; i < 3; i++) d += '<path d="M' + (-56 + i * 4) + ' ' + (112 + i * 8) + ' C-30 ' + (150 + i * 8) + ' 30 ' + (150 + i * 8) + ' ' + (56 - i * 4) + ' ' + (112 + i * 8) + '" stroke="' + (i % 2 ? "#3f8f8a" : "#b8483e") + '" stroke-width="3" fill="none"/>';
  d += R(-12, 60, 26, 40, "#c98a5e", 2, 6);
  d += '<path d="M-30 -20 C-30 -70 40 -70 46 -20 L50 10 L58 22 L48 28 L46 46 C40 66 10 70 -10 62 Z" fill="#c98a5e" stroke="' + INK + '" stroke-width="2.4"/>';
  d += '<path d="M24 0 L40 -2 M22 4 L44 2" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>' + E(32, 2, 4, 3, INK, 0);
  d += '<path d="M-40 -40 C-36 -86 50 -86 50 -30 L40 -30 C40 -50 0 -54 -6 -30 L-6 80 L-52 80 C-56 40 -50 0 -40 -40 Z" fill="#1f1b18" stroke="' + INK + '" stroke-width="2.2"/>';
  d += R(-44, -62, 90, 8, GOLD, 1.6, 3);
  // دراع ماسك الحلاوة
  var py = Math.sin(t * 2.2) * 8;
  d += '<path d="M30 140 C70 170 100 190 130 ' + f(186 + py) + '" stroke="' + INK + '" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M30 140 C70 170 100 190 130 ' + f(186 + py) + '" stroke="#c98a5e" stroke-width="12" fill="none" stroke-linecap="round"/>';
  return G(x, y, s, d);
}
function bowl(x, y, s, t) { var d = '<path d="M-90 0 C-86 60 86 60 90 0 Z" fill="#c8623f" stroke="' + INK + '" stroke-width="2.6"/>' + '<path d="M-90 0 C-86 60 86 60 90 0 Z" fill="url(#hatch)" opacity=".35"/>' + E(0, 0, 90, 16, AMBER, 2.4) + E(-20, -2, 30, 5, "#f0c070", 0, ' opacity=".8"'); return G(x, y, s, d); }
function lemon(x, y, s) { return G(x, y, s, E(0, 0, 40, 28, "#f2d14a", 2.4) + '<path d="M38 -4 l12 -4 M-38 4 l-10 4" stroke="' + INK + '" stroke-width="2.4"/>' + E(-10, -8, 14, 6, "#fff3a0", 0)); }
function sugar(x, y, s) { var d = '<path d="M-60 0 C-40 -60 40 -60 60 0 Z" fill="#fbfaf2" stroke="' + INK + '" stroke-width="2.4"/>'; for (var i = 0; i < 14; i++) d += R(-40 + hsh(i) * 76, -36 + hsh(i + 9) * 30, 6, 6, "#fff", 1, 1); return G(x, y, s, d); }

function cal2(x, y, txt, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 34; var w = Math.max(130, txt.length * sz * 0.62 + 30); return G(x, y, k, R(-w / 2, -70, w, 140, BONE, 2.4, 6) + R(-w / 2, -70, w, 36, TERRA, 2.4, 6) + '<circle cx="-30" cy="-70" r="6" fill="' + INK + '"/><circle cx="30" cy="-70" r="6" fill="' + INK + '"/>' + T(txt, 0, 40, sz, INK, 900)); }
// ══ المشاهد ═════════════════════════════════════════════════
// 0: المكنة ماشية على الرجل والشعر بيختفي وراها
shot(0, camMove([320, 600, 1.0], [330, 600, 1.12]), function (u, d, t) {
  var px = lerp(-40, 560, ease(u / (d + 0.3)));
  return paper() + leg(t, { clear: px + 50 }) + epil(px, 600, 0.9, -90, t, {}) + tag("من جذوره", 320, 330, (u - 0.6) / 0.4, ORANGE, 32);
});
// 1: الموس: يومين / المكنة: أسابيع
shot(1, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + line(40, 560, 600, 560, INK, 2, ' stroke-dasharray="10 8"');
  s += razor(170, 300 + Math.sin(t * 6) * 10, 1.0, 20) + cal2(440, 330, "يومين", (u - 0.5) / 0.4, 40);
  s += epil(170, 700, 0.75, 0, t, {}) + cal2(440, 780, "أسابيع", (u - 1.6) / 0.4, 40);
  return s + qMark(320, 560, (u - 2.4) / 0.4, t, 0.6);
});
// 2: الموس بيقص فوق الجلد بس، والجذر جوه
shot(2, camMove([320, 640, 1.05], [320, 700, 1.15]), function (u, d, t) {
  var rx = lerp(760, -120, ease((u - 0.2) / 1.6));
  var s = skinSec(t, { hair: function (j) { return HX[j] > rx ? { len: 5 } : { len: 70 }; } });
  for (var j = 0; j < HX.length; j++) if (HX[j] > rx) { var q = clamp((HX[j] - rx) / 300); s += op(1 - q, line(HX[j] + q * 40, SK - 6 - q * 80, HX[j] + q * 40 + 10, SK - 70 - q * 80, HAIRC, 4.5)); }
  s += razor(rx, SK - 30, 1.1, -90);
  s += ring(410, 815, 40, t, ease((u - 2.0) / 0.6)) + label(410, 840, 470, 960, "الجذر", ORANGE, ease((u - 2.2) / 0.6), 26);
  return s + tag("فوق الجلد بس", 320, 420, (u - 1.0) / 0.4, BLUE, 28);
});
// 3: المكنة مش بتقص… بتشد
shot(3, camMove([320, 600, 1.0], [320, 620, 1.08]), function (u, d, t) {
  var cy = lerp(220, SK - 120, ease((u - 1.0) / 0.8));
  var s = skinSec(t, {});
  s += drumSec(320, cy, 120, t * 30, t);
  s += razor(140, 260, 0.6, 20) + crossMark(140, 260, 1, ease(u / 0.4));
  return s + tag("مش بتقص", 470, 250, (u - 0.2) / 0.3, ORANGE, 26) + op(ease((u - 1.8) / 0.3), arrow(520, 560, 520, 380, ORANGE, 6, 1)) + tag("بتشد", 520, 340, (u - 1.9) / 0.3, OLIVE, 32);
});
// 4: الأسطوانة فيها لحد ٤٠ ملقاط
shot(4, camMove([320, 600, 1.45], [320, 600, 1.6]), function (u, d, t) {
  var n = counter(u, 0.9, 2.2, 0, 40), s = paper() + epil(320, 560, 1.4, 0, t, { speed: 0.4 });
  s += label(380, 540, 330, 420, "أسطوانة", OLIVE, ease((u - 0.3) / 0.5), 20) + numBox(ar(n) + " ملقاط", 320, 800, (u - 1.2) / 0.3, 22);
  return s;
});
// 5: من جوه: موتور وتروس بيلفوا الأسطوانة
shot(5, camMove([320, 560, 1.15], [320, 560, 1.25]), function (u, d, t) {
  var s = paper(), sp = 1.2;
  var body = '<path d="M-150 -40 C-180 200 -160 460 -120 640 C-100 700 100 700 120 640 C160 460 180 200 150 -40 Z" fill="' + DEV + '" fill-opacity=".55" stroke="' + INK + '" stroke-width="2.6" stroke-dasharray="10 6"/>';
  s += G(320, 300, 1, body + R(-190, -130, 380, 160, "#ece3e5", 2.6, 50));
  s += R(200, 192, 240, 76, METAL, 2.4, 30);
  for (var i = 0; i < 8; i++) { var yy = 196 + ((i * 10 + t * 80) % 70); s += line(206, yy, 434, yy, METALD, 3); }
  s += gearS(320, 300, 40, t, -sp * 2.2, METALD, 14) + gearS(320, 380, 34, t, sp * 2.6, METAL, 12) + gearS(320, 470, 24, t, -sp * 3.6, METALD, 9);
  s += R(270, 560, 100, 170, "#7b8a96", 2.6, 14) + '<rect x="270" y="560" width="100" height="170" fill="url(#hatch)" opacity=".4"/>' + R(312, 490, 16, 72, METALD, 2, 4);
  s += op(ease((u - 0.3) / 0.3), arrows(t, 320, 720, 320, 600, 3, ORANGE, 30));
  s += label(270, 640, 210, 720, "موتور", BLUE, ease((u - 0.4) / 0.5), 26) + label(290, 380, 210, 430, "تروس", OLIVE, ease((u - 1.6) / 0.5), 26) + label(270, 230, 230, 120, "الأسطوانة", ORANGE, ease((u - 2.4) / 0.5), 24);
  return s;
});
// 6: ملقاط واحد: شريحتين وبينهم فتحة
shot(6, camMove([320, 560, 1.0], [320, 560, 1.08]), function (u, d, t) {
  var g = 40 + Math.sin(t * 2) * 6, s = paper();
  s += epil(130, 300, 0.7, 0, t, { speed: 0.3 }) + ring(130, 296, 50, t, ease((u - 0.2) / 0.4));
  var inner = R(-30 - g / 2 - 40, -120, 40, 260, METAL, 2.6, 8) + '<rect x="' + f(-g / 2 - 70) + '" y="-120" width="40" height="260" fill="url(#hatch)" opacity=".4"/>' + R(g / 2 + 0, -120, 40, 260, "#e9ecef", 2.6, 8);
  s += inset(390, 560, 200, '<g transform="translate(20 0)">' + inner + '</g>', (u - 0.5) / 0.4);
  s += label(450, 440, 480, 340, "شريحتين", OLIVE, ease((u - 1.2) / 0.5), 22);
  s += op(ease((u - 2.4) / 0.4), arrow(410 - g / 2 + 4, 700, 410 + g / 2 - 4, 700, ORANGE, 4, 1) + arrow(410 + g / 2 - 4, 700, 410 - g / 2 + 4, 700, ORANGE, 4, 1)) + tag("فتحة", 410, 830, (u - 2.4) / 0.3, ORANGE, 28);
  return s;
});
// 7: وهي بتلف، الملقاط بيقفل قدام الجلد
shot(7, camMove([320, 560, 1.15], [320, 580, 1.25]), function (u, d, t) {
  var ang = 20 + u * 20, s = skinSec(t, {}) + drumSec(320, SK - 120, 120, ang, t);
  s += op(ease(u / 0.3), '<path d="M200 380 A140 140 0 0 1 440 380" stroke="' + BLUE + '" stroke-width="4" fill="none" stroke-dasharray="8 6"/>') + arrow(430, 372, 446, 392, BLUE, 4, ease(u / 0.3));
  s += ring(320, SK - 20, 46, t, ease((u - 1.8) / 0.5)) + tag("بيقفلوا", 500, 700, (u - 2.0) / 0.3, ORANGE, 28) + tag("مفتوحة", 150, 300, (u - 0.6) / 0.3, BLUE, 24);
  return s;
});
// 8: بيمسكوا الشعرة، حتى لو نص مللي
shot(8, camMove([320, 600, 2.0], [320, 610, 2.3]), function (u, d, t) {
  var s = skinSec(t, { hair: function (j) { return { len: j === 3 ? 8 : 6 }; } }) + drumSec(320, SK - 120, 120, 90 - 18 + ease((u - 0.2) / 0.8) * 18, t, { hl: 0 });
  s += op(ease((u - 1.2) / 0.4), line(360, SK - 8, 360, SK, ORANGE, 3) + line(354, SK - 8, 366, SK - 8, ORANGE, 2) + line(354, SK, 366, SK, ORANGE, 2)) + tag("٠٫٥ مم", 400, 760, (u - 1.3) / 0.3, ORANGE, 18);
  return s;
});
// 9: الشعرة بتتسحب من بصلتها
shot(9, camMove([320, 640, 1.2], [320, 660, 1.3]), function (u, d, t) {
  var a = 90 + 85 * ease((u - 0.3) / (d - 0.6));
  var ph = pulledHair(320, 320, SK - 120, 120, a, 4.5, 0, t);
  var s = skinSec(t, { hair: function (j) { return j === 3 ? { custom: 1 } : { len: 6 }; } }) + ph.svg + drumSec(320, SK - 120, 120, a, t, { hl: 0 });
  s += label(320, 812, 420, 930, "البصلة", OLIVE, ease((u - 0.2) / 0.5), 26) + op(ease((u - 0.8) / 0.3), arrow(380, 800, 380, 680, ORANGE, 6, 1));
  return s;
});
// 10: الملقاط بيلف لورا، يفتح ويرمي الشعرة
shot(10, camMove([300, 560, 1.2], [280, 540, 1.25]), function (u, d, t) {
  var a = 175 + 95 * ease(u / (d * 0.8)), fly = clamp((a - 200) / 50);
  var ph = pulledHair(320, 320, SK - 120, 120, Math.min(a, 200), 4.5, fly, t);
  var s = skinSec(t, { hair: function (j) { return j === 3 ? { custom: 1 } : { len: 6 }; } }) + drumSec(320, SK - 120, 120, a, t, { hl: 0 }) + ph.svg;
  return s + tag("بيفتح", 130, 300, (u - 1.2) / 0.3, ORANGE, 28) + tag("فاضي", 420, 280, (u - 3.0) / 0.3, BLUE, 26);
});
// 11: عشرات المرات في الثانية
shot(11, camMove([320, 600, 0.95], [320, 600, 1.0]), function (u, d, t) {
  var cx = lerp(820, -180, clamp(u / (d + 0.4))), s = skinSec(t, { hair: function (j) { return HX[j] > cx ? { gone: 1 } : { len: 70 }; } });
  for (var j = 0; j < HX.length; j++) { var q = clamp((cx - HX[j] + 140) / -260 + 1); if (HX[j] > cx && q < 1) s += op(1 - q, line(HX[j] + q * 120, SK - 60 - q * 260, HX[j] + q * 120 + 6, SK - 140 - q * 260, HAIRC, 4)); }
  s += drumSec(cx, SK - 120, 120, t * 500, t) + numBox("عشرات المرات/ثانية", 320, 260, (u - 0.4) / 0.3, 26);
  return s;
});
// 12: قايمة على الجلد، وعكس اتجاه الشعر
shot(12, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var px = lerp(560, 200, ease((u - 0.6) / (d - 0.6)));
  var s = skinSec(t, { lean: 40, hair: function (j) { return HX[j] > px + 40 ? { len: 5 } : { len: 60 }; } });
  s += epilSide(px, SK - 34, 1.3, 180, t);
  s += op(ease((u - 0.2) / 0.3), '<path d="M' + f(px + 30) + ' ' + (SK - 4) + ' v-30 h-30" stroke="' + ORANGE + '" stroke-width="3" fill="none"/>') + tag("٩٠°", px + 100, SK - 90, (u - 0.3) / 0.3, ORANGE, 28);
  s += op(ease((u - 1.6) / 0.3), arrow(420, 260, 220, 260, BLUE, 7, 1)) + tag("عكس اتجاه الشعر", 320, 180, (u - 1.8) / 0.3, BLUE, 30);
  return s;
});
// 13: الشعرة الجديدة بتاخد ٣–٤ أسابيع
shot(13, camMove([320, 700, 1.5], [320, 680, 1.6]), function (u, d, t) {
  var g = ease((u - 0.6) / (d - 1.2)), tip = lerp(806, SK - 40, g), wk = Math.min(4, 1 + Math.floor(g * 4));
  var s = skinSec(t, { hair: function (j) { return j === 3 ? { custom: 1 } : { gone: 1 }; } });
  if (g > 0) s += hairRoot(320, 806, 4) + hairPath([[320, 806], [320, tip]], 4);
  s += cal2(430, 480, "أسبوع " + ar(wk), (u - 0.4) / 0.3, 26) + tag("٣–٤ أسابيع", 230, 460, (u - 3.0) / 0.3, ORANGE, 22);
  return s;
});
// 14: شعر أرفع وأخف
shot(14, camMove([320, 680, 1.4], [320, 680, 1.5]), function (u, d, t) {
  var k = ease((u - 0.4) / 1.2);
  var s = skinSec(t, { hair: function (j) { return j === 3 ? { len: 80, w: lerp(8, 2.4, k) } : { gone: 1 }; } });
  s += tag("أرفع", 200, 520, (u - 1.0) / 0.3, OLIVE, 26) + tag("أخف", 440, 520, (u - 1.5) / 0.3, BLUE, 26) + op(k, '<circle cx="320" cy="560" r="8" fill="url(#glowW)"/>');
  return s;
});
// 15: طب والوجع؟
shot(15, camMove([320, 600, 1.05], [320, 600, 1.15]), function (u, d, t) {
  var s = paper() + leg(t, { clear: -999 }) + epil(320, 600, 0.9, -90, t, {});
  for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3 + t, r = 110 + Math.sin(t * 10 + i) * 8; s += line(320 + Math.cos(a) * r, 600 + Math.sin(a) * r, 320 + Math.cos(a) * (r + 30), 600 + Math.sin(a) * (r + 30), ORANGE, 4); }
  return s + qMark(320, 330, (u - 0.1) / 0.3, t, 0.8);
});
// 16: بكرات بتهز الجلد وتدلّكه
shot(16, camMove([320, 600, 1.45], [320, 600, 1.6]), function (u, d, t) {
  var vb = ease((u - 0.6) / 0.4), s = paper() + epil(320, 560, 1.4, 0, t, { rollers: 1, vib: vb, speed: 0.4 });
  for (var i = 0; i < 3; i++) s += op(vb, '<path d="M' + (230 - i * 12) + ' 590 q-6 8 0 16 t0 16" stroke="' + BLUE + '" stroke-width="2.4" fill="none"/><path d="M' + (410 + i * 12) + ' 590 q6 8 0 16 t0 16" stroke="' + BLUE + '" stroke-width="2.4" fill="none"/>');
  return s + label(280, 596, 200, 520, "بكرات", OLIVE, ease((u - 0.3) / 0.5), 20) + tag("بتهز", 450, 740, (u - 1.4) / 0.3, BLUE, 26);
});
// 17: الهزة بتشغل الأعصاب، فالمخ بيحس بالشد أقل
shot(17, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper() + R(-300, 860, 1240, 300, DERM, 2.4, 0) + R(-300, 860, 1240, 26, EPI, 2.4, 0) + brain(320, 240, 1.2);
  var P = [[320, 860], [300, 700], [340, 520], [320, 330]];
  s += tube(P, 10, NERVE);
  for (var i = 0; i < 5; i++) { var p = (t * 0.6 + i / 5) % 1, q = along(P, p * 0.98); s += op(ease((u - 0.6) / 0.3), circle(q[0] - 16, q[1], 7, BLUE, false, 1.6)); }
  var po = (t * 0.4) % 1, qo = along(P, po * 0.98); s += circle(qo[0] + 16, qo[1], 9, ORANGE, false, 1.6, 0) ;
  s += op(ease((u - 0.6) / 0.3), circle(qo[0] + 16, qo[1], 9, PAPER, false, 0)) + op(ease((u - 0.6) / 0.3) * 0.5, circle(qo[0] + 16, qo[1], 9, ORANGE, false, 1));
  s += label(330, 620, 460, 640, "الأعصاب", OLIVE, ease((u - 0.2) / 0.5), 24) + tag("الشد أقل", 320, 450, (u - 2.6) / 0.3, ORANGE, 32);
  return s + tag("هزة", 190, 760, (u - 0.8) / 0.3, BLUE, 30) + tag("شد", 450, 760, (u - 0.4) / 0.3, ORANGE, 30);
});
// 18: الجلد بيتعود: المرة التالتة أقل
shot(18, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper(), H = [300, 180, 70];
  for (var i = 0; i < 3; i++) { var k = pop((u - 0.3 - i * 0.9) / 0.4); if (k <= 0) continue; var x = 500 - i * 180;
    s += G(x, 700, k, card(-70, -360, 140, 420) + R(-36, -H[i] - 10, 72, H[i] + Math.sin(t * 4 + i) * 6, i < 2 ? ORANGE : OLIVE, 2.2, 6) + T("المرة " + ["الأولى", "التانية", "التالتة"][i], 0, 40, 22, INK, 800)); }
  return s;
});
// 19: أول مكنة ١٩٨٦: سوستة معدن بتلف
shot(19, camMove([320, 560, 1.05], [320, 540, 1.15]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2000" fill="' + SEPIA + '"/><rect x="-600" y="-600" width="1840" height="2000" fill="url(#grid)" opacity=".5"/>';
  s += G(320, 520, 1, '<path d="M-46 20 C-56 120 -50 240 -38 330 C-32 360 32 360 38 330 C50 240 56 120 46 20 Z" fill="#e8e0c8" stroke="' + INK + '" stroke-width="2.6"/>' + R(-110, -40, 220, 64, "#cfc6ae", 2.6, 20));
  var c = ""; for (var x = -96; x <= 96; x += 3) { var a = x * 0.5 + t * 12; c += (x === -96 ? "M" : "L") + f(320 + x) + " " + f(500 + Math.sin(a) * 18); }
  s += '<path d="' + c + '" stroke="' + INK + '" stroke-width="5" fill="none"/><path d="' + c + '" stroke="' + METAL + '" stroke-width="2.6" fill="none"/>';
  return s + numBox("١٩٨٦", 320, 240, (u - 0.6) / 0.3, 28) + label(400, 500, 430, 380, "سوستة", OLIVE, ease((u - 3.0) / 0.5), 26);
});
// 20: الفكرة أقدم بكتير: الكاميرا بتسحب للمعبد
shot(20, camMove([320, 560, 2.4], [320, 600, 1.0]), function (u, d, t) { return temple(t); });
// 21: الستات الفراعنة: عجينة سكر ولمون = حلاوة
shot(21, camMove([320, 600, 1.0], [320, 620, 1.08]), function (u, d, t) {
  var s = temple(t) + '<rect x="-600" y="-600" width="1840" height="2000" fill="' + PAPER + '" opacity=".55"/>';
  s += pharaoWoman(190, 470, 1.0, t) + bowl(450, 860, 1.0, t);
  var py = Math.sin(t * 2.2) * 8;
  s += '<path d="M330 ' + f(656 + py) + ' C380 ' + f(720 + py) + ' 420 800 440 850" stroke="' + AMBER + '" stroke-width="10" fill="none" stroke-linecap="round"/>';
  s += lemon(510, 770, (u - 1.8) / 0.4 > 0 ? pop((u - 1.8) / 0.4) : 0.001) + sugar(520, 690, pop((u - 1.2) / 0.4) || 0.001);
  return s + tag("حلاوة", 450, 330, (u - 3.6) / 0.3, ORANGE, 34);
});
