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

// ══ أدوات فيديو جلد الوزة ═══════════════════════════════════
var KER = "#ecd27a", KERD = "#c9a94a", BUMP = "#f0b39a", WARM = "#f2a33a";
var KX = [80, 200, 320, 440, 560];   // البصيلات في القطاع
// الست رقم ٢ بألوان تانية: o.old شعر رمادي (مامتها)، o.coat بلوزة بيضا (دكتورة)
function mamaV(x, t, o) {
  o = o || {}; var h1 = HAIRS, h2 = HAIRS2, b1 = BLOUSE, b2 = BLOUSED;
  if (o.old) { HAIRS = "#a39b92"; HAIRS2 = "#837b72"; BLOUSE = "#8f8fb8"; BLOUSED = "#6f6f98"; }
  if (o.coat) { BLOUSE = "#f7f7f2"; BLOUSED = "#d9d9d2"; }
  var s = stand(x, t, o);
  HAIRS = h1; HAIRS2 = h2; BLOUSE = b1; BLOUSED = b2;
  return s;
}
function circD(cx, cy, r) { return "M" + f(cx - r) + " " + f(cy) + " A" + f(r) + " " + f(r) + " 0 1 0 " + f(cx + r) + " " + f(cy) + " A" + f(r) + " " + f(r) + " 0 1 0 " + f(cx - r) + " " + f(cy) + " Z"; }
// حباية واحدة على سطح الجلد من بره: قبة وردي وفي نصها نقطة كيراتين
function bumpDot(x, y, k, red) { if (k <= 0) return ""; var s = ""; if (red) s += E(x, y, 15 * k, 12 * k, RED, 0, ' opacity="' + f(0.45 * red) + '"'); return s + E(x, y, 8 * k, 7 * k, BUMP, 1.4) + circle(x - 1, y - 1, 2.6 * k, KERD, false, 0); }
// دايرة جلد من بره (عدسة): n حباية، k نسبة الظاهر منهم، red احمرار
function patch(x, y, r, n, t, o) {
  o = o || {}; var k = o.k == null ? 1 : o.k, inner = '<rect x="' + f(x - r) + '" y="' + f(y - r) + '" width="' + f(2 * r) + '" height="' + f(2 * r) + '" fill="' + SKINB + '"/>';
  inner += '<path d="M' + f(x - r) + ' ' + f(y + r * 0.6) + ' Q' + f(x) + ' ' + f(y + r * 0.45) + ' ' + f(x + r) + ' ' + f(y + r * 0.7) + ' L' + f(x + r) + ' ' + f(y + r) + ' L' + f(x - r) + ' ' + f(y + r) + ' Z" fill="' + SKINS + '" opacity=".35"/>';
  for (var i = 0; i < n; i++) { var a = hsh(i + 3) * 6.283, d = Math.sqrt(hsh(i + 11)) * r * 0.85, bx = x + Math.cos(a) * d, by = y + Math.sin(a) * d; inner += bumpDot(bx, by, clamp(k * n - i) * (o.s || 1.4) * (1 + 0.04 * Math.sin(t * 3 + i)), o.red || 0); if (o.hair) inner += line(bx + 3, by - 2, bx + 9, by - 10, HAIRC, 1.6); }
  return clipD(circD(x, y, r), inner) + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
}
// عدسة مكبرة بإيد
function lens(x, y, r, t) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r + 8) + '" fill="none" stroke="' + INK + '" stroke-width="10"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r + 8) + '" fill="none" stroke="#9aa3ad" stroke-width="5"/>' + line(x + r * 0.72, y + r * 0.72, x + r * 1.25, y + r * 1.25, INK, 18) + line(x + r * 0.74, y + r * 0.74, x + r * 1.22, y + r * 1.22, "#7b5b3a", 11); }
// قطاع الجلد بالتقرن: o.ker كيراتين زيادة، o.plug سدادة، o.bump قبة، o.red احمرار، o.spots بقع غامقة، o.cream كريم، o.coil(j) شعرة ملفوفة، o.only رقم بصيلة واحدة بس عليها السدادة
function skinK(t, o) {
  o = o || {}; var s = paper(), red = clamp(o.red || 0), ker = clamp(o.ker || 0), EP = 44;
  s += R(-300, SK + EP, 1240, 200, DERM, 0, 0) + '<rect x="-300" y="' + (SK + EP) + '" width="1240" height="200" fill="url(#hatch)" opacity=".16"/>';
  s += R(-300, SK + 236, 1240, 320, FAT, 0, 0);
  for (var i = 0; i < 16; i++) s += E(-260 + i * 72 + (i % 2) * 20, SK + 284 + (i % 3) * 40, 34, 22, "#f7e6a8", 1.4);
  s += R(-300, SK, 1240, EP, EPI, 0, 0) + R(-300, SK, 1240, 9, "#e9ae8c", 0, 0);
  s += '<path d="M-300 ' + (SK + 130) + ' C0 ' + (SK + 110) + ' 300 ' + (SK + 150) + ' 940 ' + (SK + 120) + '" stroke="#c4544a" stroke-width="' + f(4 + red * 4) + '" fill="none" opacity=".75"/>';
  // حبيبات الكيراتين بتطلع لفوق في البشرة
  var nk = Math.round(10 + ker * 46);
  for (var q = 0; q < nk; q++) { var gx = -240 + hsh(q + 1) * 1120, gy = SK + EP - 4 - ((t * 7 + hsh(q + 7) * EP) % (EP - 8)); s += circle(gx, gy, 4.2 + 2 * hsh(q + 2), KER, false, 1.2); }
  s += line(-300, SK, 940, SK, INK, 2.6) + line(-300, SK + EP, 940, SK + EP, INK, 1.2, ' opacity=".5"');
  if (o.spots > 0) for (var m = 0; m < 6; m++) s += E(30 + m * 110 + hsh(m) * 30, SK + 14, 26 * clamp(o.spots * 1.3 - m * 0.08), 8, MEL, 0, ' opacity=".8"');
  for (var j = 0; j < KX.length; j++) {
    var x = KX[j], pl = (o.only == null || o.only === j) ? clamp(o.plug || 0) : 0, bp = o.bump == null ? clamp(pl * 2 - 1) : ((o.only == null || o.only === j) ? clamp(o.bump) : 0);
    if (red > 0) s += E(x, SK + 30, 70, 46, RED, 0, ' opacity="' + f(red * 0.5 * (0.5 + 0.5 * bp)) + '"');
    // البصيلة: قمع فوق، وماسورة لتحت، وبصلة
    s += '<path d="M' + f(x - 30) + ' ' + SK + ' L' + f(x - 12) + ' ' + (SK + 52) + ' L' + f(x - 12) + ' 800 L' + f(x + 12) + ' 800 L' + f(x + 12) + ' ' + (SK + 52) + ' L' + f(x + 30) + ' ' + SK + ' Z" fill="' + SHEATH + '" stroke="' + INK + '" stroke-width="1.6"/>';
    s += E(x, 815, 19, 21, BULB, 2) + E(x, 826, 8, 7, "#b8483e", 1.4);
    var coil = o.coil ? o.coil(j) : 0;
    if (coil) {   // شعرة ملفوفة زي الزنبرك تحت السدادة، بتزق لفوق
      var jig = Math.sin(t * 9) * 3 * coil, top = SK + 58 + jig, bot = 790;
      s += hairRoot(x, 806, 4.5) + line(x, 800, x, bot - 60, HAIRC, 4.5);
      var P = [], N = 70; for (var c = 0; c <= N; c++) { var a = c / N * 6.283 * 4.5, yy = lerp(bot - 60, top, c / N); P.push([x + Math.sin(a) * 9, yy + Math.cos(a) * 3]); }
      s += '<path d="' + smooth(P) + '" stroke="' + HAIRC + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
    } else if (!o.noHair) {
      var len = o.len == null ? 60 : o.len, tipY = pl > 0.5 ? SK + 10 : SK - len;
      s += hairRoot(x, 806, 4.5) + '<path d="M' + x + ' 806 L' + x + ' ' + f(tipY) + '" stroke="' + HAIRC + '" stroke-width="4.5" fill="none" stroke-linecap="round"/>';
    }
    // السدادة: بتتملى من تحت لفوق جوه القمع
    if (pl > 0) {
      var fy = SK + 52 - 52 * clamp(pl * 1.6), wl = lerp(12, 30, (SK + 52 - fy) / 52);
      s += '<path d="M' + f(x - wl) + ' ' + f(fy) + ' L' + f(x - 12) + ' ' + (SK + 52) + ' L' + f(x + 12) + ' ' + (SK + 52) + ' L' + f(x + wl) + ' ' + f(fy) + ' Z" fill="' + KER + '" stroke="' + KERD + '" stroke-width="1.6"/>';
      s += '<path d="M' + f(x - wl) + ' ' + f(fy) + ' L' + f(x - 12) + ' ' + (SK + 52) + ' L' + f(x + 12) + ' ' + (SK + 52) + ' L' + f(x + wl) + ' ' + f(fy) + ' Z" fill="url(#hatch)" opacity=".35"/>';
    }
    // القبة الخشنة فوق السطح
    if (bp > 0) {
      var bh = 26 * bp;
      s += '<path d="M' + f(x - 44) + ' ' + SK + ' C' + f(x - 34) + ' ' + f(SK - bh * 1.3) + ' ' + f(x + 34) + ' ' + f(SK - bh * 1.3) + ' ' + f(x + 44) + ' ' + SK + ' Z" fill="' + EPI + '" stroke="' + INK + '" stroke-width="2.2"/>';
      s += '<path d="M' + f(x - 20) + ' ' + f(SK - bh * 0.55) + ' C' + f(x - 14) + ' ' + f(SK - bh * 1.05) + ' ' + f(x + 14) + ' ' + f(SK - bh * 1.05) + ' ' + f(x + 20) + ' ' + f(SK - bh * 0.55) + ' L' + f(x + 30) + ' ' + SK + ' L' + f(x - 30) + ' ' + SK + ' Z" fill="' + KER + '" stroke="' + KERD + '" stroke-width="1.4"/>';
      for (var z = 0; z < 5; z++) { var zx = x - 16 + z * 8, zy = SK - bh * (0.85 + 0.12 * Math.sin(z * 2)); s += line(zx, zy, zx + 2, zy - 5 * bp, KERD, 1.6); }
    }
  }
  if (o.cream > 0) { var cw = ""; for (var w = -300; w <= 940; w += 20) cw += (w === -300 ? "M" : "L") + w + " " + f(SK - 14 - 4 * Math.sin(w * 0.05 + t * 2)); s += op(o.cream, '<path d="' + cw + ' L940 ' + SK + ' L-300 ' + SK + ' Z" fill="#fbfaf2" stroke="' + INK + '" stroke-width="1.6" opacity=".92"/>'); }
  return s;
}
function goose(x, y, s, t) {
  var b = Math.sin(t * 3) * 5, d = "";
  d += line(-14, 30, -20, 96, ORANGE, 6) + line(14, 30, 10, 96, ORANGE, 6) + shape("M-34 96 L-6 96 L-20 88 Z", ORANGE, false, 2) + shape("M-4 96 L24 96 L10 88 Z", ORANGE, false, 2);
  d += shape("M-96 -10 L-130 -30 L-110 4 Z", "#fbfaf2", false, 2.4);
  d += E(0, 0, 100, 52, "#fbfaf2", 2.6) + '<path d="M-60 -10 C-20 -40 40 -30 60 0 C30 10 -20 14 -60 -10 Z" fill="#e7e2d4" stroke="' + INK + '" stroke-width="2"/>';
  d += '<path d="M70 -20 C96 -60 84 -110 ' + f(100 + b) + ' -150" stroke="' + INK + '" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M70 -20 C96 -60 84 -110 ' + f(100 + b) + ' -150" stroke="#fbfaf2" stroke-width="24" fill="none" stroke-linecap="round"/>';
  d += circle(104 + b, -158, 22, "#fbfaf2", false, 2.4) + shape("M120 -164 L156 -154 L120 -146 Z", ORANGE, false, 2.2) + circle(110 + b, -164, 3.5, INK, false, 0);
  return G(x, y, s, d);
}
function goosePimple(x, y, s, t) { var d = ""; for (var i = 0; i < 9; i++) { var px = -60 + (i % 3) * 60, py = -60 + Math.floor(i / 3) * 60; d += bumpDot(px, py, 1.6 + 0.08 * Math.sin(t * 3 + i), 0); } return G(x, y, s, d); }
function balance(x, y, tilt, t, L, Rr) {
  var a = tilt * 0.35 + Math.sin(t * 2) * 0.02, dx = Math.cos(a) * 170, dy = Math.sin(a) * 170, d = "";
  d += shape("M-60 230 L60 230 L16 200 L16 0 L-16 0 L-16 200 Z", "#b98a54", true, 2.4) + circle(0, 0, 14, GOLD, false, 2.4);
  d += line(-dx, -dy, dx, dy, INK, 9) + line(-dx, -dy, dx, dy, GOLD, 5);
  [[-dx, -dy, L], [dx, dy, Rr]].forEach(function (p) { d += line(p[0], p[1], p[0] - 60, p[1] + 110, INK, 2) + line(p[0], p[1], p[0] + 60, p[1] + 110, INK, 2) + '<path d="M' + f(p[0] - 80) + ' ' + f(p[1] + 110) + ' Q' + f(p[0]) + ' ' + f(p[1] + 150) + ' ' + f(p[0] + 80) + ' ' + f(p[1] + 110) + ' Z" fill="' + METAL + '" stroke="' + INK + '" stroke-width="2.4"/>' + G(p[0], p[1] + 108, 1, p[2]); });
  return G(x, y, 1, d);
}
function womanI(s, col) { return G(0, 0, s, shape("M-34 0 L-14 -80 L14 -80 L34 0 Z", col, true, 2.4) + circle(0, -104, 22, SKINB, false, 2.4) + '<path d="M-24 -104 C-26 -140 26 -140 24 -104 L28 -70 L18 -80 L14 -110 C0 -120 -14 -112 -18 -96 L-22 -70 Z" fill="' + HAIRS + '" stroke="' + INK + '" stroke-width="1.8"/>'); }
function manI(s, col) { return G(0, 0, s, R(-26, -80, 52, 80, col, 2.4, 8) + circle(0, -104, 22, SKINB, false, 2.4) + '<path d="M-22 -110 C-20 -132 20 -132 22 -110 C10 -118 -10 -118 -22 -110 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.8"/>'); }
function dna(x, y, h, t, k) { if (k <= 0) return ""; var a = "", b = "", r = ""; for (var i = 0; i <= 40; i++) { var yy = y - h / 2 + h * i / 40 * clamp(k), ph = i * 0.42 + t * 2.2, x1 = x + Math.sin(ph) * 34, x2 = x - Math.sin(ph) * 34; a += (i ? "L" : "M") + f(x1) + " " + f(yy); b += (i ? "L" : "M") + f(x2) + " " + f(yy); if (i % 3 === 0) r += line(x1, yy, x2, yy, i % 2 ? ORANGE : BLUE, 3); } return r + '<path d="' + a + '" stroke="' + INK + '" stroke-width="5" fill="none"/><path d="' + b + '" stroke="' + INK + '" stroke-width="5" fill="none"/>'; }
function snow(x0, x1, y0, y1, t, n) { var s = ""; for (var i = 0; i < n; i++) { var x = x0 + hsh(i) * (x1 - x0) + Math.sin(t * 1.5 + i) * 10, y = y0 + ((t * 40 + hsh(i + 9) * (y1 - y0)) % (y1 - y0)); s += T("❄", x, y, 22, "#7fb6dc", 700); } return s; }
function hexM(x, y, r, col, rot) { var P = []; for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3 + (rot || 0); P.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); } return shape(poly(P) + " Z", col, false, 2.2); }
function germ(x, y, s, t) { var d = ""; for (var i = 0; i < 10; i++) { var a = i * 0.628 + t * 0.4; d += line(Math.cos(a) * 40, Math.sin(a) * 40, Math.cos(a) * 60, Math.sin(a) * 60, OLIVE, 4) + circle(Math.cos(a) * 62, Math.sin(a) * 62, 6, OLIVE, false, 2); } d += circle(0, 0, 44, "#a9c46a", true, 2.6) + circle(-12, -8, 7, "#7d9a42", false, 0) + circle(14, 10, 9, "#7d9a42", false, 0); return G(x, y, s, d, Math.sin(t * 2) * 8); }
function soap(x, y, s, t) { var d = R(-70, -34, 140, 68, "#bfe3f0", 2.6, 24) + '<rect x="-70" y="-34" width="140" height="68" rx="24" fill="url(#hatch)" opacity=".2"/>' + T("SOAP", 0, 10, 26, BLUE, 900); for (var i = 0; i < 5; i++) { var q = (t * 0.6 + i / 5) % 1; d += op(1 - q, '<circle cx="' + f(-40 + i * 20) + '" cy="' + f(-44 - q * 90) + '" r="' + f(8 + i % 3 * 3) + '" fill="#fff" stroke="' + BLUE + '" stroke-width="1.6" opacity=".8"/>'); } return G(x, y, s, d); }
function clock(x, y, r, t, sp) { var a = t * (sp || 2), d = circle(0, 0, r, "#fff", false, 3); for (var i = 0; i < 12; i++) { var b = i * Math.PI / 6; d += line(Math.cos(b) * r * 0.82, Math.sin(b) * r * 0.82, Math.cos(b) * r * 0.94, Math.sin(b) * r * 0.94, INK, 3); } d += line(0, 0, Math.sin(a) * r * 0.75, -Math.cos(a) * r * 0.75, ORANGE, 5) + line(0, 0, Math.sin(a / 12) * r * 0.5, -Math.cos(a / 12) * r * 0.5, INK, 6) + circle(0, 0, 6, INK, false, 0); return G(x, y, 1, d); }
function thermoM(x, y, k, lvl, col) { k = pop(k); if (k <= 0) return ""; var h = 200 * lvl, d = R(-16, -230, 32, 240, "#fff", 2.4, 16) + circle(0, 20, 28, col, false, 2.4) + R(-8, 10 - h, 16, h + 10, col, 0, 6); for (var i = 0; i < 5; i++) d += line(16, -190 + i * 45, 28, -190 + i * 45, INK, 2); return G(x, y, k, d); }
function bottle(x, y, s, col, txt, rot) { var d = R(-34, -90, 68, 150, "#fbfaf2", 2.6, 12) + R(-18, -118, 36, 30, col, 2.4, 4) + R(-34, -50, 68, 64, col, 2, 4) + T(txt, 0, -10, 13, "#fff", 900); return G(x, y, s, d, rot); }
function dropsOn(x0, x1, y0, y1, t, n, k) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < n; i++) s += op(k, dropS(x0 + hsh(i + 4) * (x1 - x0), y0 + hsh(i + 8) * (y1 - y0) + Math.sin(t * 2 + i) * 2, 0.32, "#cfe8f6")); return s; }
function handTap(x, y, s, rot) { return G(x, y, s, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), rot); }

// ══ المشاهد ═════════════════════════════════════════════════
// 0: الست قدام المراية رافعة دراعها، وعدسة على ضهر دراعها فيها الحبوب
shot(0, camMove([320, 600, 1.0], [320, 610, 1.08]), function (u, d, t) {
  var s = room(t) + R(60, 380, 150, 420, "#dfeaf0", 3, 70) + '<rect x="60" y="380" width="150" height="420" rx="70" fill="url(#glass)" opacity=".5"/>' + line(90, 440, 120, 410, "#fff", 6, ' opacity=".7"');
  s += stand(260, t, { hand: [20 + Math.sin(t * 2) * 4, -420] });
  var ex = 260 + 10, ey = FL - 470;
  s += op(ease((u - 0.6) / 0.4), line(ex, ey, 420, 470, INK, 2, ' stroke-dasharray="8 6"'));
  s += pbub(490, 450, (u - 0.7) / 0.4, patch(0, 0, 100, 22, t, { hair: 1 }));
  return s + tag("جلد الوزة", 490, 620, (u - 2.2) / 0.3, ORANGE, 28) + qMark(150, 300, (u - 3.4) / 0.4, t, 0.6);
});
// 1: الليفة بتدعك والحبوب لسه موجودة
shot(1, camMove([320, 620, 1.05], [320, 620, 1.12]), function (u, d, t) {
  var s = paper() + armSide(t, { bump: 1, red: 0.25 + 0.2 * Math.sin(t * 6) });
  s += loofah(260 + Math.sin(u * 7) * 150, 600, 1.1, t);
  return s + pbub(470, 360, (u - 0.6) / 0.3, patch(0, 0, 90, 16, t, { red: 0.3 })) + qMark(170, 360, (u - 1.2) / 0.4, t, 0.7);
});
// 2: اسمها التقرن الشعري: وزة، وجلد بحبوب
shot(2, camMove([320, 600, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var s = paper() + nb("التقرن الشعري", 320, 300, (u - 0.2) / 0.3, 30);
  s += pbub(190, 620, (u - 1.6) / 0.4, goose(0, 0, 0.95, t)) + pbub(470, 600, (u - 2.0) / 0.4, patch(0, 0, 100, 20, t, {}));
  return s + tag("جلد الوزة", 190, 800, (u - 2.0) / 0.3, ORANGE, 26) + tag("جلد الفرخة", 470, 800, (u - 3.0) / 0.3, ORANGE, 26);
});
// 3: ٤ من كل ١٠ كبار
shot(3, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = paper(), k = counter(u, 1.0, 2.6, 0, 4);
  for (var i = 0; i < 10; i++) { var x = 120 + (i % 5) * 100, y = 560 + Math.floor(i / 5) * 200, on = i < k; s += pbub(x, y, (u - 0.1 - i * 0.06) / 0.3, figure(0, 0, 0.9, t + i, on ? ORANGE : PUTTY)); }
  return s + numBox(ar(k * 10) + "٪", 320, 320, (u - 0.8) / 0.3, 34) + tag("من الكبار", 320, 900, (u - 2.4) / 0.3, BLUE, 26);
});
// 4: الستات أكتر: الميزان بيميل ناحية الست
shot(4, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var tl = -ease((u - 0.3) / 0.8);
  return paper() + balance(320, 460, tl, t, womanI(0.9, BLOUSE), manI(0.9, "#5b7fa3")) + tag("الستات", 150, 330, (u - 0.4) / 0.3, ORANGE, 26) + tag("الرجالة", 490, 330, (u - 0.8) / 0.3, BLUE, 26);
});
// 5: ندخل جوه الجلد: دايرة بتكبر من الدراع لحد القطاع
shot(5, camMove([320, 620, 1.0], [320, 680, 1.15]), function (u, d, t) {
  var r = lerp(30, 900, ease((u - 0.2) / 0.9)), s = paper() + armSide(t, { bump: 1 });
  s += clipD(circD(320, 640, r), skinK(t, { plug: 1, only: 2 }));
  if (r < 860) s += '<circle cx="320" cy="640" r="' + f(r) + '" fill="none" stroke="' + INK + '" stroke-width="5"/>';
  return s + tag("جوه الجلد", 320, 400, (u - 0.5) / 0.3, BLUE, 28);
});
// 6: كل شعراية طالعة من البصيلة
shot(6, camMove([320, 640, 1.05], [320, 720, 1.3]), function (u, d, t) {
  var s = skinK(t, {}) + ring(320, 740, 70, t, ease((u - 1.0) / 0.8));
  return s + label(332, 812, 210, 930, "البصيلة", OLIVE, ease((u - 1.4) / 0.5), 22) + label(326, SK - 40, 420, 470, "شعراية", INK, ease((u - 0.3) / 0.5), 24);
});
// 7: البشرة بتعمل كيراتين يحميها
shot(7, camMove([320, 640, 1.3], [320, 650, 1.45]), function (u, d, t) {
  var s = skinK(t, { ker: 0.35 });
  var sh = pbub(500, 500, (u - 1.8) / 0.4, shape("M0 -56 L44 -40 C44 10 24 40 0 56 C-24 40 -44 10 -44 -40 Z", OLIVE, true, 2.6) + '<path d="M-16 0 L-4 14 L18 -14" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>');
  return s + sh + label(180, SK + 26, 170, 500, "الكيراتين", WARM, ease((u - 0.8) / 0.5), 26);
});
// 8: الكيراتين بيتعمل زيادة
shot(8, camMove([320, 650, 1.4], [320, 650, 1.3]), function (u, d, t) {
  var k = ease((u - 0.6) / 1.8), s = skinK(t, { ker: 0.35 + 0.65 * k });
  s += op(k, arrows(t, 470, SK + 20, 470, SK - 140, 3, WARM, 50));
  return s + tag("زيادة", 470, 470, (u - 1.6) / 0.3, ORANGE, 30);
});
// 9: الكيراتين بيتجمع ويسد فتحة البصيلة
shot(9, camMove([320, 660, 1.3], [320, 680, 1.75]), function (u, d, t) {
  var p = ease((u - 0.4) / 2.0), s = skinK(t, { ker: 1, plug: p * 0.62, bump: 0, only: 2 });
  for (var i = 0; i < 8; i++) { var q = wrap(t * 0.6 + i / 8, 0, 1), sx = i % 2 ? 150 : 490, gx = lerp(sx, 320 + (i % 2 ? -8 : 8), q), gy = lerp(SK + 22, SK + 30, q); s += op(1 - p * 0.8, circle(gx, gy, 4.5, KER, false, 1.2)); }
  return s + label(320, SK + 20, 400, 560, "سدادة", WARM, ease((u - 2.0) / 0.5), 22);
});
// 10: السدادة بتعمل حباية خشنة، وحواليها احمرار
shot(10, camMove([320, 640, 1.55], [320, 620, 1.2]), function (u, d, t) {
  var b = ease((u - 0.2) / 1.2), rd = ease((u - 2.2) / 1.0), s = skinK(t, { ker: 0.8, plug: lerp(0.62, 1, b), bump: b, red: rd });
  return s + label(320, SK - 30, 350, 470, "حباية خشنة", ORANGE, ease((u - 1.0) / 0.5), 20) + tag("احمرار", 220, 470, (u - 2.6) / 0.3, BEAM, 26);
});
// 11: وراثي: الست ومامتها، وبينهم DNA
shot(11, camMove([320, 620, 1.0], [320, 620, 1.05]), function (u, d, t) {
  var s = room(t) + mamaV(150, t, { old: 1, smile: 1, hand: [60, -200] }) + flip(470, mamaV(470, t, { smile: 1, hand: [60, -200] }));
  s += dna(320, 560, 300, t, ease((u - 0.6) / 1.0));
  s += pbub(150, 280, (u - 1.6) / 0.3, patch(0, 0, 50, 8, t, {})) + pbub(470, 280, (u - 2.0) / 0.3, patch(0, 0, 50, 8, t, {}));
  return s + tag("وراثي", 320, 360, (u - 0.4) / 0.3, ORANGE, 30);
});
// 12: الشتا ناشف بيزوده، والصيف بيهديه
shot(12, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = paper() + R(-300, 200, 620, 900, "#e4eef4", 0, 0) + R(320, 200, 620, 900, "#fbefd6", 0, 0) + line(320, 200, 320, 1045, INK, 3);
  s += snow(20, 300, 220, 980, t, 14) + sunS(470, 340, 52, t);
  var w = ease((u - 0.4) / 1.4), su = ease((u - 1.4) / 0.8);
  s += patch(165, 640, 110, 22, t, { k: 0.4 + 0.6 * w, red: 0.35 * w }) + patch(475, 640, 110, 22, t, { k: 1 - 0.75 * su });
  return s + tag("الشتا", 165, 300, (u - 0.2) / 0.3, BLUE, 28) + tag("ناشف", 165, 850, (u - 1.2) / 0.3, ORANGE, 26) + tag("الصيف", 475, 850, (u - 1.4) / 0.3, OLIVE, 28);
});
// 13: الهرمونات: البلوغ والحمل
shot(13, camMove([320, 620, 1.0], [320, 620, 1.05]), function (u, d, t) {
  var s = room(t) + stand(200, t, { hand: [70, -210] });
  for (var i = 0; i < 7; i++) { var a = t * 0.7 + i * 0.9, x = 220 + Math.cos(a) * 150, y = 480 + Math.sin(a * 1.3) * 160; s += op(ease((u - 0.3 - i * 0.1) / 0.3), hexM(x, y, 18, i % 2 ? "#e7a0b4" : "#c9a7e0", t + i)); }
  s += pbub(470, 640, (u - 1.0) / 0.3, patch(0, 0, 90, 18, t, { k: 0.3 + 0.7 * ease((u - 1.4) / 1.4) }));
  return s + tag("الهرمونات", 220, 300, (u - 0.2) / 0.3, BLUE, 26) + tag("البلوغ", 470, 470, (u - 1.6) / 0.3, ORANGE, 24) + tag("الحمل", 470, 820, (u - 2.2) / 0.3, ORANGE, 24);
});
// 14: مش عدوى ومش من قلة النضافة
shot(14, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = paper() + germ(180, 520, 1.3, t) + crossMark(180, 520, 1.6, (u - 0.6) / 0.3) + soap(470, 560, 1.3, t) + crossMark(470, 540, 1.6, (u - 1.6) / 0.3);
  return s + tag("مش عدوى", 180, 760, (u - 0.6) / 0.3, OLIVE, 26) + tag("مش وساخة", 470, 760, (u - 1.6) / 0.3, BLUE, 26);
});
// 15: الليفة الخشنة بتجرح الحبوب وبتسيب بقع غامقة
shot(15, camMove([320, 600, 1.1], [320, 620, 1.2]), function (u, d, t) {
  var r = ease((u - 0.4) / 1.4), sp = ease((u - 2.4) / 1.2), s = skinK(t, { ker: 0.7, plug: 1, red: 0.3 + 0.6 * r, spots: sp });
  s += loofah(320 + Math.sin(u * 6) * 220, SK - 50, 1.0, t) + crossMark(320, 400, 1.2, (u - 1.0) / 0.3);
  return s + tag("الليفة الخشنة", 320, 300, (u - 0.2) / 0.3, ORANGE, 26) + label(140, SK + 14, 170, 920, "بقع غامقة", MEL, ease((u - 2.8) / 0.5), 24);
});
// 16: شاور مية فاترة، ومدته قصيرة
shot(16, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = paper() + shower(170, 700, 2.0, t) + thermoM(430, 620, (u - 0.3) / 0.3, 0.45, WARM) + clock(430, 840, 70, t, 3);
  return s + tag("فاترة", 520, 380, (u - 0.6) / 0.3, WARM, 26) + crossMark(560, 470, 0.6, (u - 1.4) / 0.3) + T("سخنة", 560, 530, 22, BEAM, 800) + tag("قصيرة", 430, 960, (u - 2.0) / 0.3, BLUE, 26);
});
// 17: أول ٣ دقايق والجلد رطب: المرطب
shot(17, camMove([320, 620, 1.0], [320, 620, 1.06]), function (u, d, t) {
  var c = ease((u - 1.6) / 1.4), s = paper() + armSide(t, { bump: 1 }) + dropsOn(-60, 600, 560, 690, t, 10, 1 - c);
  s += op(c, E(260, 620, 60 + 200 * c, 30, "#fbfaf2", 1.6, ' opacity=".85"'));
  s += tubeC(lerp(560, 300, ease((u - 1.0) / 0.6)), 430, 0.8, "#7fb0d0", "CREAM", 60);
  var sec = Math.max(0, 180 - Math.floor(u * 40)), mm = Math.floor(sec / 60), ss = sec % 60;
  return s + numBox(ar(mm) + ":" + ar(ss < 10 ? "0" + ss : ss), 150, 330, (u - 0.2) / 0.3, 30) + tag("لسه رطب", 470, 860, (u - 0.6) / 0.3, BLUE, 26);
});
// 18: كريم يوريا ١٠–٢٠٪، أو لاكتيك أو سالسيليك
shot(18, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = paper() + pbub(190, 600, (u - 0.2) / 0.3, tubeC(0, 0, 1.4, "#5b9bd5", "UREA", -6)) + numBox("١٠–٢٠٪", 190, 860, (u - 1.0) / 0.3, 28);
  s += pbub(450, 470, (u - 2.4) / 0.3, bottle(0, 0, 1.2, "#e8a0b4", "LACTIC", 6)) + pbub(450, 760, (u - 3.2) / 0.3, bottle(0, 0, 1.2, "#7fae52", "SALICYLIC", -6));
  return s + tag("يوريا", 190, 330, (u - 0.4) / 0.3, BLUE, 26);
});
// 19: الكريم بيدوّب السدادة بالراحة
shot(19, camMove([320, 640, 1.2], [320, 660, 1.4]), function (u, d, t) {
  var p = ease((u - 0.6) / 1.8), s = skinK(t, { ker: 0.5, plug: 1 - p, bump: 1 - p, cream: 1, len: 50 * p });
  return s + label(320, SK - 10, 420, 470, "بيدوّبوا", BLUE, ease((u - 0.4) / 0.5), 26) + check(200, 480, (u - 2.4) / 0.3);
});
// 20: أربع أسابيع والجلد بينعم، ولو وقفتي بيرجع
shot(20, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var w = counter(u, 0.3, 2.0, 1, 4), back = ease((u - 2.6) / 0.8), k = 1 - ease((u - 0.3) / 1.8) + back;
  var s = paper() + cal2(320, 330, "أسبوع " + ar(w), (u - 0.1) / 0.3, 30) + patch(320, 640, 150, 26, t, { k: clamp(k) });
  s += op(back, arrow(500, 560, 520, 740, ORANGE, 6, 1)) + op(1 - back, check(500, 520, (u - 1.6) / 0.3));
  return s + tag("لو وقفتي", 320, 900, (u - 2.4) / 0.3, ORANGE, 26);
});
// 21: الدكتورة الجلدية: كريم ريتينويد أو ليزر للاحمرار
shot(21, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = room(t) + mamaV(150, t, { coat: 1, smile: 1, hand: [80, -240] }) + pbub(330, 300, (u - 0.3) / 0.3, G(0, 0, 0.7, medCard(0, 0, 1)));
  s += pbub(460, 450, (u - 1.4) / 0.3, bottle(0, 0, 1.3, "#c98ad6", "RETINOID", 0));
  var k = ease((u - 2.6) / 0.4); s += patch(460, 820, 90, 16, t, { red: 0.6 * (1 - ease((u - 3.0) / 1.0)) }) + beam(560, 660, 780, k, t, 20) + op(k, handpiece(560, 660, 0.6, 0, k, t));
  return s + tag("دكتورة جلدية", 150, 250, (u - 0.2) / 0.3, BLUE, 22);
});
// 22: جوه الحباية: شعرة ملفوفة زي الزنبرك ومحبوسة
shot(22, camMove([320, 640, 1.1], [320, 720, 2.0]), function (u, d, t) {
  var s = skinK(t, { ker: 0.6, plug: 1, coil: function (j) { return j === 2 ? 1 : 0; } });
  return s + label(330, 720, 250, 860, "ملفوفة زي الزنبرك", ORANGE, ease((u - 2.0) / 0.6), 18) + label(330, SK + 20, 250, 600, "محبوسة", BEAM, ease((u - 4.2) / 0.5), 18);
});
// 23: مشهد المتابعة: لايك، وبعدين متابعة
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.1, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35));
  var hp = ease((u - (tap - 0.7)) / 0.6) - ease((u - (tap + 0.3)) / 0.5), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += handTap(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.3) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.4) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
