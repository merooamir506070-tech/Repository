// جلد الوزة (التقرن الشعري): مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom].
// الأساس (الأدوات، والست رقم ٢ mama، والدراع armSide) من فيديو الليزر؛ وكارت الصفحة pageCard من فيديو «لا».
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
function cal2(x, y, txt, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 34; var w = Math.max(130, txt.length * sz * 0.62 + 30); return G(x, y, k, R(-w / 2, -70, w, 140, BONE, 2.4, 6) + R(-w / 2, -70, w, 36, TERRA, 2.4, 6) + '<circle cx="-30" cy="-70" r="6" fill="' + INK + '"/><circle cx="30" cy="-70" r="6" fill="' + INK + '"/>' + T(txt, 0, 40, sz, INK, 900)); }
function flip(x, inner) { return '<g transform="translate(' + f(2 * x) + ' 0) scale(-1 1)">' + inner + '</g>'; }
var SKINB = "#f2c7a6", SKINS = "#e3a98a";
function follicle(x) { return '<path d="M' + f(x - 11) + ' ' + SK + ' L' + f(x - 11) + ' 800 L' + f(x + 11) + ' 800 L' + f(x + 11) + ' ' + SK + ' Z" fill="' + SHEATH + '" stroke="' + INK + '" stroke-width="1.6"/>' + E(x, 815, 18, 20, BULB, 2) + E(x, 826, 8, 7, "#b8483e", 1.4); }
function hairPath(P, w) { var d = poly(P); return '<path d="' + d + '" stroke="' + HAIRC + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
function hairRoot(x, y, w) { return E(x, y, w * 1.4 + 2, w * 1.8 + 3, "#5a3a28", 1.4); }
var HAIRS = "#2b1d16", HAIRS2 = "#4a3226", BLOUSE = "#cf7f86", BLOUSED = "#ad6068", TROUS = "#cbb38c", TROUSD = "#ab9370";
function mama(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 2.2) * 1.5, sw = Math.sin(t * 1.6) * 3;
  var leg = function (P, col, w) { var d = poly(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + (w + 6) + '" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; };
  // الرجلين: قاعدة على كعوبها، الركبة قدام على الأرض
  var up = 0;
  if (o.stand) {   // واقفة: رجلين مفرودين ببنطلون واسع، والجسم كله بيطلع لفوق
    up = 200;
    g += shape("M-30 -284 L-38 -12 L-6 -12 L0 -200 Z", TROUSD, true, 2.4) + E(-20, -8, 22, 9, SKINB, 2);
    g += shape("M-14 -284 L32 -284 L36 -12 L0 -12 Z", TROUS, true, 2.4) + E(22, -8, 24, 9, SKINB, 2) + line(16, -270, 18, -30, INK, 1.4, ' opacity=".4"');
  } else {
  g += leg([[-6, -66], [92, -30], [-30, -16]], TROUSD, 40) + E(-44, -12, 20, 10, SKINB, 2);
  g += leg([[0, -60], [100, -26], [-20, -14]], TROUS, 40) + E(-34, -10, 20, 10, SKINB, 2) + line(30, -50, 90, -30, INK, 1.4, ' opacity=".4"');
  }
  var by = b, body = "";
  // الشعر اللي ورا (طويل ومفرود لحد نص الضهر)
  body += '<path d="M14 -418 C-30 -426 -52 -396 -54 -350 C-56 ' + f(-300) + ' ' + f(-58 + sw) + ' -250 ' + f(-52 + sw) + ' -208 L' + f(-14 + sw * 0.6) + ' -214 C-16 -260 -14 -310 -6 -350 Z" fill="' + HAIRS + '" stroke="' + INK + '" stroke-width="2"/>';
  for (var i = 0; i < 4; i++) body += '<path d="M' + f(-44 + i * 9) + ' -360 C' + f(-48 + i * 9) + ' -300 ' + f(-46 + i * 9 + sw) + ' -260 ' + f(-44 + i * 9 + sw) + ' -222" stroke="' + HAIRS2 + '" stroke-width="1.6" fill="none"/>';
  // الدراع اللي ورا (على الرجل)
  body += leg([[-4, -296], [-10, -220], [40, -180]], BLOUSED, 22) + circle(46, -178, 10, SKINB, false, 1.8);
  // البلوزة
  body += shape("M-30 -300 Q0 -322 32 -300 L42 -140 Q2 -126 -42 -136 Z", BLOUSE, true, 2.4) + '<path d="M-40 -164 Q0 -154 41 -166" stroke="' + INK + '" stroke-width="2" fill="none"/>';
  body += '<path d="M-6 -304 L4 -280 L14 -304" stroke="' + INK + '" stroke-width="1.8" fill="none"/>';
  // الرقبة والراس
  body += R(-7, -340, 16, 30, SKINB, 2) + circle(6, -378, 36, SKINB, false, 2.4) + '<path d="M40 -382 q10 9 0 17" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.2"/>';
  // الشعر من فوق: فرق على الجنب وخصلة نازلة قدام الودن
  body += '<path d="M-32 -372 C-40 -420 20 -432 44 -394 C30 -404 12 -406 0 -398 C-8 -380 -10 -360 -12 -300 L-24 -300 C-28 -330 -30 -352 -32 -372 Z" fill="' + HAIRS + '" stroke="' + INK + '" stroke-width="1.8"/>';
  body += '<path d="M-4 -396 C-10 -370 -12 -340 -14 -306" stroke="' + HAIRS2 + '" stroke-width="1.6" fill="none"/>';
  body += circle(-4, -352, 3.5, "#f4efe0", false, 1.2);   // حلق لولي صغير
  body += circle(24, -384, 4, INK, false, 0) + line(24, -388, 34, -392, INK, 2) + line(14, -398, 32, -400, HAIRS, 2.6);
  if (o.smile) body += '<path d="M22 -360 q8 7 15 -1" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/>' + circle(18, -366, 7, "#f0a58e", false, 0).replace("<circle", '<circle opacity=".7"');
  else body += line(24, -358, 35, -359, "#b8434f", 3);
  // الدراع اللي قدام: من الكتف لـo.hand
  var H = o.hand || [70, -200], sx = 8, sy = -294, hx = H[0], hy = H[1] + by - 60 + up, L1 = 82, dx = hx - sx, dy = hy - sy, dd = Math.max(1, Math.hypot(dx, dy)), mx = (sx + hx) / 2, my = (sy + hy) / 2, off = Math.sqrt(Math.max(0, L1 * L1 - dd * dd / 4)), ex = mx - dy / dd * off, ey = my + dx / dd * off;
  if (ey < my) { ex = mx + dy / dd * off; ey = my - dx / dd * off; }
  body += leg([[sx, sy], [ex, ey], [hx, hy]], BLOUSE, 22) + circle(hx, hy, 11, SKINB, false, 2);
  g += '<g transform="translate(0 ' + f(by + 60 - up) + ')">' + body + '</g>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}

// ══ أدوات الفيديو ده ════════════════════════════════════════
var RED = "#e07a7a", PINK = "#f0a0a0", COLD = "#8fc3e6", ALOE = "#7fae52", ALOED = "#5d8a3a", WOOD = "#c9925a", MEL = "#7a4a2e", BEAM = "#e0424b";
var FL = 980, WS = 1.1;   // أرضية الأوضة ومقاس الست
function room(t) {
  var s = paper() + R(-600, FL, 1840, 600, "#dcc9a6", 0, 0) + '<rect x="-600" y="' + FL + '" width="1840" height="600" fill="url(#hatch)" opacity=".25"/>' + line(-600, FL, 1240, FL, INK, 2.6);
  s += R(430, 250, 170, 230, "#e9f1f4", 2.6, 6) + line(515, 250, 515, 480, INK, 2) + line(430, 365, 600, 365, INK, 2);   // شباك
  return s;
}
// جهاز الليزر: قطعة إيد (handpiece) بسلك، الفوهة لتحت عند (x, y)
function handpiece(x, y, s, rot, on, t) {
  var d = '<path d="M-26 -220 C-30 -140 -24 -70 -20 -20 L20 -20 C24 -70 30 -140 26 -220 Z" fill="#eef0f2" stroke="' + INK + '" stroke-width="2.6"/>';
  d += '<path d="M-26 -220 C-30 -140 -24 -70 -20 -20 L-10 -20 C-14 -80 -18 -150 -14 -220 Z" fill="' + METAL + '" stroke="' + INK + '" stroke-width="1.4"/>';
  d += R(-30, -24, 60, 24, "#7b8a96", 2.4, 4) + R(-10, -150, 20, 30, BLUE, 2, 4) + '<path d="M0 -220 C0 -280 60 -300 90 -360" stroke="' + INK + '" stroke-width="8" fill="none"/>';
  if (on > 0) d += '<rect x="-22" y="-2" width="44" height="6" fill="' + BEAM + '" opacity="' + f(on * (0.6 + 0.4 * Math.sin(t * 30))) + '"/>';
  return G(x, y, s, d, rot);
}
// شعاع ليزر نازل من (x, y0) لـ(x, y1)
function beam(x, y0, y1, k, t, w) { if (k <= 0) return ""; w = w || 26; var yy = lerp(y0, y1, clamp(k)); return '<rect x="' + f(x - w / 2) + '" y="' + f(y0) + '" width="' + f(w) + '" height="' + f(yy - y0) + '" fill="' + BEAM + '" opacity="' + f(0.35 + 0.15 * Math.sin(t * 25)) + '"/>' + '<rect x="' + f(x - w / 6) + '" y="' + f(y0) + '" width="' + f(w / 3) + '" height="' + f(yy - y0) + '" fill="#fff" opacity=".7"/>'; }
function glow(x, y, r, k, col) { if (k <= 0) return ""; return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + (col || ORANGE) + '" opacity="' + f(0.45 * clamp(k)) + '"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * 0.55) + '" fill="#f6c453" opacity="' + f(0.7 * clamp(k)) + '"/>'; }
// قطاع الجلد. o.red احمرار، o.bump حبوب، o.spots بقع غامقة، o.hair(j) => {len, w, gone, tip, heat, dead, grey}
function skinL(t, o) {
  o = o || {}; var s = paper(), red = clamp(o.red || 0);
  s += R(-300, SK + 26, 1240, 200, DERM, 0, 0) + '<rect x="-300" y="' + (SK + 26) + '" width="1240" height="200" fill="url(#hatch)" opacity=".18"/>';
  s += R(-300, SK + 226, 1240, 300, FAT, 0, 0);
  for (var i = 0; i < 16; i++) s += E(-260 + i * 72 + (i % 2) * 20, SK + 270 + (i % 3) * 40, 34, 22, "#f7e6a8", 1.4);
  s += R(-300, SK, 1240, 26, EPI, 0, 0);
  if (red > 0) s += '<rect x="-300" y="' + SK + '" width="1240" height="90" fill="' + RED + '" opacity="' + f(red * 0.55) + '"/>';
  // أوعية دموية صغيرة
  s += '<path d="M-300 ' + (SK + 120) + ' C0 ' + (SK + 100) + ' 300 ' + (SK + 140) + ' 940 ' + (SK + 110) + '" stroke="#c4544a" stroke-width="' + f(4 + red * 4) + '" fill="none" opacity=".75"/>';
  if (o.spots > 0) for (var q = 0; q < 6; q++) s += E(20 + q * 110 + hsh(q) * 30, SK + 12, 26 * clamp(o.spots * 1.3 - q * 0.08), 8, MEL, 0, ' opacity=".8"');
  s += line(-300, SK, 940, SK, INK, 2.6) + line(-300, SK + 26, 940, SK + 26, INK, 1.2, ' opacity=".5"');
  var bump = clamp(o.bump || 0);
  for (var j = 0; j < HX.length; j++) {
    var x = HX[j], h = o.hair ? o.hair(j) : {};
    s += follicle(x) + glow(x, 815, 46, h.heat || 0);
    if (bump > 0) s += E(x, SK, 26 * bump, 13 * bump, "#ef9a92", 2) ;
    if (h.gone) continue;
    var w = h.w || 4.5, len = h.len == null ? 70 : h.len, top = h.tip == null ? SK - len : h.tip, dy = h.dead || 0, col = h.grey ? "#9a9086" : HAIRC;
    var root = 806 - dy;
    var P = [[x, root], [x, Math.max(top - dy, SK)]]; if (top - dy < SK) P.push([x, top - dy]);
    s += (h.grey ? E(x, root, w * 1.4 + 2, w * 1.8 + 3, "#b7ada2", 1.4) : hairRoot(x, root, w)) + '<path d="' + poly(P) + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round"/>';
  }
  return s;
}
function thermo(x, y, k, val, t) { k = pop(k); if (k <= 0) return ""; var h = 200 * clamp(val / 80); var d = R(-16, -230, 32, 240, "#fff", 2.4, 16) + circle(0, 20, 28, BEAM, false, 2.4) + R(-8, 10 - h, 16, h + 10, BEAM, 0, 6);
  for (var i = 0; i < 5; i++) d += line(16, -190 + i * 45, 28, -190 + i * 45, INK, 2); return G(x, y, k, d); }
// كمادة: فوطة ملفوفة على تلج
function compress(x, y, s, rot) { var d = R(-90, -40, 180, 80, "#f3f6f8", 2.6, 26) + '<rect x="-90" y="-40" width="180" height="80" rx="26" fill="url(#hatch)" opacity=".25"/>'; for (var i = 0; i < 4; i++) d += line(-60 + i * 40, -36, -50 + i * 40, 36, COLD, 4); return G(x, y, s, d, rot); }
function ice(x, y, s) { return G(x, y, s, R(-30, -30, 60, 60, "#d8eef8", 2.4, 8) + '<path d="M-18 -18 L-4 -18 M-18 -18 L-18 -4" stroke="#fff" stroke-width="5" stroke-linecap="round"/>'); }
function tubeC(x, y, s, col, txt, rot) { var d = '<path d="M-40 -110 L40 -110 L30 90 L-30 90 Z" fill="#fbfaf2" stroke="' + INK + '" stroke-width="2.6"/>' + R(-48, -136, 96, 26, INK, 0, 4) + R(-22, 90, 44, 30, col, 2.4, 6) + R(-30, -70, 60, 90, col, 2, 8);
  if (txt) d += T(txt, 0, -10, 20, "#fff", 900); return G(x, y, s, d, rot); }
function aloeLeaf(x, y, s, t) { var d = ""; for (var i = -2; i <= 2; i++) d += G(0, 0, 1, '<path d="M0 0 C-14 -80 -6 -160 0 -210 C8 -160 16 -80 0 0 Z" fill="' + (i % 2 ? ALOED : ALOE) + '" stroke="' + INK + '" stroke-width="2.2"/>', i * 22 + Math.sin(t * 2 + i) * 2); return G(x, y, s, d + R(-50, -4, 100, 60, TERRA, 2.4, 8)); }
function shower(x, y, s, t) { var d = R(-6, -160, 12, 120, METAL, 2.2, 3) + '<path d="M0 -160 C0 -200 60 -200 70 -170" stroke="' + INK + '" stroke-width="10" fill="none"/>' + E(70, -160, 34, 12, METAL, 2.4);
  for (var i = 0; i < 6; i++) { var p = (t * 1.4 + i / 6) % 1; d += line(50 + i * 8, -150 + p * 140, 48 + i * 8, -138 + p * 140, COLD, 3); }
  for (var k = 0; k < 3; k++) { var q = (t * 0.5 + k / 3) % 1; d += op(1 - q, '<path d="M' + (40 + k * 26) + ' ' + f(-20 - q * 140) + ' q-10 -16 0 -32 t0 -32" stroke="#bbb" stroke-width="4" fill="none"/>'); }
  return G(x, y, s, d); }
function sauna(x, y, s, t) { var d = R(-80, -150, 160, 150, WOOD, 2.6, 6); for (var i = 1; i < 5; i++) d += line(-80, -150 + i * 30, 80, -150 + i * 30, "#9c6a3a", 2);
  d += R(-50, -60, 100, 50, "#7b6f5f", 2.4, 4); for (var k = 0; k < 3; k++) { var q = (t * 0.5 + k / 3) % 1; d += op(1 - q, '<path d="M' + (-30 + k * 30) + ' ' + f(-70 - q * 120) + ' q-10 -16 0 -32 t0 -32" stroke="#fff" stroke-width="5" fill="none"/>'); }
  return G(x, y, s, d); }
function dumbbell(x, y, s, t) { var b = Math.sin(t * 4) * 10; var d = R(-70, -6 + b, 140, 12, METALD, 2, 4) + R(-90, -36 + b, 24, 72, "#3b3f46", 2.4, 6) + R(66, -36 + b, 24, 72, "#3b3f46", 2.4, 6);
  for (var i = 0; i < 3; i++) { var q = (t * 0.8 + i / 3) % 1; d += op(1 - q, dropS(-40 + i * 40, 50 + q * 50, 0.35, COLD)); } return G(x, y, s, d); }
function spray(x, y, s, t) { var d = R(-34, -160, 68, 200, "#dfe6ee", 2.6, 14) + R(-20, -190, 40, 34, "#7b8a96", 2.4, 6) + R(-34, -100, 68, 60, BLUE, 2, 4); for (var i = 0; i < 6; i++) { var q = (t + i / 6) % 1; d += op(1 - q, circle(30 + q * 80, -176 - (i - 3) * q * 14, 4, "#bbb", false, 0)); } return G(x, y, s, d); }
function perfume(x, y, s) { var d = R(-50, -90, 100, 110, "#f2c9d4", 2.6, 18) + '<rect x="-50" y="-90" width="100" height="110" rx="18" fill="url(#hatch)" opacity=".25"/>' + R(-16, -124, 32, 34, GOLD, 2.4, 4) + circle(0, -138, 16, "#e8a0b4", false, 2.2); return G(x, y, s, d); }
function sunBottle(x, y, s, k) { var d = '<path d="M-56 -150 L56 -150 L64 90 C64 110 -64 110 -64 90 Z" fill="#f6d36a" stroke="' + INK + '" stroke-width="2.6"/>' + R(-30, -190, 60, 40, ORANGE, 2.4, 6) + R(-46, -90, 92, 110, "#fff", 2, 8) + T("SPF", 0, -48, 22, INK, 900) + T("50", 0, 4, 40, ORANGE, 900) + circle(0, -126, 14, "#f2a33a", false, 1.6); return G(x, y, s, d); }
function waxStrip(x, y, s) { return G(x, y, s, R(-90, -30, 180, 60, "#f4efe0", 2.6, 8) + R(-70, -18, 140, 36, AMBER, 1.6, 6)); }
function threadT(x, y, s, t) { var a = Math.sin(t * 6) * 10; return G(x, y, s, '<path d="M-100 -40 L' + f(-10 + a) + ' 0 L-100 40 M100 -40 L' + f(10 + a) + ' 0 L100 40" stroke="' + INK + '" stroke-width="4" fill="none"/><path d="M' + f(-10 + a) + ' 0 L' + f(10 + a) + ' 0" stroke="' + INK + '" stroke-width="6"/>'); }
function tweezers(x, y, s, rot) { return G(x, y, s, '<path d="M-6 -110 L-18 100 L-8 100 L2 -110 Z M6 -110 L18 100 L8 100 L-2 -110 Z" fill="' + METAL + '" stroke="' + INK + '" stroke-width="2.4"/>' + R(-12, -120, 24, 16, METALD, 2, 4), rot); }
function loofah(x, y, s, t) { var d = E(0, 0, 70, 40, "#f2b4a8", 2.6); for (var i = 0; i < 10; i++) d += circle(-50 + hsh(i) * 100, -24 + hsh(i + 5) * 48, 5, "#e39486", false, 1); return G(x, y, s, d, Math.sin(t * 8) * 6); }
function medCard(x, y, k) { k = pop(k); if (k <= 0) return ""; return G(x, y, k, card(-90, -90, 180, 180, "#fff") + R(-22, -62, 44, 124, BEAM, 0, 4) + R(-62, -22, 124, 44, BEAM, 0, 4)); }
function blister(x, y, s) { return G(x, y, s, E(0, 0, 50, 30, "#dff0f8", 2.4, ' opacity=".9"') + E(-16, -10, 12, 6, "#fff", 0)); }
function crust(x, y, s) { return G(x, y, s, '<path d="M-50 0 L-30 -24 L0 -14 L26 -30 L50 -4 L30 20 L-20 18 Z" fill="#a8643a" stroke="' + INK + '" stroke-width="2.4"/>'); }
function painI(x, y, s, t) { var d = ""; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4 + t * 0.5, r = 34 + Math.sin(t * 9 + i) * 6; d += '<path d="M' + f(Math.cos(a) * r) + ' ' + f(Math.sin(a) * r) + ' L' + f(Math.cos(a) * (r + 30)) + ' ' + f(Math.sin(a) * (r + 30)) + '" stroke="' + BEAM + '" stroke-width="6" stroke-linecap="round"/>'; } return G(x, y, s, d + circle(0, 0, 22, BEAM, false, 2.4)); }
// جهاز الليزر الأول ١٩٦٠: قضيب ياقوت جوه لمبة فلاش لولبية
function rubyLaser(x, y, s, t, on) {
  var d = R(-150, -60, 300, 120, "#d6d2c4", 2.6, 16) + '<rect x="-150" y="-60" width="300" height="120" rx="16" fill="url(#hatch)" opacity=".25"/>';
  d += R(-110, -14, 220, 28, "#d8495a", 2.4, 8);
  var c = ""; for (var xx = -100; xx <= 100; xx += 3) c += (xx === -100 ? "M" : "L") + f(xx) + " " + f(Math.sin(xx * 0.35) * 30);
  d += '<path d="' + c + '" stroke="' + INK + '" stroke-width="6" fill="none"/><path d="' + c + '" stroke="#f4efe0" stroke-width="3" fill="none" opacity="' + f(0.6 + 0.4 * Math.abs(Math.sin(t * 8))) + '"/>';
  if (on > 0) d += '<rect x="150" y="-6" width="' + f(500 * clamp(on)) + '" height="12" fill="' + BEAM + '"/><rect x="150" y="-2" width="' + f(500 * clamp(on)) + '" height="4" fill="#fff"/>';
  return G(x, y, s, d);
}
function stand(x, t, o) { return mama(x, FL, WS, t, Object.assign({ stand: 1 }, o || {})); }
// دراع الست بالعرض (للكمادة والكريم): من الكوع لليد، اليد يمين
function armSide(t, o) { o = o || {}; var red = o.red || 0;
  var s = '<path d="M-200 560 C100 540 400 550 620 580 C700 590 740 640 700 690 C640 720 400 720 100 720 L-200 720 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.6"/>';
  if (red > 0) s += op(red, E(260, 630, 220, 60, RED, 0, ' opacity=".45"'));
  s += '<path d="M-200 700 C100 706 400 704 640 700" stroke="' + SKINS + '" stroke-width="18" fill="none" opacity=".6"/>';
  for (var i = 0; i < 24; i++) { var hx = -160 + (i % 12) * 60 + hsh(i) * 20, hy = 590 + Math.floor(i / 12) * 60 + hsh(i + 7) * 20; s += circle(hx, hy, 2.2, "#8a6a52", false, 0); if (o.bump) s += E(hx, hy, 7, 5, "#ef9a92", 1); }
  return s; }


// ══ من فيديو «لا»: زيزو والست للكارت، وكارت الصفحة ══
var SHIRT = "#4f7aa0", PANTS = "#3d4a5c", HAIRC = "#2f2a26", SKINB = "#f2c7a6", SKINS = "#dca383", KIDSH0 = "#4f9a6a", KIDSH = KIDSH0, SHORTS = "#c9a26a", SNEAK = "#e07a2e", BRO = "#5a9bd5", KIDPA = "#5c7590",
    WALL = "#e9dcc2", FLOOR = "#cdb48e", SOFA = "#8fa77a", BRAIN = "#f0c3c3", BRAIND = "#d99a9a", AMY = "#e0643a", PFC = "#b9cf8e", PATH = "#7fb0d0",
    CORT = "#e8902e", CALM = "#7aa35a", LION = "#d9a043", MANE = "#a8642a", MRI = "#e8ecef", MRIB = "#5a9bd5";
function zizo(x, y, s, t, o) {
  o = o || {}; s = s || 1; var b = Math.sin(t * 2.2) * 1.5, lean = o.lean || 0, g = "";
  var legs = function (a, col) { return '<path d="M-6 -250 L' + f(-8 + a * 30) + ' -10" stroke="' + INK + '" stroke-width="31" stroke-linecap="round"/><path d="M-6 -250 L' + f(-8 + a * 30) + ' -10" stroke="' + col + '" stroke-width="25" stroke-linecap="round"/>' + E(-8 + a * 30 + 10, -6, 28, 11, "#1e1e22", 2); };
  var leg2 = function (P, col) { var d = poly(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="31" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="' + d + '" stroke="' + col + '" stroke-width="25" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; };
  var dy0 = 0;
  if (o.kneel) {   // ركبة على الأرض ورجل قدام
    dy0 = 120;
    g += leg2([[-6, -130], [-40, -16], [-130, -14]], "#33404f") + E(-140, -10, 24, 10, "#1e1e22", 2);
    g += leg2([[-6, -130], [80, -128], [80, -14]], PANTS) + E(92, -6, 28, 11, "#1e1e22", 2);
  } else g += legs(0, "#33404f") + legs(0, PANTS);
  var H = o.hand || [70, -300], hx = H[0], hy = H[1] + b - dy0, sx = 6, sy = -425 + b, L1 = 120, dx = hx - sx, dy = hy - sy, dd = Math.max(1, Math.hypot(dx, dy)), mx = (sx + hx) / 2, my = (sy + hy) / 2, off = Math.sqrt(Math.max(0, L1 * L1 - dd * dd / 4)), ex = mx - dy / dd * off * -1, ey = my + dx / dd * off;
  if (ey < my) { ex = mx + dy / dd * off * -1; ey = my - dx / dd * off; }
  var body = "";
  body += '<path d="M-6 -425 L-16 -265" stroke="' + INK + '" stroke-width="25" stroke-linecap="round"/><path d="M-6 -425 L-16 -265" stroke="#41678a" stroke-width="19" stroke-linecap="round"/>' + circle(-16, -258, 10, SKINB, false, 1.8);
  body += shape("M-34 -258 L-38 -430 Q-2 -462 36 -432 L32 -258 Z", SHIRT, true, 2.4) + R(-35, -268, 68, 12, "#1e1e22", 1.4, 2) + line(16, -440, 12, -276, INK, 1.4, ' opacity=".5"');
  body += R(-9, -474, 18, 26, SKINB, 2) + circle(4, -508, 40, SKINB, false, 2.4) + '<path d="M42 -512 q12 10 0 18" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.2"/>';
  body += '<path d="M-36 -500 C-44 -548 6 -566 40 -538 C46 -530 44 -522 40 -524 C22 -536 2 -534 -8 -522 C-14 -512 -22 -496 -36 -500 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.8"/>';
  body += circle(-12, -506, 8, SKINB, false, 1.6) + circle(24, -514, 4, INK, false, 0);
  if (o.shout) { var m = 0.75 + 0.25 * Math.abs(Math.sin(t * 9)); body += line(12, -532, 32, -522, INK, 3.4) + E(30, -484, 7, 11 * m, "#5a2a22", 1.8) + '<path d="M2 -470 q14 6 30 -2" stroke="' + SKINS + '" stroke-width="2" fill="none"/>'; }
  else if (o.smile) body += line(16, -528, 30, -528, INK, 3) + '<path d="M22 -490 q8 6 14 -2" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  else body += line(16, -526, 30, -524, INK, 3) + line(24, -486, 34, -487, INK, 2.4);
  body += '<path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(ex) + ' ' + f(ey) + ' L' + f(hx) + ' ' + f(hy) + '" stroke="' + INK + '" stroke-width="25" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(ex) + ' ' + f(ey) + ' L' + f(hx) + ' ' + f(hy) + '" stroke="' + SHIRT + '" stroke-width="19" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
  body += circle(hx, hy, 11, SKINB, false, 2);
  g += '<g transform="translate(0 ' + dy0 + ') rotate(' + f(lean) + ' 0 -250)">' + body + '</g>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}

// ══ «الأم»: شخصية بنت جديدة من الجنب (وشها لليمين) ══ نفس اختيارات زيزو: o.shout، o.kneel، o.smile، o.hand
var DRESSM = "#d6a12f", DRESSD = "#b5832a", SLEEVE = "#4f7aa0", SLEEVED = "#3e6385", HAIRM = "#3a2418", LIPS = "#c4535a";
function mom(x, y, s, t, o) {
  o = o || {}; s = s || 1; var b = Math.sin(t * 2.2) * 1.5, g = "", sway = Math.sin(t * 1.8) * 3;
  var leg2 = function (P, col) { var d = poly(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="' + d + '" stroke="' + col + '" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; };
  var shoe = function (x0) { return shape("M" + f(x0 - 16) + " -2 C" + f(x0 - 16) + " -16 " + f(x0 + 22) + " -18 " + f(x0 + 30) + " -4 L" + f(x0 + 30) + " 2 L" + f(x0 - 16) + " 2 Z", "#b8433f", false, 2); };
  var dy0 = 0;
  if (o.kneel) {
    dy0 = 120;
    g += leg2([[-6, -110], [-40, -16], [-120, -12]], "#e0b493") + shoe(-130);
    g += leg2([[-6, -110], [70, -110], [70, -12]], SKINB) + shoe(70);
  } else g += leg2([[-12, -200], [-14, -12]], "#e0b493") + shoe(-14) + leg2([[2, -200], [6, -12]], SKINB) + shoe(6);
  var H = o.hand || [70, -300], hx = H[0], hy = H[1] + b - dy0, sx = 6, sy = -420 + b, L1 = 116, dx = hx - sx, dy = hy - sy, dd = Math.max(1, Math.hypot(dx, dy)), mx = (sx + hx) / 2, my = (sy + hy) / 2, off = Math.sqrt(Math.max(0, L1 * L1 - dd * dd / 4)), ex = mx + dy / dd * off, ey = my + dx / dd * off;
  if (ey < my) { ex = mx - dy / dd * off; ey = my - dx / dd * off; }
  var body = "";
  // الشعر اللي ورا (ديل حصان طويل)
  body += circle(-44, -536, 26, HAIRM, false, 1.8) + '<path d="M-60 -546 q14 -12 30 -4 M-62 -530 q16 -8 34 0" stroke="#5a3a28" stroke-width="2" fill="none"/>';
  // الدراع اللي ورا
  body += '<path d="M-6 -420 L-14 -268" stroke="' + INK + '" stroke-width="22" stroke-linecap="round"/><path d="M-6 -420 L-14 -268" stroke="' + SLEEVED + '" stroke-width="16" stroke-linecap="round"/>' + circle(-14, -262, 9, SKINB, false, 1.8);
  // الفستان
  body += shape("M-30 -428 Q2 -456 32 -430 L40 -300 L62 -110 Q4 -96 -58 -110 L-36 -300 Z", DRESSM, true, 2.4) + '<path d="M-36 -300 Q2 -290 40 -300" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' + line(8, -290, 14, -114, INK, 1.4, ' opacity=".45"');
  // الرقبة والراس
  body += R(-8, -470, 16, 26, SKINB, 2) + circle(4, -506, 38, SKINB, false, 2.4) + '<path d="M40 -510 q11 9 0 17" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.2"/>';
  // الشعر من فوق وقدام
  body += '<path d="M-34 -496 C-44 -556 20 -568 44 -526 C34 -532 18 -536 6 -530 C0 -518 -8 -510 -16 -504 C-20 -490 -26 -478 -34 -496 Z" fill="' + HAIRM + '" stroke="' + INK + '" stroke-width="1.8"/>' + "";
  body += circle(-10, -500, 7, SKINB, false, 1.6) + circle(-10, -488, 4, ORANGE, false, 1.2);   // الودن والحلق
  body += circle(24, -512, 4, INK, false, 0) + line(24, -516, 34, -520, INK, 2) + line(26, -518, 32, -524, INK, 1.6);   // العين والرموش
  if (o.shout) { var m = 0.75 + 0.25 * Math.abs(Math.sin(t * 9)); body += line(12, -530, 32, -522, INK, 3.2) + E(30, -484, 7, 11 * m, "#5a2a22", 1.8, ' style="stroke:' + LIPS + '"') + '<path d="M2 -470 q14 6 30 -2" stroke="' + SKINS + '" stroke-width="2" fill="none"/>'; }
  else if (o.smile) body += line(16, -528, 30, -528, INK, 2.6) + '<path d="M22 -490 q8 6 14 -2" stroke="' + LIPS + '" stroke-width="3" fill="none" stroke-linecap="round"/>' + circle(14, -494, 7, "#f0a58e", false, 0);
  else body += line(16, -526, 30, -524, INK, 2.6) + line(24, -486, 34, -487, LIPS, 3);
  // الدراع اللي قدام
  body += '<path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(ex) + ' ' + f(ey) + ' L' + f(hx) + ' ' + f(hy) + '" stroke="' + INK + '" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(ex) + ' ' + f(ey) + ' L' + f(hx) + ' ' + f(hy) + '" stroke="' + SLEEVE + '" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' + circle(hx, hy, 10, SKINB, false, 2);
  g += '<g transform="translate(0 ' + dy0 + ')">' + body + '</g>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}

// ══ الطفل من الجنب (وشه للشمال) ══ o.scared، o.ears: إيده على ودنه، o.cry، o.smile، o.shake: بيترعش، o.closed: مغمض
function star(x, y, r, col, rot) { var P = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; P.push([Math.cos(a) * rr, Math.sin(a) * rr]); } return G(x, y, 1, shape(poly(P) + " Z", col || "#f2c14e", false, 2.2), rot || 0); }
function sparkle(x, y, t, k, n, rad) { var s = ""; n = n || 5; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + t * 0.6, p = 0.6 + 0.4 * Math.sin(t * 4 + i * 1.7); s += op(k * p, star(x + Math.cos(a) * (rad || 90), y + Math.sin(a) * (rad || 90) * 0.8, 10 + 6 * p, "#f2c14e")); } return s; }
var FBB = "#1877f2";
function pageCard(t, followed, k) {
  if (k <= 0) return ""; var g = "", RC = "M-80 0 A80 80 0 1 0 80 0 A80 80 0 1 0 -80 0 Z";
  g += R(46, 156, 560, 780, INK, 0, 26) + R(40, 150, 560, 780, "#ffffff", 3, 26);
  g += clipD("M40 176 Q40 150 66 150 L574 150 Q600 150 600 176 L600 330 L40 330 Z", R(40, 150, 560, 180, "#eadbd0", 0) + heart(210, 250, 3.2 + 0.08 * Math.sin(t * 4), "#c8323a") + heart(360, 230, 2.6, "#f8f2e4") + T("شكراً", 120, 310, 34, "#c9a23a", 900));
  // الصورة: زيزو والست قصاد بعض
  var av = '<circle r="80" fill="#c9b79a"/>' + zizo(-34, 236, 0.46, t, { smile: 1, hand: [30, -270] }) + flip(34, mom(34, 240, 0.46, t, { smile: 1, hand: [30, -270] }));
  g += G(470, 330, 1, '<circle r="90" fill="#fff" stroke="' + GREY + '" stroke-width="8"/>' + clipD(RC, av) + '<circle r="80" fill="none" stroke="' + INK + '" stroke-width="2"/>' + circle(62, 62, 17, "#2fa84f", false, 3));
  g += T("محبة - m7ba", 250, 470, 40, INK, 900) + T("منشئ محتوى ريلز", 270, 515, 24, GREY, 700);
  g += T("المتابعون ٢٫٧ مليون", 320, 570, 24, INK, 800);
  // الزراير
  g += R(330, 620, 240, 70, followed ? "#e4e6eb" : FBB, 2.4, 16) + T(followed ? "متابَع" : "متابعة", 450, 666, 30, followed ? INK : "#fff", 900);
  g += R(70, 620, 240, 70, "#e4e6eb", 2.4, 16) + T("مراسلة", 190, 666, 30, INK, 800);
  // التبويبات
  g += R(470, 730, 100, 54, "#dbe7fb", 0, 27) + T("الكل", 520, 767, 26, FBB, 800) + T("الصور", 400, 767, 26, GREY, 700) + T("ريلز", 290, 767, 26, GREY, 700);
  g += line(70, 820, 570, 820, "#e4e6eb", 3) + R(70, 850, 300, 18, "#e4e6eb", 0, 9) + R(70, 885, 420, 18, "#e4e6eb", 0, 9);
  return G(320, 540, k, G(-320, -540, 1, g));
}

function likeIcon(x, y, k, t) { return pbub(x, y, k, circle(0, 0, 54, FBB, false, 3) + G(0, 4, 0.9 + 0.06 * Math.sin(t * 8), shape("M-22 -2 L-8 -2 L4 -30 C8 -40 20 -36 18 -24 L14 -8 L30 -8 C40 -8 42 2 38 8 L30 30 C28 36 22 38 16 38 L-8 38 L-8 -2 M-22 -2 L-22 38 L-10 38 L-10 -2 Z", "#fff", false, 2.4))); }
// أدوات متاخدة من فيديو جلد الوزة، وmama من فيديو التشنج (فيها worry) ومعاها preg
function mamaV(x, t, o) {
  o = o || {}; var h1 = HAIRS, h2 = HAIRS2, b1 = BLOUSE, b2 = BLOUSED;
  if (o.old) { HAIRS = "#a39b92"; HAIRS2 = "#837b72"; BLOUSE = "#8f8fb8"; BLOUSED = "#6f6f98"; }
  if (o.coat) { BLOUSE = "#f7f7f2"; BLOUSED = "#d9d9d2"; }
  var s = stand(x, t, o);
  HAIRS = h1; HAIRS2 = h2; BLOUSE = b1; BLOUSED = b2;
  return s;
}
function circD(cx, cy, r) { return "M" + f(cx - r) + " " + f(cy) + " A" + f(r) + " " + f(r) + " 0 1 0 " + f(cx + r) + " " + f(cy) + " A" + f(r) + " " + f(r) + " 0 1 0 " + f(cx - r) + " " + f(cy) + " Z"; }
function balance(x, y, tilt, t, L, Rr) {
  var a = tilt * 0.35 + Math.sin(t * 2) * 0.02, dx = Math.cos(a) * 170, dy = Math.sin(a) * 170, d = "";
  d += shape("M-60 230 L60 230 L16 200 L16 0 L-16 0 L-16 200 Z", "#b98a54", true, 2.4) + circle(0, 0, 14, GOLD, false, 2.4);
  d += line(-dx, -dy, dx, dy, INK, 9) + line(-dx, -dy, dx, dy, GOLD, 5);
  [[-dx, -dy, L], [dx, dy, Rr]].forEach(function (p) { d += line(p[0], p[1], p[0] - 60, p[1] + 110, INK, 2) + line(p[0], p[1], p[0] + 60, p[1] + 110, INK, 2) + '<path d="M' + f(p[0] - 80) + ' ' + f(p[1] + 110) + ' Q' + f(p[0]) + ' ' + f(p[1] + 150) + ' ' + f(p[0] + 80) + ' ' + f(p[1] + 110) + ' Z" fill="' + METAL + '" stroke="' + INK + '" stroke-width="2.4"/>' + G(p[0], p[1] + 108, 1, p[2]); });
  return G(x, y, 1, d);
}
function womanI(s, col) { return G(0, 0, s, shape("M-34 0 L-14 -80 L14 -80 L34 0 Z", col, true, 2.4) + circle(0, -104, 22, SKINB, false, 2.4) + '<path d="M-24 -104 C-26 -140 26 -140 24 -104 L28 -70 L18 -80 L14 -110 C0 -120 -14 -112 -18 -96 L-22 -70 Z" fill="' + HAIRS + '" stroke="' + INK + '" stroke-width="1.8"/>'); }
function bottle(x, y, s, col, txt, rot) { var d = R(-34, -90, 68, 150, "#fbfaf2", 2.6, 12) + R(-18, -118, 36, 30, col, 2.4, 4) + R(-34, -50, 68, 64, col, 2, 4) + T(txt, 0, -10, 13, "#fff", 900); return G(x, y, s, d, rot); }
function thermoM(x, y, k, lvl, col) { k = pop(k); if (k <= 0) return ""; var h = 200 * lvl, d = R(-16, -230, 32, 240, "#fff", 2.4, 16) + circle(0, 20, 28, col, false, 2.4) + R(-8, 10 - h, 16, h + 10, col, 0, 6); for (var i = 0; i < 5; i++) d += line(16, -190 + i * 45, 28, -190 + i * 45, INK, 2); return G(x, y, k, d); }
function handTap(x, y, s, rot) { return G(x, y, s, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), rot); }
function hexM(x, y, r, col, rot) { var P = []; for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3 + (rot || 0); P.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); } return shape(poly(P) + " Z", col, false, 2.2); }
function mama(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 2.2) * 1.5, sw = Math.sin(t * 1.6) * 3;
  var leg = function (P, col, w) { var d = poly(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + (w + 6) + '" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; };
  // الرجلين: قاعدة على كعوبها، الركبة قدام على الأرض
  var up = 0;
  if (o.stand) {   // واقفة: رجلين مفرودين ببنطلون واسع، والجسم كله بيطلع لفوق
    up = 200;
    g += shape("M-30 -284 L-38 -12 L-6 -12 L0 -200 Z", TROUSD, true, 2.4) + E(-20, -8, 22, 9, SKINB, 2);
    g += shape("M-14 -284 L32 -284 L36 -12 L0 -12 Z", TROUS, true, 2.4) + E(22, -8, 24, 9, SKINB, 2) + line(16, -270, 18, -30, INK, 1.4, ' opacity=".4"');
  } else {
  g += leg([[-6, -66], [92, -30], [-30, -16]], TROUSD, 40) + E(-44, -12, 20, 10, SKINB, 2);
  g += leg([[0, -60], [100, -26], [-20, -14]], TROUS, 40) + E(-34, -10, 20, 10, SKINB, 2) + line(30, -50, 90, -30, INK, 1.4, ' opacity=".4"');
  }
  var by = b, body = "";
  // الشعر اللي ورا (طويل ومفرود لحد نص الضهر)
  body += '<path d="M14 -418 C-30 -426 -52 -396 -54 -350 C-56 ' + f(-300) + ' ' + f(-58 + sw) + ' -250 ' + f(-52 + sw) + ' -208 L' + f(-14 + sw * 0.6) + ' -214 C-16 -260 -14 -310 -6 -350 Z" fill="' + HAIRS + '" stroke="' + INK + '" stroke-width="2"/>';
  for (var i = 0; i < 4; i++) body += '<path d="M' + f(-44 + i * 9) + ' -360 C' + f(-48 + i * 9) + ' -300 ' + f(-46 + i * 9 + sw) + ' -260 ' + f(-44 + i * 9 + sw) + ' -222" stroke="' + HAIRS2 + '" stroke-width="1.6" fill="none"/>';
  // الدراع اللي ورا (على الرجل)
  body += leg([[-4, -296], [-10, -220], [40, -180]], BLOUSED, 22) + circle(46, -178, 10, SKINB, false, 1.8);
  // البلوزة
  body += shape("M-30 -300 Q0 -322 32 -300 L42 -140 Q2 -126 -42 -136 Z", BLOUSE, true, 2.4) + '<path d="M-40 -164 Q0 -154 41 -166" stroke="' + INK + '" stroke-width="2" fill="none"/>';
  body += '<path d="M-6 -304 L4 -280 L14 -304" stroke="' + INK + '" stroke-width="1.8" fill="none"/>';
  // الرقبة والراس
  body += R(-7, -340, 16, 30, SKINB, 2) + circle(6, -378, 36, SKINB, false, 2.4) + '<path d="M40 -382 q10 9 0 17" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.2"/>';
  // الشعر من فوق: فرق على الجنب وخصلة نازلة قدام الودن
  body += '<path d="M-32 -372 C-40 -420 20 -432 44 -394 C30 -404 12 -406 0 -398 C-8 -380 -10 -360 -12 -300 L-24 -300 C-28 -330 -30 -352 -32 -372 Z" fill="' + HAIRS + '" stroke="' + INK + '" stroke-width="1.8"/>';
  body += '<path d="M-4 -396 C-10 -370 -12 -340 -14 -306" stroke="' + HAIRS2 + '" stroke-width="1.6" fill="none"/>';
  body += circle(-4, -352, 3.5, "#f4efe0", false, 1.2);   // حلق لولي صغير
  body += circle(24, -384, 4, INK, false, 0) + line(24, -388, 34, -392, INK, 2) + line(14, -398, 32, -400, HAIRS, 2.6);
  if (o.smile) body += '<path d="M22 -360 q8 7 15 -1" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/>' + circle(18, -366, 7, "#f0a58e", false, 0).replace("<circle", '<circle opacity=".7"');
  else if (o.worry) body += '<path d="M22 -355 q7 -6 14 0" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/>' + line(16, -404, 32, -396, HAIRS, 3) + op(0.5 + 0.5 * Math.sin(t * 3), dropS(-20, -390, 0.28, "#bfe0ef"));
  else body += line(24, -358, 35, -359, "#b8434f", 3);
  if (o.preg) body += E(26, -196, 50, 56, BLOUSE, 2.4) + '<path d="M66 -170 q-6 18 -22 26" stroke="'+INK+'" stroke-width="1.6" fill="none"/>';
  // الدراع اللي قدام: من الكتف لـo.hand
  var H = o.hand || [70, -200], sx = 8, sy = -294, hx = H[0], hy = H[1] + by - 60 + up, L1 = 82, dx = hx - sx, dy = hy - sy, dd = Math.max(1, Math.hypot(dx, dy)), mx = (sx + hx) / 2, my = (sy + hy) / 2, off = Math.sqrt(Math.max(0, L1 * L1 - dd * dd / 4)), ex = mx - dy / dd * off, ey = my + dx / dd * off;
  if (ey < my) { ex = mx + dy / dd * off; ey = my - dx / dd * off; }
  body += leg([[sx, sy], [ex, ey], [hx, hy]], BLOUSE, 22) + circle(hx, hy, 11, SKINB, false, 2);
  g += '<g transform="translate(0 ' + f(by + 60 - up) + ')">' + body + '</g>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}
// أنواع الإفرازات: مشهد لكل سطر (0 لـ27)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسمات مشتركة: قطاع الحوض من قدام frontSec()، والميكروسكوب micro()، وطبق العينة dish()، ودايرة الدورة cycle().
var UT = "#d98c86", UTD = "#b86a66", CAVC = "#9c4a4c", VG = "#e7a3a6", VGL = "#f7d9d6", GOOD = "#8fb65a", BAD = "#9a6bb0", YEAST = "#f4ead2", TRI = "#a9b84a", NAVY = "#2f3b57";
var LK = { clear: "#dcecf2", white: "#fffdf6", cream: "#f7ecd0", brown: "#8a5a3c", clump: "#fffaf0", grey: "#c3c5c2", froth: "#c9cf62" };

function smell(x, y, t, k, col, n) { var s = ""; n = n || 3; for (var i = 0; i < n; i++) { var q = (t * 0.45 + i / n) % 1; s += op(k * Math.sin(q * Math.PI), '<path d="M' + f(x + (i - (n - 1) / 2) * 38) + ' ' + f(y - q * 70) + ' q-14 -18 0 -36 t0 -36" stroke="' + (col || OLIVE) + '" stroke-width="6" fill="none" stroke-linecap="round"/>'); } return s; }

// طبق عينة من فوق، جواه إفراز بشكله
function dish(x, y, r, type, t, o) {
  o = o || {}; var a = o.amt == null ? 1 : o.amt, c = LK[type], g = circle(0, 0, r, "#e3ebee", false, 3) + circle(0, 0, r * 0.88, "#8fa3ad", false, 1.6) + '<circle r="' + f(r * 0.88) + '" fill="url(#hatch)" opacity=".16"/>';
  var P = []; for (var i = 0; i < 12; i++) { var an = i / 12 * 6.283, rr = r * 0.62 * a * (1 + 0.13 * Math.sin(i * 2.3 + t * 1.3) + 0.06 * Math.sin(i * 5)); P.push([Math.cos(an) * rr, Math.sin(an) * rr * 0.86]); }
  P.push(P[0]);
  if (type === "clump") {
    for (var j = 0; j < 22; j++) { var b = hsh(j + 2) * 6.283, d = Math.sqrt(hsh(j + 31)) * r * 0.6 * a, w = r * (0.1 + 0.09 * hsh(j + 9)); g += E(Math.cos(b) * d + Math.sin(t * 1.5 + j) * 1.5, Math.sin(b) * d, w * 1.25, w, j % 3 ? c : "#f1e6cc", 1.8); }
  } else {
    g += '<path d="' + smooth(P) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.4" opacity="' + (type === "clear" ? 0.85 : 1) + '"/>';
    g += '<path d="M' + f(-r * 0.36 * a) + ' ' + f(-r * 0.2 * a) + ' q' + f(r * 0.12) + ' ' + f(-r * 0.16) + ' ' + f(r * 0.32) + ' ' + f(-r * 0.14) + '" stroke="#fff" stroke-width="' + f(r * 0.06) + '" fill="none" stroke-linecap="round" opacity=".9"/>';
    if (type === "froth") for (var k = 0; k < 20; k++) { var b2 = hsh(k + 5) * 6.283, d2 = Math.sqrt(hsh(k + 17)) * r * 0.5 * a, q = (t * 0.5 + hsh(k)) % 1; g += op(1 - q * q, '<circle cx="' + f(Math.cos(b2) * d2) + '" cy="' + f(Math.sin(b2) * d2) + '" r="' + f(r * 0.1 * (0.4 + q)) + '" fill="#eef0b4" stroke="' + INK + '" stroke-width="1.6"/>'); }
  }
  return G(x, y, 1, g);
}

// بكتيريا نافعة (عصيّات خضرا) وضارة (كور بنفسجي بشعر)
function rod(x, y, s, a) { return G(x, y, s, R(-24, -8, 48, 16, GOOD, 2, 8) + line(-14, -3, 8, -3, "#d6e8b4", 3), a); }
function badG(x, y, s, t) { var g = ""; for (var i = 0; i < 8; i++) { var a = i * 0.785 + t * 0.5; g += line(Math.cos(a) * 14, Math.sin(a) * 14, Math.cos(a) * 23, Math.sin(a) * 23, INK, 2); } return G(x, y, s, g + circle(0, 0, 16, BAD, true, 2.2) + circle(-5, -3, 3, "#fff", false, 1) + circle(5, -3, 3, "#fff", false, 1)); }
// طفيل التريكوموناس: كمثرى وليه أسواط
function trich(x, y, s, t, rot) { var g = ""; for (var i = 0; i < 4; i++) { var w = Math.sin(t * 9 + i * 1.3) * 9; g += '<path d="M0 -30 Q' + f((i - 1.5) * 12 + w) + ' -52 ' + f((i - 1.5) * 22 - w) + ' -76" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>'; } g += line(0, 34, 0, 54, INK, 3) + shape("M0 40 C-26 22 -30 -30 0 -34 C30 -30 26 22 0 40 Z", TRI, true, 2.4) + E(0, -12, 9, 11, "#6c7a2a", 1.6); return G(x, y, s, g, rot); }
// خيوط فطريات بتنمو: k من 0 لـ1
function hyph(r, k) { var g = ""; for (var i = 0; i < 6; i++) { var a = i * 1.047 + 0.4, x = 0, y = 0, P = [[0, 0]]; for (var j = 1; j <= 5; j++) { var b = a + Math.sin(i * 3 + j * 1.7) * 0.5; x += Math.cos(b) * r * 0.18 * k; y += Math.sin(b) * r * 0.18 * k; P.push([x, y]); } g += tube(P, 8, YEAST); for (var m = 1; m <= 5; m++) g += op((k * 6 - m) , E(P[m][0] + 10, P[m][1] - 8, 9, 8, "#fffaf0", 1.8)); } return g; }
// عدسة ميكروسكوب، o.good/o.bad عدد، o.yeast 0..1، o.tri عدد
function micro(x, y, r, t, o) {
  o = o || {}; var g = circle(0, 0, r, o.bg || "#f7e7e2", false, 0), i, a, d;
  for (i = 0; i < (o.good || 0); i++) { a = hsh(i + 1) * 6.283; d = Math.sqrt(hsh(i + 21)) * r * 0.86; g += rod(Math.cos(a) * d + Math.sin(t + i) * 6, Math.sin(a) * d + Math.cos(t * 0.8 + i) * 6, 1, hsh(i + 4) * 180 + Math.sin(t + i) * 12); }
  for (i = 0; i < (o.bad || 0); i++) { a = hsh(i + 61) * 6.283; d = Math.sqrt(hsh(i + 81)) * r * 0.82; g += badG(Math.cos(a) * d + Math.sin(t * 1.4 + i) * 7, Math.sin(a) * d + Math.cos(t + i) * 7, 1, t + i); }
  if (o.yeast) g += hyph(r, o.yeast);
  for (i = 0; i < (o.tri || 0); i++) { a = i * 2.2 + t * 0.35; g += trich(Math.cos(a) * r * 0.48, Math.sin(a) * r * 0.48, 0.85, t + i, a * 57.3 + 180); }
  return G(x, y, 1, circle(6, 8, r + 10, INK, false, 0) + circle(0, 0, r + 10, "#6f7780", false, 3) + clipD(circD(0, 0, r), g) + '<circle r="' + f(r) + '" fill="none" stroke="' + INK + '" stroke-width="3"/>');
}

// ── قطاع الحوض من قدام ── القناة من (320,640) لـ(320,890)
// o.flow لون الإفراز النازل، o.cells خلايا بتنزل، o.good بكتيريا نافعة على الجدار (0..1)، o.jet مية داخلة، o.hl توهج
function frontSec(t, o) {
  o = o || {}; var s = "", BODY = "M100 250 C92 390 44 520 40 670 L40 1100 L296 1100 L312 900 L328 900 L344 1100 L600 1100 L600 670 C596 520 548 390 540 250 Z";
  s += shape(BODY, "#f3d5c0", false, 3) + clipD(BODY, '<rect x="0" y="200" width="640" height="900" fill="url(#hatch)" opacity=".14"/>' + line(90, 250, 550, 250, INK, 2.4, ' stroke-dasharray="10 8"'));
  var bone = shape("M118 430 C140 350 232 372 250 480 C240 560 214 600 210 640 C236 690 262 720 296 744 L290 772 C236 760 186 720 170 650 C130 590 104 510 118 430 Z", BONE, true, 2.4) + E(206, 690, 15, 20, "#f3d5c0", 2);
  s += op(0.75, bone + flip(320, bone));
  // الأنابيب والمبايض
  var tb = '<path d="M262 410 C210 370 160 390 150 440" stroke="' + INK + '" stroke-width="21" fill="none" stroke-linecap="round"/><path d="M262 410 C210 370 160 390 150 440" stroke="' + UT + '" stroke-width="16" fill="none" stroke-linecap="round"/>' + line(150, 440, 134, 458, UTD, 6) + line(150, 440, 150, 464, UTD, 6) + line(150, 440, 166, 458, UTD, 6) + E(176, 486, 30, 20, "#f0c9a8", 2.4);
  s += tb + flip(320, tb);
  // المهبل: جدار وقناة
  s += shape("M276 610 C262 680 268 800 284 890 L356 890 C372 800 378 680 364 610 Z", VG, true, 2.8) + shape("M296 640 C288 700 292 810 302 892 L338 892 C348 810 352 700 344 640 Z", VGL, false, 1.8);
  for (var i = 0; i < 7; i++) s += line(278, 668 + i * 30, 292, 672 + i * 30, UTD, 2) + line(362, 668 + i * 30, 348, 672 + i * 30, UTD, 2);
  // الرحم وعنق الرحم
  s += shape("M320 356 C400 352 424 412 398 470 C376 520 358 556 356 632 C346 654 294 654 284 632 C282 556 264 520 242 470 C216 412 240 352 320 356 Z", UT, true, 2.8);
  s += shape("M320 440 C346 432 366 416 372 420 C364 460 334 520 327 640 L313 640 C306 520 276 460 268 420 C274 416 294 432 320 440 Z", CAVC, false, 1.8);
  if (o.good > 0) for (var g = 0; g < 14; g++) s += op(clamp(o.good * 14 - g), rod((g % 2 ? 302 : 338) + Math.sin(t + g) * 2, 664 + g * 15 + (o.sweep ? -o.sweep * (60 + g * 9) : 0), 0.5, 80 + Math.sin(t + g) * 16));
  if (o.flow) s += flow([[320, 630], [316, 700], [324, 780], [320, 880], [318, 960]], t, 8, o.flow, 0.22, 9, 1, INK);
  if (o.cells) for (var c = 0; c < 5; c++) { var q = (t * 0.22 + c / 5 + 0.06) % 1; s += G(320 + Math.sin(q * 12 + c) * 9, 650 + q * 310, 0.8, shape("M-14 -6 L2 -14 L15 -3 L9 12 L-9 11 Z", "#e2a08e", false, 1.8) + circle(0, 0, 3.4, CAVC, false, 0)); }
  if (o.hl) s += '<rect x="250" y="600" width="140" height="310" rx="60" fill="none" stroke="' + ORANGE + '" stroke-width="5" opacity="' + f(0.5 + 0.5 * Math.sin(t * 5)) + '"/>';
  return s;
}

// دايرة الدورة ٢٨ يوم: p موضع المؤشر (0..1)
function cycle(x, y, r, p, t) {
  var g = circle(0, 0, r + 26, "#f8f2e4", false, 2.6); var arc = function (a, b, col) { var A = a * 6.283 - 1.571, B = b * 6.283 - 1.571; return '<path d="M' + f(Math.cos(A) * r) + ' ' + f(Math.sin(A) * r) + ' A' + r + ' ' + r + ' 0 ' + (b - a > 0.5 ? 1 : 0) + ' 1 ' + f(Math.cos(B) * r) + ' ' + f(Math.sin(B) * r) + '" stroke="' + col + '" stroke-width="30" fill="none"/>'; };
  g += arc(0, 0.18, "#c8545a") + arc(0.18, 0.4, "#e9dcc0") + arc(0.4, 0.55, "#8fc3e6") + arc(0.55, 0.999, "#f1cf8a");
  for (var i = 0; i < 28; i++) { var a = i / 28 * 6.283 - 1.571; g += line(Math.cos(a) * (r - 15), Math.sin(a) * (r - 15), Math.cos(a) * (r + 15), Math.sin(a) * (r + 15), INK, 1.4, ' opacity=".6"'); }
  var b = p * 6.283 - 1.571; g += line(0, 0, Math.cos(b) * (r - 22), Math.sin(b) * (r - 22), INK, 7) + circle(0, 0, 11, INK, false, 0) + circle(Math.cos(b) * r, Math.sin(b) * r, 20 + 2 * Math.sin(t * 5), ORANGE, false, 3);
  return G(x, y, 1, g);
}

// لباس داخلي قطن على حبل: fade بقعة باهتة
function panty(x, y, s, col, fade, t) {
  var g = shape("M-90 -50 L90 -50 L84 -14 C50 -6 30 24 24 56 L-24 56 C-30 24 -50 -6 -84 -14 Z", col, true, 2.8) + line(-88, -38, 88, -38, INK, 1.6, ' stroke-dasharray="6 5"');
  if (fade > 0) g += '<ellipse cx="0" cy="28" rx="' + f(20 * fade) + '" ry="' + f(24 * fade) + '" fill="#d9a88c" opacity="' + f(0.9 * clamp(fade)) + '"/>';
  g += R(-70, -72, 12, 34, WOOD, 2, 3) + R(58, -72, 12, 34, WOOD, 2, 3);
  return G(x, y, s, g, Math.sin(t * 1.8) * 3);
}
function rope(y) { return '<path d="M-100 ' + y + ' Q320 ' + (y + 24) + ' 740 ' + y + '" stroke="' + INK + '" stroke-width="4" fill="none"/>'; }
function fish(x, y, s, t) { var w = Math.sin(t * 5) * 8; return G(x, y, s, shape("M70 0 L" + f(118) + " " + f(-34 + w) + " L" + f(106) + " " + f(w * 0.5) + " L118 " + f(34 + w) + " Z", "#7f9db0", true, 2.4) + shape("M-90 0 C-50 -52 30 -48 78 0 C30 48 -50 52 -90 0 Z", "#a9c3d1", true, 2.8) + '<path d="M-48 -28 q18 28 0 56" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' + circle(-64, -8, 5, INK, false, 0) + '<path d="M-20 -14 q10 14 0 28 M6 -14 q10 14 0 28 M32 -12 q8 12 0 24" stroke="' + INK + '" stroke-width="1.8" fill="none"/>'); }
function rx(x, y, k, name) { return pbub(x, y, k, card(-66, -84, 132, 168, "#fff") + T("Rx", -34, -44, 30, BLUE, 900) + line(-44, -14, 44, -14, "#9aa3ad", 4) + line(-44, 8, 44, 8, "#9aa3ad", 4) + T(name, 0, 58, 24, INK, 900)); }
function microscope(x, y, s) { return G(x, y, s, R(-90, 90, 180, 24, "#3b4652", 2.6, 8) + '<path d="M50 92 C120 40 104 -74 -6 -66" stroke="' + INK + '" stroke-width="30" fill="none"/><path d="M50 92 C120 40 104 -74 -6 -66" stroke="#5b7fa3" stroke-width="23" fill="none"/>' + R(-70, 38, 154, 14, METAL, 2.4, 3) + G(-14, -46, 1, R(-20, -84, 40, 110, "#e9ecef", 2.6, 6) + R(-14, 26, 28, 34, METALD, 2.4, 3) + R(-25, -106, 50, 26, "#3b4652", 2.4, 5), -12)); }
function swab(x, y, rot) { return G(x, y, 1, R(-5, -10, 10, 170, WOOD, 2, 4) + E(0, -20, 13, 24, "#fff", 2.4), rot); }
function noIco(k, x, y) { return pbub(x, y, k, '<circle r="58" fill="none" stroke="' + BEAM + '" stroke-width="9"/>' + line(-41, -41, 41, 41, BEAM, 9)); }
// علامة حكة: خطوط حمرا متعرجة
function itch(x, y, s, t) { var g = ""; for (var i = 0; i < 3; i++) { var j = Math.sin(t * 12 + i) * 4; g += '<path d="M' + f(-26 + i * 26 + j) + ' -30 l10 14 l-14 12 l10 16 l-12 14" stroke="' + BEAM + '" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; } return G(x, y, s, g); }
function flame(x, y, s, t) { var w = Math.sin(t * 9) * 5; return G(x, y, s, shape("M0 40 C-40 30 -36 -10 -14 -30 C-12 -14 -2 -14 " + f(w) + " -56 C22 -30 38 0 30 22 C24 36 12 40 0 40 Z", ORANGE, false, 2.6) + shape("M0 38 C-18 30 -14 6 " + f(w * 0.5) + " -10 C14 6 18 28 0 38 Z", "#f6d36a", false, 1.6)); }
function pillPack(x, y, s, n) { var g = card(-120, -90, 240, 180, "#e6edf2"); for (var i = 0; i < 21; i++) { var px = -93 + (i % 7) * 31, py = -46 + Math.floor(i / 7) * 46; g += circle(px, py, 12, i < n ? "#b9c4cc" : "#f3a9b8", false, 2) + (i < n ? line(px - 6, py - 6, px + 6, py + 6, INK, 2) : ""); } return G(x, y, s, g); }

// ══ المشاهد ═════════════════════════════════════════════════
// الست رقم ٢ من قدام. الأصل عند الرجلين. من غير خيارات: بتفكر، إيد على دقنها والتانية ساندة الكوع
// o.l / o.r: [كوع، إيد] للدراع الشمال واليمين (على الشاشة)، o.smile مبسوطة، o.calm عادية، o.preg حامل، o.coat بالطو دكتورة، o.look اتجاه العين
function womanF(x, y, s, t, o) {
  o = o || {}; var b = Math.sin(t * 2.2) * 1.5, tilt = Math.sin(t * 1.1) * 3, sw = Math.sin(t * 1.6) * 3, lx = o.look == null ? Math.sin(t * 1.3) * 3.5 : o.look * 3.5 + Math.sin(t * 1.3), bl = (t % 3.1) < 0.12 ? 0.12 : 1, g = "", h = "", u = "";
  var limb = function (P, col) { var d = poly(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="31" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="' + d + '" stroke="' + col + '" stroke-width="25" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; };
  // رجلين ببنطلون واسع
  g += E(-30, -7, 21, 10, SKINB, 2.2) + E(30, -7, 21, 10, SKINB, 2.2);
  g += shape("M-48 -312 L48 -312 C54 -220 58 -110 60 -12 L6 -12 L0 -232 L-6 -12 L-60 -12 C-58 -110 -54 -220 -48 -312 Z", TROUS, true, 2.6) + line(-32, -280, -36, -30, INK, 1.4, ' opacity=".4"') + line(32, -280, 36, -30, INK, 1.4, ' opacity=".4"');
  // الشعر اللي ورا
  u += '<path d="M-46 -556 C-62 -500 ' + f(-66 + sw) + ' -420 ' + f(-58 + sw) + ' -352 L' + f(58 + sw) + ' -352 C' + f(66 + sw) + ' -420 62 -500 46 -556 Z" fill="' + HAIRS + '" stroke="' + INK + '" stroke-width="2.2"/>';
  // الرقبة والبلوزة
  u += R(-13, -508, 26, 48, SKINS, 2.2, 6);
  u += shape("M-20 -470 C-38 -464 -58 -456 -62 -438 L-50 -384 L-54 -296 Q0 -282 54 -296 L50 -384 L62 -438 C58 -456 38 -464 20 -470 L0 -440 Z", BLOUSE, true, 2.6);
  u += shape("M-17 -472 L0 -442 L17 -472 C8 -464 -8 -464 -17 -472 Z", SKINB, false, 1.8) + '<path d="M-52 -318 Q0 -304 52 -318" stroke="' + INK + '" stroke-width="1.8" fill="none"/>';
  if (o.preg) u += E(0, -346, 60, 54, BLOUSE, 2.6) + '<path d="M-34 -314 Q0 -296 34 -314" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".6"/>';
  if (o.coat) u += shape("M-54 -300 L54 -300 L62 -150 L-62 -150 Z", "#f7f7f2", true, 2.6) + line(0, -440, 0, -152, INK, 1.8) + circle(8, -380, 3, INK, false, 0) + circle(8, -330, 3, INK, false, 0) + R(-44, -270, 28, 32, "none", 1.6, 3) + R(16, -270, 28, 32, "none", 1.6, 3) + '<path d="M-24 -466 C-30 -410 0 -396 0 -396 C0 -396 30 -410 24 -466 M0 -396 L0 -376" stroke="#3b3f46" stroke-width="4.5" fill="none"/>' + circle(0, -368, 9, METAL, false, 2.2);
  // الراس
  h += circle(-41, 2, 8, SKINB, false, 2) + circle(41, 2, 8, SKINB, false, 2) + circle(-42, 13, 3.6, "#f4efe0", false, 1.2) + circle(42, 13, 3.6, "#f4efe0", false, 1.2);
  h += shape("M-41 -14 C-42 28 -22 54 0 55 C22 54 42 28 41 -14 C38 -52 -38 -52 -41 -14 Z", SKINB, false, 2.6);
  h += '<ellipse cx="-25" cy="20" rx="8" ry="5" fill="#f0a58e" opacity=".7"/><ellipse cx="25" cy="20" rx="8" ry="5" fill="#f0a58e" opacity=".7"/>';
  [-17, 17].forEach(function (e) { h += E(e, 2, 9, 7.5 * bl, "#fff", 1.8); if (bl === 1) h += circle(e + lx, 1, 4.4, "#3a2418", false, 0) + circle(e + lx + 1.4, -0.6, 1.4, "#fff", false, 0); h += line(e - 9, -2, e + 9, -2, INK, 2.4); });
  h += o.smile || o.calm ? '<path d="M-27 -15 q9 -8 18 -2 M27 -15 q-9 -8 -18 -2" stroke="' + HAIRS + '" stroke-width="3.2" fill="none" stroke-linecap="round"/>' : line(-27, -14, -10, -20, HAIRS, 3.4) + line(27, -14, 10, -20, HAIRS, 3.4);
  h += '<path d="M-1 6 q-5 12 3 13" stroke="' + SKINS + '" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="' + (o.smile ? "M-13 31 q13 13 26 0" : o.calm ? "M-9 34 q9 3 18 0" : "M-9 35 q9 -6 18 0") + '" stroke="#b8434f" stroke-width="3.6" fill="none" stroke-linecap="round"/>';
  // الشعر من فوق: فرق على الجنب وخصل على الجنبين
  h += '<path d="M0 -62 C-46 -66 -54 -18 -48 40 C-47 62 -50 84 -52 100 L-36 100 C-34 60 -40 20 -34 -8 C-28 -26 -16 -34 -8 -46 C8 -28 30 -26 35 -6 C40 20 34 60 36 100 L52 100 C50 84 47 62 48 40 C54 -18 46 -66 0 -62 Z" fill="' + HAIRS + '" stroke="' + INK + '" stroke-width="2"/>';
  h += '<path d="M-8 -46 C10 -40 34 -34 41 -4 M-44 -10 C-46 20 -42 60 -44 94 M44 -4 C46 20 42 60 44 94" stroke="' + HAIRS2 + '" stroke-width="1.8" fill="none"/>';
  // الدراع الساند تحت، وبعده الراس، وبعده الإيد اللي على الدقن
  var LA = o.l || [[-66, -366], [36, -352]];
  u += limb([[-52, -436], LA[0], LA[1]], o.l ? BLOUSE : BLOUSED) + circle(LA[1][0], LA[1][1], 12, SKINB, false, 2.2);
  u += G(0, -548, 1, h, tilt);
  if (o.r) u += limb([[52, -436], o.r[0], o.r[1]], BLOUSE) + circle(o.r[1][0], o.r[1][1], 12, SKINB, false, 2.2);
  else u += limb([[52, -436], [68, -362], [26, -462]], BLOUSE) + shape("M14 -466 C6 -478 4 -490 12 -494 C18 -500 32 -498 36 -486 C38 -474 34 -464 26 -460 Z", SKINB, false, 2.2) + line(13, -484, 24, -486, INK, 1.4) + line(12, -477, 24, -478, INK, 1.4);
  return G(x, y, s, g + '<g transform="translate(0 ' + f(b) + ')">' + u + '</g>');
}
// 0: الست محتارة وحواليها نقط بألوان مختلفة
shot(0, camMove([320, 600, 1.0], [320, 590, 1.07]), function (u, d, t) {
  var s = room(t) + womanF(165, FL, 1.03, t);
  var L = [["white", 330, 330], ["froth", 350, 560], ["brown", 500, 610], ["grey", 370, 780], ["clear", 530, 810]];
  for (var i = 0; i < L.length; i++) s += pbub(L[i][1] + 10, L[i][2] + Math.sin(t * 1.8 + i) * 12, (u - 0.2 - i * 0.18) / 0.35, dropS(0, 0, 1.5, LK[L[i][0]]));
  return s + qMark(510, 390, (u - 1.9) / 0.35, t, 1.1);
});
// 1: الطبيعي ولا محتاج دكتورة
shot(1, camMove([320, 580, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var s = paper();
  s += pbub(170, 580, (u - 0.5) / 0.35, card(-140, -250, 280, 480) + dish(0, -90, 100, "white", t) + T("طبيعي", 0, 90, 42, OLIVE, 900) + check(0, 160, 1));
  s += pbub(470, 580, (u - 1.4) / 0.35, card(-140, -250, 280, 480) + dish(0, -90, 100, "froth", t) + T("محتاج دكتورة", 0, 86, 34, ORANGE, 900) + G(0, 160, 0.5, medCard(0, 0, 1)));
  return s + qMark(320, 330, (u - 0.1) / 0.35, t, 0.8);
});
// 2: اطمني
shot(2, camMove([320, 600, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var s = room(t) + womanF(165, FL, 1.03, t, { smile: 1, l: [[-78, -368], [-6, -398]], r: [[68, -366], [60, -298]] });
  s += pbub(470, 620, (u - 1.2) / 0.35, dropS(0, 0, 3.4, LK.white)) + check(520, 700, (u - 2.4) / 0.35);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.4 + i / 3, 0, 1); s += op(Math.sin(q * 3.14), heart(330 + i * 26, 470 - q * 110, 0.6, "#e07a8a")); }
  return s + tag("طبيعية جدًا", 460, 830, (u - 2.6) / 0.3, OLIVE, 32);
});
// 3: المهبل بينضف نفسه
shot(3, camMove([320, 610, 1.0], [320, 640, 1.12]), function (u, d, t) {
  var s = paper() + frontSec(t, { flow: LK.white, cells: u > 1.2 });
  s += label(360, 740, 440, 690, "المهبل", BLUE, ease((u - 0.2) / 0.5), 24) + label(330, 850, 415, 820, "خلايا قديمة", ORANGE, ease((u - 2.0) / 0.5), 19);
  return s + label(380, 400, 440, 320, "الرحم", OLIVE, ease((u - 0.1) / 0.5), 24);
});
// 4: بكتيريا نافعة ووسط حمضي
shot(4, camMove([320, 590, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = paper() + micro(320, 590, 215, t, { good: Math.round(26 * ease(u / 1.0)), bg: "#fbeadf" });
  for (var i = 0; i < 6; i++) { var a = i * 1.047, b = Math.abs(Math.sin(t * 2.2 + i)); s += op(ease((u - 2.4) / 0.4), badG(320 + Math.cos(a) * (248 + b * 40), 590 + Math.sin(a) * (248 + b * 40), 1.1, t)); }
  return s + tag("بكتيريا نافعة", 320, 300, (u - 0.5) / 0.3, OLIVE, 28) + pbub(320, 890, (u - 1.5) / 0.35, card(-150, -44, 300, 88, "#fbe3a2") + T("وسط حمضي", 0, 13, 36, INK, 900));
});
// 5: الشكل الطبيعي
shot(5, camMove([320, 590, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = paper() + pbub(175, 440, (u - 1.0) / 0.35, dish(0, 0, 125, "clear", t)) + pbub(465, 440, (u - 1.6) / 0.35, dish(0, 0, 125, "white", t));
  s += tag("شفاف", 175, 600, (u - 1.1) / 0.3, BLUE, 30) + tag("أبيض خفيف", 465, 600, (u - 1.7) / 0.3, INK, 30);
  s += op(ease((u - 2.5) / 0.3), itch(175, 760, 1, t)) + noIco((u - 2.7) / 0.3, 175, 760) + tag("من غير حكة", 175, 875, (u - 2.7) / 0.3, OLIVE, 26);
  return s + smell(465, 800, t, ease((u - 3.3) / 0.3), "#9a8f7a") + noIco((u - 3.5) / 0.3, 465, 760) + tag("من غير ريحة", 465, 875, (u - 3.5) / 0.3, OLIVE, 26);
});
// 6: بياض البيض والتبويض
shot(6, camMove([320, 590, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var g = 40 + 90 * ease((u - 0.6) / 1.4) + Math.sin(t * 2) * 10, s = paper(), y = 350;
  // إفراز بيمط بين صباعين
  s += '<path d="M' + f(320 - g) + ' ' + (y - 34) + ' Q320 ' + (y - 8 + g * 0.05) + ' ' + f(320 + g) + ' ' + (y - 34) + ' L' + f(320 + g) + ' ' + (y + 34) + ' Q320 ' + (y + 14 + g * 0.1) + ' ' + f(320 - g) + ' ' + (y + 34) + ' Z" fill="' + LK.clear + '" stroke="' + INK + '" stroke-width="2.4" opacity=".9"/>' + line(320 - g * 0.6, y - 4, 320 + g * 0.5, y - 2, "#fff", 5);
  var fg = function (x, dir) { return G(x, y, 1, '<path d="M0 -36 C' + (dir * 30) + ' -50 ' + (dir * 130) + ' -40 ' + (dir * 190) + ' -44 L' + (dir * 190) + ' 44 C' + (dir * 130) + ' 40 ' + (dir * 30) + ' 50 0 36 C' + (-dir * 16) + ' 20 ' + (-dir * 16) + ' -20 0 -36 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.6"/>'); };
  s += fg(320 - g, -1) + fg(320 + g, 1);
  // بيضة مكسورة
  s += pbub(135, 690, (u - 1.4) / 0.35, card(-100, -120, 200, 250) + '<path d="M-74 20 C-80 -20 -20 -40 20 -30 C70 -26 84 20 50 44 C10 66 -60 60 -74 20 Z" fill="#eef4f4" stroke="' + INK + '" stroke-width="2.4"/>' + circle(4, 8, 25, "#f2b632", false, 2.4) + T("بياض البيض", 0, 104, 28, INK, 900));
  return s + pbub(430, 690, (u - 2.2) / 0.35, cycle(0, 0, 130, lerp(0.2, 0.48, ease((u - 2.4) / 1.0)), t)) + tag("التبويض", 430, 890, (u - 3.2) / 0.3, BLUE, 32);
});
// 7: بعد التبويض
shot(7, camMove([320, 590, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = paper() + cycle(320, 760, 112, lerp(0.48, 0.75, ease((u - 0.1) / 1.2)), t) + dish(320, 370, 122, "cream", t);
  return s + tag("أبيض أو كريمي", 320, 550, (u - 1.2) / 0.3, "#a87a2a", 30) + check(480, 300, (u - 2.4) / 0.35) + tag("بعد التبويض", 320, 940, (u - 0.2) / 0.3, "#a87a2a", 28);
});
// 8: البني
shot(8, camMove([320, 590, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var p = 0.95 + 0.25 * (0.5 - 0.5 * Math.cos(Math.min(u, 2.4) / 2.4 * 3.14)), s = paper() + cycle(320, 760, 112, p, t) + dish(320, 370, 122, "brown", t);
  return s + tag("دم قديم", 320, 550, (u - 2.2) / 0.3, "#8a5a3c", 34) + tag("قبل الدورة أو بعدها", 320, 940, (u - 0.5) / 0.3, "#c8545a", 28);
});
// 9: الحمل
shot(9, camMove([320, 600, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var s = room(t) + womanF(165, FL, 1.03, t, { smile: 1, preg: 1, l: [[-80, -372], [-26, -384]], r: [[80, -362], [28, -312]] });
  for (var i = 0; i < 4; i++) s += pbub(420 + (i % 2) * 110, 780 - Math.floor(i / 2) * 130 + Math.sin(t * 2 + i) * 6, (u - 0.8 - i * 0.35) / 0.3, dropS(0, 0, 1.5, LK.white));
  s += op(ease((u - 1.6) / 0.3), arrow(350, 840, 350, 610, ORANGE, 9, ease((u - 1.6) / 0.6)));
  return s + tag("ممكن تزيد", 450, 540, (u - 1.9) / 0.3, ORANGE, 28) + check(480, 900, (u - 2.8) / 0.3);
});
// 10: حبوب منع الحمل
shot(10, camMove([320, 590, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var k = 0.5 + 0.5 * Math.sin(u * 2.2 - 1.6), s = paper() + pillPack(320, 420, 1.45, Math.floor(u * 4));
  s += pbub(180, 760, (u - 1.4) / 0.35, dish(0, 0, 105, "clear", t, { amt: 0.55 + 0.4 * k })) + pbub(460, 760, (u - 1.8) / 0.35, dish(0, 0, 105, "cream", t, { amt: 1 - 0.45 * k }));
  s += op(ease((u - 1.8) / 0.3), line(292, 745, 348, 745, ORANGE, 7) + line(348, 745, 334, 733, ORANGE, 7) + line(292, 775, 348, 775, ORANGE, 7) + line(292, 775, 306, 787, ORANGE, 7));
  return s + tag("حبوب منع الحمل", 320, 610, (u - 0.5) / 0.3, BLUE, 28) + tag("الشكل والكمية", 320, 920, (u - 2.4) / 0.3, ORANGE, 28);
});
// 11: جسمك بيطلب مساعدة
shot(11, camMove([320, 610, 1.0], [320, 680, 1.2]), function (u, d, t) {
  var b = 0.5 + 0.5 * Math.sin(t * 7), s = paper() + frontSec(t, { flow: LK.froth, hl: 1 });
  s += pbub(480, 380, (u - 0.7) / 0.35, op(0.25 + 0.4 * b, circle(0, 0, 96, "#ff8a6a", false, 0)) + shape("M-42 34 L-42 -8 C-42 -62 42 -62 42 -8 L42 34 Z", b > 0.5 ? "#f0574a" : "#b8433a", true, 2.8) + R(-56, 34, 112, 22, "#3b4652", 2.6, 5));
  return s + tag("مساعدة", 470, 500, (u - 1.6) / 0.3, BEAM, 28);
});
// 12: الفطريات
shot(12, camMove([320, 590, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = paper() + dish(175, 430, 130, "clump", t);
  s += pbub(470, 430, (u - 0.7) / 0.35, E(0, 30, 120, 34, "#d9e4ea", 2.6) + (function () { var g = ""; for (var i = 0; i < 16; i++) g += E(-70 + (i % 6) * 28 + hsh(i) * 10, 10 - Math.floor(i / 6) * 24, 22, 17, i % 2 ? "#fffdf6" : "#f3ecd8", 1.8); return g; })() + '<path d="M-124 26 C-110 110 110 110 124 26 C90 58 -90 58 -124 26 Z" fill="#7fa0b8" stroke="' + INK + '" stroke-width="2.8"/>');
  s += tag("متكتّل", 175, 590, (u - 0.2) / 0.3, INK, 28) + tag("جبنة قريش", 470, 590, (u - 0.9) / 0.3, INK, 28);
  s += op(ease((u - 1.6) / 0.3), itch(90, 710, 1.1, t)) + tag("حكة", 90, 800, (u - 1.6) / 0.3, BEAM, 28) + pbub(550, 710, (u - 2.0) / 0.3, flame(0, 0, 1, t)) + tag("حرقان", 550, 800, (u - 2.0) / 0.3, BEAM, 28);
  return s + pbub(320, 790, (u - 2.8) / 0.35, micro(0, 0, 118, t, { yeast: ease((u - 2.9) / 1.2), bg: "#f0dccf" })) + tag("فطريات", 320, 950, (u - 3.3) / 0.3, ORANGE, 32);
});
// 13: ٣ من كل ٤ ستات
shot(13, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = paper(), C = [BLOUSE, "#5b8fa8", "#c79a3e", "#7d9a5a"];
  for (var i = 0; i < 4; i++) { var on = i < 3 ? ease((u - 1.3 - i * 0.4) / 0.3) : 0, x = 110 + i * 140; s += op(on, circle(x, 640, 68, "#fbd9a0", false, 0)) + G(x, 740 + Math.sin(t * 2 + i) * 4, 1, op(i < 3 ? 1 : 0.55, womanI(1.6, on > 0.5 ? C[i] : PUTTY))); }
  return s + numBox(ar(counter(u, 1.1, 2.6, 0, 75)) + "٪", 320, 380, (u - 0.9) / 0.3, 60) + tag("مرة على الأقل", 320, 910, (u - 3.2) / 0.3, ORANGE, 32);
});
// 14: رمادي وريحة سمك
shot(14, camMove([320, 590, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = paper() + dish(175, 470, 130, "grey", t) + tag("رمادي", 175, 640, (u - 0.1) / 0.3, "#6d7370", 30);
  s += pbub(470, 500, (u - 1.2) / 0.35, fish(0, 0, 1.15, t)) + smell(470, 430, t, ease((u - 1.4) / 0.3), "#7d8f6a") + tag("ريحة سمك", 470, 640, (u - 1.5) / 0.3, BLUE, 30);
  return s + pbub(320, 820, (u - 2.5) / 0.35, micro(0, 0, 110, t, { good: 5, bad: 9 })) + tag("خلل في التوازن", 320, 975, (u - 3.0) / 0.3, ORANGE, 30);
});
// 15: ميزان البكتيريا
function scaleB(u, t, k) {
  var gd = "", bd = "", n = Math.round(lerp(7, 2, k)), m = Math.round(lerp(2, 9, k));
  for (var i = 0; i < n; i++) gd += rod(-34 + (i % 3) * 34, -2 - Math.floor(i / 3) * 20, 0.8, 10 * Math.sin(i * 3));
  for (var j = 0; j < m; j++) bd += badG(-40 + (j % 4) * 27, -8 - Math.floor(j / 4) * 32, 0.85, t + j);
  return balance(320, 460, lerp(-0.7, 0.9, k), t, gd, bd);
}
shot(15, camMove([320, 580, 1.0], [320, 580, 1.06]), function (u, d, t) {
  var k = ease((u - 0.3) / 1.6);
  return paper() + scaleB(u, t, k) + tag("النافعة قلّت", 160, 800, (u - 0.7) / 0.3, OLIVE, 28) + tag("التانية زادت", 480, 800, (u - 1.9) / 0.3, "#7a4c90", 28);
});
// 16: الريحة بعد العلاقة، ومن غير حكة
shot(16, camMove([320, 590, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = room(t).replace(/$/, "");
  s += R(60, 560, 26, 330, WOOD, 2.6, 6) + R(80, 760, 500, 100, "#e9dfcb", 2.6, 10) + R(80, 700, 500, 80, "#b9c9d8", 2.6, 24) + '<rect x="80" y="700" width="500" height="80" rx="24" fill="url(#hatch)" opacity=".25"/>' + R(96, 650, 100, 60, "#fff", 2.4, 22) + R(170, 660, 100, 56, "#f3dfe2", 2.4, 22) + R(90, 860, 18, 110, WOOD, 2.4, 3) + R(552, 860, 18, 110, WOOD, 2.4, 3);
  s += heart(190, 580 + Math.sin(t * 3) * 6, 1.4, "#e07a8a") + smell(410, 690, t, ease((u - 0.6) / 0.4), "#7d8f6a", 5);
  s += tag("الريحة بتزيد", 410, 520, (u - 0.9) / 0.3, ORANGE, 28);
  return s + pbub(0, 0, (u - 2.0) / 0.01, op(ease((u - 2.0) / 0.3), circle(480, 930, 62, "#f8f2e4", false, 2.4) + itch(480, 930, 0.8, t))) + noIco((u - 2.2) / 0.3, 480, 930) + tag("غالبًا من غير حكة", 230, 930, (u - 2.2) / 0.3, OLIVE, 26);
});
// 17: التريكوموناس
shot(17, camMove([320, 590, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = paper() + dish(175, 420, 130, "froth", t) + tag("أصفر مخضر", 455, 380, (u - 0.2) / 0.3, "#7c8420", 32) + tag("رغاوي", 455, 470, (u - 1.0) / 0.3, INK, 32);
  return s + pbub(320, 740, (u - 1.9) / 0.35, micro(0, 0, 165, t, { tri: 3, bg: "#eef0d6" })) + tag("التريكوموناس", 320, 960, (u - 3.0) / 0.3, ORANGE, 32);
});
// 18: الزوج يتعالج معاها
shot(18, camMove([320, 610, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = room(t) + womanF(125, FL, 1.03, t, { calm: 1, look: 1, l: [[-68, -366], [-60, -298]], r: [[72, -364], [92, -334]] }) + flip(490, zizo(490, FL, 1.15, t, { hand: [85, -300] }));
  s += G(254, 560, 0.85, rx(0, 0, (u - 1.4) / 0.35, "ليها")) + G(386, 560, 0.85, rx(0, 0, (u - 1.7) / 0.35, "ليه"));
  return s + tag("في نفس الوقت", 320, 320, (u - 2.0) / 0.3, ORANGE, 32);
});
// 19: التحليل هو اللي بيحسم
shot(19, camMove([320, 590, 1.0], [320, 590, 1.06]), function (u, d, t) {
  var s = paper(), C = ["white", "grey", "froth", "brown"];
  for (var i = 0; i < 4; i++) s += pbub(110 + i * 140, 370, (u - i * 0.12) / 0.3, dropS(0, 0, 1.7, LK[C[i]]) + T("؟", 0, 16, 34, i === 3 ? "#fff" : INK, 900));
  s += pbub(230, 700, (u - 1.4) / 0.35, microscope(0, 0, 1.6)) + op(ease((u - 1.6) / 0.3), swab(470, 560 + Math.sin(t * 2.4) * 8, 28));
  return s + tag("  مش تشخيص  ", 450, 480, (u - 0.9) / 0.3, BEAM, 28) + tag("التحليل بيحسم", 400, 940, (u - 2.0) / 0.3, OLIVE, 34);
});
// 20: بلاش علاج من نفسك
shot(20, camMove([320, 590, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = paper() + bottle(170, 520, 1.8, "#5b8fa8", "فطريات", Math.sin(t * 2) * 3) + tag("علاج فطريات", 170, 730, (u - 0.3) / 0.3, BLUE, 28);
  s += micro(470, 520, 120, t, { good: 3, bad: 10 }) + tag("بكتيريا", 470, 730, (u - 1.9) / 0.3, "#7a4c90", 28);
  s += arrow(255, 520, 335, 520, INK, 8, ease((u - 1.5) / 0.4)) + crossMark(296, 520, 1.0, (u - 2.4) / 0.3);
  return s + tag("بلاش من نفسك", 320, 880, (u - 0.6) / 0.3, BEAM, 34);
});
// 21: الدش المهبلي بيجرف البكتيريا النافعة
shot(21, camMove([320, 610, 1.0], [320, 640, 1.08]), function (u, d, t) {
  var k = ease((u - 1.1) / 1.6), s = paper() + frontSec(t, { good: 1 - 0.85 * k, sweep: k * 0.35 });
  for (var i = 0; i < 12; i++) { var q = (t * 1.1 + i / 12) % 1; s += op(ease(u / 0.3) * (1 - q * 0.7), line(320 + Math.sin(i * 2) * 12, 960 - q * 280, 320 + Math.sin(i * 2) * 14, 930 - q * 280, "#4f9fd0", 7)); }
  s += G(320, 975, 1, shape("M-12 -40 L12 -40 L18 20 C70 40 70 120 0 124 C-70 120 -70 40 -18 20 Z", "#7fb6dc", true, 2.8));
  return s + tag("البكتيريا النافعة", 158, 820, (u - 0.4) / 0.3, OLIVE, 19) + crossMark(440, 880, 1.1, (u - 1.0) / 0.3);
});
// 22: مية من بره وهدوم قطن
shot(22, camMove([320, 590, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = paper(), i;
  s += '<path d="M20 400 L130 400 C180 400 180 430 180 470" stroke="' + INK + '" stroke-width="44" fill="none"/><path d="M20 400 L130 400 C180 400 180 430 180 470" stroke="' + METAL + '" stroke-width="37" fill="none"/>' + R(84, 336, 20, 46, METALD, 2.4, 3) + R(54, 322, 80, 20, BLUE, 2.4, 9);
  for (i = 0; i < 9; i++) { var q = (t * 1.3 + i / 9) % 1; s += line(168 + (i % 3) * 12, 478 + q * 190, 168 + (i % 3) * 12, 504 + q * 190, "#4f9fd0", 7); }
  s += E(180, 712, 90 + 6 * Math.sin(t * 4), 16, "#a9d4ec", 2.4) + tag("مية من برّه", 180, 800, (u - 0.3) / 0.3, BLUE, 28) + check(180, 900, (u - 0.7) / 0.3);
  s += pbub(465, 560, (u - 1.0) / 0.35, line(-160, -62, 170, -62, INK, 4) + panty(0, 0, 1.35, "#fbfaf2", 0, t)) + tag("قطن", 465, 800, (u - 1.4) / 0.3, OLIVE, 32) + check(465, 900, (u - 1.7) / 0.3);
  return s;
});
// دكتورة: شعر بني فاتح وبالطو أبيض طويل وسماعة
function docW(x, t) { var c = [HAIRS, HAIRS2, BLOUSE, BLOUSED]; HAIRS = "#8a5230"; HAIRS2 = "#6b3d22"; BLOUSE = "#f7f7f2"; BLOUSED = "#d9d9d2"; var m = womanF(x, FL, 1.0, t, { smile: 1, coat: 1, look: -1, l: [[-74, -368], [-96, -338]], r: [[68, -366], [60, -298]] }); HAIRS = c[0]; HAIRS2 = c[1]; BLOUSE = c[2]; BLOUSED = c[3]; return m; }
// 23: روحي للدكتورة
shot(23, camMove([320, 610, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = room(t) + womanF(110, FL, 0.95, t, { look: 1, l: [[-66, -366], [-10, -338]], r: [[70, -366], [12, -332]] }) + docW(542, t), L = ["اللون اتغير", "الريحة اتغيرت", "حكة", "دم في غير ميعاده"], A = [0.9, 1.6, 2.7, 3.3];
  s += pbub(320, 560, (u - 0.5) / 0.35, card(-118, -170, 236, 340, "#fff") + R(-40, -186, 80, 30, METAL, 2.4, 6));
  for (var i = 0; i < 4; i++) { var k = ease((u - A[i]) / 0.3); s += op(k, T(L[i], 306, 458 + i * 72, 21, INK, 800) + circle(415, 450 + i * 72, 11, BEAM, false, 2)); }
  return s + tag("الدكتورة", 530, 300, (u - 0.2) / 0.3, BLUE, 26);
});
// 24: نفس اليوم
shot(24, camMove([320, 590, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = paper();
  s += pbub(120, 520, (u - 0.4) / 0.35, card(-95, -190, 190, 380) + thermoM(0, 50, 1, 0.55 + 0.35 * ease((u - 0.6) / 0.8), BEAM) + T("سخونية", 0, 160, 30, INK, 900));
  s += pbub(320, 520, (u - 1.2) / 0.35, card(-95, -190, 190, 380) + shape("M-52 -150 C-44 -90 -66 -20 -70 70 L70 70 C66 -20 44 -90 52 -150 Z", SKINB, true, 2.6) + line(0, -14, 0, -4, INK, 3) + painI(0, 20, 0.8, t) + T("وجع بطن", 0, 160, 30, INK, 900));
  s += pbub(520, 520, (u - 2.3) / 0.35, card(-95, -190, 190, 380) + G(-28, 112, 0.42, womanF(0, 0, 1, t, { preg: 1, l: [[-80, -372], [-26, -384]], r: [[80, -362], [28, -312]] })) + dropS(48, -20 + 6 * Math.sin(t * 4), 0.7, "#c8545a") + dropS(48, 50 + 6 * Math.sin(t * 4 + 1), 0.7, "#8fc3e6") + T("حمل ودم أو مية", 0, 160, 21, INK, 900));
  return s + pbub(320, 850, (u - 4.2) / 0.3, G(0, 0, 1 + 0.04 * Math.sin(t * 8), card(-190, -58, 380, 116, "#f6c9bd") + T("في نفس اليوم", 0, 18, 48, BEAM, 900)));
});
// 25: بقعة باهتة على الهدوم الغامقة
shot(25, camMove([320, 590, 1.0], [340, 580, 1.08]), function (u, d, t) {
  var s = paper() + R(-600, FL, 1840, 600, "#dcc9a6", 0, 0) + line(-600, FL, 1240, FL, INK, 2.6) + rope(320) + panty(440, 404, 1.6, NAVY, ease((u - 1.0) / 0.8), t);
  s += womanF(130, FL, 1.03, t, { smile: u > 3.2 ? 1 : 0, look: 1, l: [[-68, -366], [-60, -298]], r: [[96, -412], [122, -486]] });
  s += ring(440, 450, 62, t, ease((u - 1.6) / 0.6));
  return s + tag("بقعة باهتة", 450, 620, (u - 1.7) / 0.3, ORANGE, 30) + tag("  متتخضيش  ", 450, 730, (u - 3.4) / 0.3, OLIVE, 36);
});
// 26: الحموضة بتبهت القماش
shot(26, camMove([320, 590, 1.0], [320, 620, 1.12]), function (u, d, t) {
  var k = ease((u - 1.6) / 2.6), s = paper(), g = R(50, 560, 540, 330, NAVY, 3, 8), i;
  for (i = 0; i < 27; i++) g += line(50 + i * 20 + 10, 562, 50 + i * 20 + 10, 888, "#54638a", 3, ' stroke-dasharray="10 10" stroke-dashoffset="' + (i % 2) * 10 + '"');
  g += E(320, 725, 170 * k, 105 * k, "#d9a88c", 0, ' opacity=".85"') + E(320, 725, 110 * k, 66 * k, "#f0cdb4", 0, ' opacity=".8"');
  for (i = 0; i < 27; i++) if (Math.abs(320 - (60 + i * 20)) < 160 * k) g += line(60 + i * 20, 650, 60 + i * 20, 800, "#c08e72", 2, ' stroke-dasharray="10 10"');
  s += g;
  for (i = 0; i < 3; i++) { var q = (t * 0.7 + i / 3) % 1; s += op(1 - q * q * q, dropS(250 + i * 70, 400 + q * q * 300, 1.0, LK.white)); }
  return s + pbub(320, 330, (u - 0.5) / 0.35, card(-165, -44, 330, 88, "#fbe3a2") + T("حموضة طبيعية", 0, 13, 36, INK, 900)) + tag("بتبهّت اللون", 320, 940, (u - 3.4) / 0.3, ORANGE, 32);
});
// 27: مشهد المتابعة: لايك، وبعدين متابعة
shot(27, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.1, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35));
  var hp = ease((u - (tap - 0.7)) / 0.6) - ease((u - (tap + 0.3)) / 0.5), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += handTap(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.3) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.4) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
