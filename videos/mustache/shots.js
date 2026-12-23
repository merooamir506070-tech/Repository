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
// ══ أدوات فيديو شعر الوش عند الستات ═════════════════════════
function limb3(P, col, w) { var d = poly(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + (w + 6) + '" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; }
var HR4 = "#9a4f2c", HR4D = "#6e3519", SWT = "#8e4a63", SWTD = "#6f3349", TR = "#7d8a55", TRD = "#626e40", SNK = "#f4efe0";
function mama4(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 2.2) * 1.5, pat = o.pat ? -Math.abs(Math.sin(t * 6)) * 12 : 0, sit = o.lap || o.prone, dy = sit ? 90 : 0;
  if (sit) {
    g += R(-90, -170, 130, 18, WOOD, 2.2, 3) + R(-90, -440, 18, 290, WOOD, 2.2, 3) + R(-84, -152, 12, 152, WOOD, 2) + R(22, -152, 12, 152, WOOD, 2);
    g += limb3([[-30, -186], [86, -176], [90, -14]], TRD, 38) + shape("M70 -14 C68 -2 104 0 110 -8 L100 -14 Z", SNK, false, 2);
    g += limb3([[-20, -180], [96, -170], [102, -14]], TR, 40) + shape("M82 -14 C80 -2 118 0 122 -8 L112 -14 Z", SNK, false, 2);
  } else {
    g += shape("M-30 -250 L-36 -14 L-4 -14 L2 -190 Z", TRD, true, 2.4) + shape("M-38 -14 C-40 -2 -6 -2 2 -10 L-4 -14 Z", SNK, false, 2);
    g += shape("M-16 -250 L30 -250 L36 -14 L2 -14 Z", TR, true, 2.4) + shape("M0 -14 C-2 -2 40 0 44 -8 L36 -14 Z", SNK, false, 2) + line(14, -236, 18, -30, "#2e3850", 1.4, ' opacity=".5"');
  }
  var u = "";
  u += shape("M-26 -400 Q2 -414 30 -400 L36 -240 Q2 -230 -34 -240 Z", SWT, false, 2.4);
  u += shape("M-30 -404 Q-16 -410 -4 -404 L6 -330 L" + (sit ? "10 -236 Q-14 -228 -40 -236" : "14 -150 Q-14 -142 -46 -152") + " L-38 -300 Z", SWT, true, 2.4);
  u += shape("M22 -398 Q30 -404 36 -396 L" + (sit ? "40 -240 Q34 -236 26 -238" : "46 -160 Q36 -154 26 -158") + " L22 -300 Z", SWTD, true, 2.2);
  var back = "", front = "", bb = "";
  if (o.hold) {
    back = limb3([[-8, -392], [6, -300], [62, -276]], SWTD, 22) + circle(66, -276, 11, SKINB, false, 1.8);
    bb = '<g transform="translate(58 -398) scale(0.92) rotate(6)">' + babyF({ burp: o.bburp, cry: o.bcry, sleep: o.bsleep, stain: o.bstain }, t) + '</g>';
    front = limb3([[14, -392], [48, -318 + pat * 0.4], [86, -346 + pat]], SWT, 22) + '<path d="M84 ' + f(-358 + pat) + ' q16 -2 18 12 q-6 10 -18 6 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>' + (o.pat ? patMarks(112, -354, t, 1) : "");
  } else if (o.lap) {
    bb = baby(60, -196, 0.62, SIT, t, { smile: !o.bcry, cry: o.bcry, sleep: o.bburp });
    back = limb3([[-8, -392], [-30, -300], [34, -266 + pat]], SWTD, 22) + circle(38, -266 + pat, 11, SKINB, false, 1.8);
    front = limb3([[14, -392], [70, -330], [88, -300]], SWT, 22) + '<path d="M84 -306 q18 -4 22 8 q-8 10 -22 4 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>' + (o.pat ? patMarks(10, -270, t, 1) : "");
  } else if (o.prone) {
    bb = baby(60, -206, 0.62, PRONE, t, { smile: 1 });
    back = limb3([[-8, -392], [-20, -300], [0, -250]], SWTD, 22) + circle(2, -246, 10, SKINB, false, 1.8);
    front = limb3([[14, -392], [40, -300], [30, -262 + pat]], SWT, 22) + '<path d="M18 ' + f(-268 + pat) + ' q14 -8 26 0 q-4 10 -26 6 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>' + (o.pat ? patMarks(34, -300, t, 1) : "");
  } else {
    back = limb3([[-8, -392], [-22, -310], [-14, -236]], SWTD, 22) + circle(-14, -230, 10, SKINB, false, 1.8);
    front = limb3([[14, -392], [22, -312], [34, -236]], SWT, 22) + circle(36, -230, 11, SKINB, false, 2);
  }
  // الراس والشعر: بوب مموّج نحاسي لحد الكتف
  var h = "";
  h += '<path d="M-50 -470 C-60 -540 20 -566 50 -520 C64 -498 60 -470 50 -452 L40 -410 C30 -396 10 -398 4 -412 L-34 -404 C-56 -414 -66 -440 -50 -470 Z" fill="' + HR4 + '" stroke="' + INK + '" stroke-width="2.2"/>';
  h += R(-6, -444, 18, 40, SKINB, 2);
  h += shape("M10 -514 C36 -516 48 -494 46 -470 C46 -452 36 -436 18 -436 C6 -436 0 -450 0 -470 C0 -494 2 -512 10 -514 Z", SKINB, false, 2.2);
  h += '<path d="M46 -480 q8 6 2 13" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>';
  h += '<path d="M-36 -500 C-20 -540 30 -546 48 -510 C30 -520 18 -514 8 -502 C2 -486 -10 -478 -22 -474 Z" fill="' + HR4 + '" stroke="' + INK + '" stroke-width="1.8"/>';
  h += '<path d="M-44 -470 q10 14 0 28 q-8 14 4 26 M-26 -468 q8 14 0 28 q-6 12 4 22" stroke="' + HR4D + '" stroke-width="2.4" fill="none"/>';
  h += circle(-2, -466, 8, SKINB, false, 1.8) + '<circle cx="-2" cy="-452" r="7" fill="none" stroke="#d8b04a" stroke-width="2.6"/>';
  h += '<path d="M-24 -404 C0 -390 30 -392 40 -404 L40 -394 C30 -380 -6 -380 -26 -394 Z" fill="' + SWTD + '" stroke="' + INK + '" stroke-width="2"/>';
  var bl = Math.abs(Math.sin(t * 0.8)) > 0.97 ? 0.25 : 1;
  h += E(30, -484, 3.6, 4.4 * bl, INK, 0) + line(22, -498, 40, -500, HR4D, 2.6) + line(32, -489, 38, -492, INK, 1.6);
  if (o.worry) h += line(20, -500, 36, -494, "#3a2418", 2.6);
  if (o.smile) h += '<path d="M26 -458 q8 7 15 -1" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="20" cy="-466" r="7" fill="#f0a58e" opacity=".7"/>';
  else h += line(27, -456, 37, -457, "#b8434f", 3);
  g += '<g transform="translate(0 ' + f(dy + b) + ')">' + back + u + h + '</g>' + (sit ? bb : '<g transform="translate(0 ' + f(b) + ')">' + bb + '</g>') + '<g transform="translate(0 ' + f(dy + b) + ')">' + front + '</g>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}
var HORM = "#e39a3b", BULBC = "#e2a184", BLACK = "#2a1c14";
function P_(d, col, w, ex) { return '<path d="' + d + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2.4) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
// وقت نطق كلمة من أول السطر (نفس حساب الترجمة)
function cue(i, word) { var l = LN[i], w = l.text.split(" "), tot = w.join("").length, a = 0; for (var k = 0; k < w.length; k++) { if (w[k].indexOf(word) === 0) return (l.end - l.start) * a / tot; a += w[k].length; } throw new Error("cue " + i + " " + word); }
function floorR(t) { return paper() + R(-600, FL, 1840, 600, "#dcc9a6", 0, 0) + '<rect x="-600" y="' + FL + '" width="1840" height="600" fill="url(#hatch)" opacity=".25"/>' + line(-600, FL, 1240, FL, INK, 2.6); }
function eyes(x, dx, y, r, look, t, mode, skinLid) {
  var s = "", bl = Math.abs(Math.sin(t * 0.8 + x)) > 0.985 ? 0.15 : 1;
  [-1, 1].forEach(function (q) { var ex = x + q * dx;
    if (mode === "sleep" || (mode === "soft" && bl < 1)) s += P_("M" + f(ex - r) + " " + f(y) + " q" + f(r) + " " + f(r) + " " + f(2 * r) + " 0", INK, 3);
    else if (mode === "happy" || (mode === "wink" && q > 0)) s += P_("M" + f(ex - r) + " " + f(y + 3) + " q" + f(r) + " " + f(-r * 1.2) + " " + f(2 * r) + " 0", INK, 3);
    else s += E(ex, y, r, r * 1.1 * bl, "#fff", 2) + circle(ex + (look || 0) * r * 0.4, y, r * 0.5 * bl, INK, false, 0);
    if (mode === "soft") { var ly = y - r * 0.35; s += '<path d="M' + f(ex - r - 1.5) + ' ' + f(ly) + ' Q' + f(ex) + ' ' + f(y - r * 2.1) + ' ' + f(ex + r + 1.5) + ' ' + f(ly) + ' Q' + f(ex) + ' ' + f(ly - r * 0.45) + ' ' + f(ex - r - 1.5) + ' ' + f(ly) + ' Z" fill="' + (skinLid || SKINB) + '"/>' + P_("M" + f(ex - r - 1) + " " + f(ly) + " Q" + f(ex) + " " + f(ly - r * 0.5) + " " + f(ex + r + 1) + " " + f(ly), INK, 3.4); } });
  return s;
}
// وش من قدام. الست رقم ٣ (شعر بوب نحاسي، حلق، بلوفر برقوقي). o.man جوزها (o.beard من ٠ لـ١).
// o.mode: calm/shock/wink/smile، o.fuzz وبر، o.st شنب (٠–١)، o.dots بصيلات بتنور، o.hot مناطق حساسة
function headF(x, y, s, t, o) {
  o = o || {}; var g = "", m = o.man, sk = m ? "#e9b893" : SKINB, br = Math.sin(t * 2) * 1.5, i;
  if (!m) g += shape("M0 -182 C-90 -186 -130 -120 -126 -50 C-150 -20 -120 10 -138 40 C-150 80 -120 100 -128 132 C-90 160 -50 150 -40 130 L40 130 C50 150 90 160 128 132 C120 100 150 80 138 40 C120 10 150 -20 126 -50 C130 -120 90 -186 0 -182 Z", HR4, false, 3) + P_("M-112 -30 q-14 30 0 56 q-14 30 2 62 M112 -30 q14 30 0 56 q14 30 -2 62", HR4D, 3);
  if (!o.nobust) g += shape("M-190 270 C-180 200 -110 184 -44 172 L44 172 C110 184 180 200 190 270 Z", m ? "#4f7aa0" : SWT, true, 3);
  g += R(-38, 100, 76, 80, m ? "#d9a27c" : SKINS, 2.4, 10);
  g += m ? shape("M-50 170 L0 210 L50 170 L58 190 L10 226 L-10 226 L-58 190 Z", "#3f6486", false, 2.4) : R(-52, 146, 104, 42, SWTD, 2.6, 16) + P_("M-30 152 v30 M-10 152 v30 M10 152 v30 M30 152 v30", INK, 1.2, ' opacity=".4"');
  [-1, 1].forEach(function (q) { g += E(q * 94, -8, 15, 24, sk, 2.4); if (!m) g += '<circle cx="' + f(q * 98) + '" cy="28" r="13" fill="none" stroke="#d8b04a" stroke-width="4"/>'; });
  g += shape(m ? "M-94 -60 C-98 40 -84 100 -40 136 Q0 152 40 136 C84 100 98 40 94 -60 C90 -150 -90 -150 -94 -60 Z" : "M-92 -60 C-96 40 -70 114 0 142 C70 114 96 40 92 -60 C90 -150 -90 -150 -92 -60 Z", sk, false, 3);
  if (m && o.beard > 0) { var bk = clamp(o.beard); g += op(0.3 + 0.7 * bk, shape("M-93 -10 C-88 20 -60 34 -44 48 Q0 34 44 48 C60 34 88 20 93 -10 C98 60 " + f(84) + " " + f(110 + 40 * bk) + " " + f(40) + " " + f(142 + 60 * bk) + " Q0 " + f(152 + 76 * bk) + " -40 " + f(142 + 60 * bk) + " C-84 " + f(110 + 40 * bk) + " -98 60 -93 -10 Z", "#3a2a20", true, 2.6)) + E(0, 78, 34, 17, sk, 0); }
  if (o.hot > 0) g += op(o.hot * (0.6 + 0.3 * Math.sin(t * 6)), E(0, 57, 46, 15, ORANGE, 0, ' opacity=".55"') + E(0, 118, 34, 17, ORANGE, 0, ' opacity=".55"'));
  if (!m) g += E(-58, 34, 20, 13, "#f0a58e", 0, ' opacity=".55"') + E(58, 34, 20, 13, "#f0a58e", 0, ' opacity=".55"');
  if (o.fuzz > 0) for (i = 0; i < 190; i++) { var a = hsh(i) * 6.283, rr = Math.sqrt(0.25 + 0.75 * hsh(i + 50)), fx = Math.cos(a) * 82 * rr, fy = 10 + Math.sin(a) * 112 * rr, sw = Math.sin(t * 3 + i) * 2.5; if (Math.abs(fy + 28) < 34 && Math.abs(fx) < 62) continue; g += op(o.fuzz, P_("M" + f(fx) + " " + f(fy) + " q" + f(sw * 0.5) + " 3 " + f((fx > 0 ? 3 : -3) + sw * 0.6) + " 7", "#c99a68", 0.9)); }
  if (o.dots > 0) for (i = 0; i < 70; i++) { var dx = -62 + (i % 10) * 13.8 + (Math.floor(i / 10) % 2) * 6, dy = 46 + Math.floor(i / 10) * 13; if (Math.abs(dx) > 88 - (dy - 40) * 0.62 || (Math.abs(dx) < 36 && dy > 60 && dy < 96)) continue; g += pbub(dx, dy, o.dots * 3 - i / 35, circle(0, 0, 4 + Math.sin(t * 5 + i) * 0.8, HORM, false, 1.2)); }
  var md = o.mode || "calm";
  g += eyes(0, 40, -18, md === "shock" ? 19 : 14, o.look || 0, t, md === "wink" ? "wink" : md === "happy" ? "happy" : md === "shock" ? "" : "soft", sk);
  if (!m && md !== "happy") g += P_("M-56 -26 l-9 -7 M" + (md === "wink" ? "56 -18 l9 -5" : "56 -26 l9 -7"), INK, 3);
  var by = md === "shock" ? -66 : -50; g += P_("M-60 " + by + " q20 -13 40 -2 M60 " + by + " q-20 -13 -40 -2", m ? "#2a1c14" : HR4D, m ? 9 : 5);
  g += P_("M-3 0 q-10 26 -10 32 q10 8 22 2", m ? "#b97f5b" : "#c4865f", 3);
  if (md === "shock") g += E(0, 84, 13, 17, "#8e2f33", 3); else g += P_("M-27 76 q27 " + (md === "calm" ? 8 : 24) + " 54 0", "#b8434f", 6);
  if (o.st > 0) { var n = 26; for (i = 0; i < n; i++) { var k = i / (n - 1) * 2 - 1, ln = (10 + 12 * o.st) * clamp(o.st * 1.5); g += P_("M" + f(k * 40) + " " + f(46 + Math.abs(k) * 6) + " q" + f(k * 4) + " " + f(ln * 0.6) + " " + f(k * 13 + Math.sin(t * 3 + i)) + " " + f(ln), BLACK, 1.8 + 1.6 * o.st); } }
  if (m) g += shape("M-98 -50 C-112 -150 -50 -178 6 -172 C70 -176 112 -140 98 -50 C90 -84 78 -104 50 -108 C10 -98 -40 -100 -66 -112 C-84 -96 -92 -80 -98 -50 Z", "#2f2119", true, 3);
  else g += shape("M-100 -40 C-118 -130 -60 -184 10 -180 C80 -176 116 -120 100 -36 C92 -78 74 -106 44 -124 C8 -92 -50 -84 -78 -78 C-90 -66 -96 -56 -100 -40 Z", HR4, false, 3) + P_("M44 -124 C20 -110 -20 -112 -50 -100 M50 -140 C20 -150 -20 -146 -56 -122", HR4D, 3);
  if (o.crown) g += "";
  return G(x, y + br, s, g);
}
// الشعراية الشخصية: (x, y) جذرها. o.wave بتشاور، o.crown تاج، o.muscle عضلات، o.bag شنطة، o.sm حزينة
function hairG(x, y, s, t, o) {
  o = o || {}; var w = o.w || 24, sway = Math.sin(t * 3) * 6, g = "", tx = 16 + sway;
  g += '<path d="M' + f(-w / 2) + ' 0 C' + f(-w / 2 - 6) + ' -70 ' + f(-w / 2 + tx * 0.4) + ' -130 ' + f(tx + 16) + ' -186 C' + f(w / 2 + tx * 0.7) + ' -130 ' + f(w / 2 + 4) + ' -70 ' + f(w / 2) + ' 0 Z" fill="' + (o.col || BLACK) + '" stroke="' + INK + '" stroke-width="2.4"/>';
  var hy = -82 + Math.sin(t * 9) * 10, c = o.col || BLACK;
  if (o.muscle) { [-1, 1].forEach(function (q) { var p = Math.sin(t * 6) * 3; g += P_("M" + q * 8 + " -60 L" + q * 44 + " -58 L" + q * 40 + " -100", c, 11) + E(q * 28, -70 - p, 15, 11 + p, c, 0) + circle(q * 40, -104, 9, c, false, 0); }); }
  else { g += P_("M8 -58 Q34 -60 " + f(o.wave ? 48 : 38) + " " + f(o.wave ? hy - 20 : -34), c, 7) + P_("M-8 -58 Q-30 -50 -34 -26", c, 7); if (o.wave) g += circle(48, hy - 24, 8, c, false, 0); }
  var fy = -92; g += eyes(3, 10, fy, 9, 0, t, o.mode || "") + P_("M-5 " + (fy + 18) + " q9 " + (o.sad ? -8 : 9) + " 18 0", "#fff", 3);
  if (o.st) g += '<path d="M4 ' + (fy + 14) + ' q-14 -8 -26 4 q14 8 26 0 q12 8 26 0 q-12 -12 -26 -4 Z" fill="#8a5a34" stroke="#fff" stroke-width="1.4"/>';
  if (o.crown) g += G(tx + 4, -160, 1, shape("M-28 0 L-32 -34 L-14 -18 L0 -42 L14 -18 L32 -34 L28 0 Z", GOLD, false, 2.6) + circle(0, -12, 4, ORANGE, false, 1.4), 8);
  if (o.bag) g += G(-34, -14, 1, R(-22, 0, 44, 32, "#9a5a3a", 2.4, 5) + P_("M-9 0 v-9 h18 v9", INK, 3));
  return G(x, y, s, g);
}
// هرمون التستوستيرون: كورة برتقالي مكتوب عليها T
function horm(x, y, s, t, o) {
  o = o || {}; var g = "", st = Math.sin(t * 9) * 9;
  g += P_("M-14 34 L" + f(-16 + st) + " 62 l-10 0 M14 34 L" + f(16 - st) + " 62 l10 0", INK, 5);
  g += P_("M-34 0 Q-54 10 -52 " + f(26 + st) , INK, 5) + (o.knock ? P_("M34 -4 Q56 -14 " + f(66 + Math.sin(t * 16) * 9) + " -10", INK, 6) + circle(68 + Math.sin(t * 16) * 9, -10, 8, HORM, false, 2.4) : P_("M34 0 Q54 10 52 " + f(26 - st), INK, 5));
  g += circle(0, 0, 40, HORM, true, 3) + eyes(0, 14, -10, 9, o.look == null ? 0.6 : o.look, t) + T("T", 0, 30, 30, "#fff", 900);
  g += o.cap === false ? "" : shape("M-34 -24 C-30 -56 30 -56 34 -24 Z", BLUE, false, 2.4) + P_("M22 -26 L56 -24", INK, 6);
  return G(x, y + Math.abs(Math.sin(t * 9)) * -4, s, g);
}
function hdot(x, y, r) { return circle(x, y, r, HORM, false, 1.8) + (r > 9 ? T("T", x, y + r * 0.42, r * 1.2, "#fff", 900) : ""); }
// وش البصيلة: st = sleep / wake / up / happy / tired / listen
function bulb(x, y, s, t, st) {
  var g = "", br = st === "sleep" ? Math.sin(t * 2) * 2.5 : 0;
  g += E(0, 58, 22, 16, "#b8483e", 2.4) + E(0, 0, 56 + br, 60 + br, BULBC, 3) + '<ellipse cx="0" cy="0" rx="56" ry="60" fill="url(#hatch)" opacity=".6"/>';
  if (st === "sleep") g += eyes(0, 22, -4, 11, 0, t, "sleep") + E(0, 22, 5 + br, 5 + br, "#8e2f33", 2);
  else if (st === "tired") g += eyes(0, 22, -4, 12, 0, t) + R(-36, -20, 28, 13, BULBC, 0) + R(8, -20, 28, 13, BULBC, 0) + line(-35, -6, -9, -6, INK, 2.6) + line(9, -6, 35, -6, INK, 2.6) + E(0, 24, 13, 6 + 8 * Math.abs(Math.sin(t * 1.6)), "#8e2f33", 2.4);
  else if (st === "wake") g += eyes(0, 22, -6, 16, 0, t) + E(0, 26, 10, 13, "#8e2f33", 2.4) + P_("M-36 -34 l22 -6 M36 -34 l-22 -6", INK, 4);
  else if (st === "listen") g += eyes(0, 20, -6, 12, -1, t) + E(0, 24, 6, 6, "#8e2f33", 2) + G(-56, -6, 1 + 0.08 * Math.sin(t * 8), shape("M6 -26 C-34 -46 -40 10 -14 20 C-4 24 4 18 6 10 Z", BULBC, false, 3) + P_("M-4 -14 q-18 -4 -12 16", INK, 2.4));
  else g += eyes(0, 22, -6, 12, 0, t, st === "happy" ? "happy" : "") + P_("M-18 16 q18 18 36 0", "#8e2f33", 5);
  if (st === "sleep" || st === "tired") g += shape("M-46 -34 C-30 -66 30 -66 46 -34 Q0 -48 -46 -34 Z", "#7d8fb8", true, 2.6) + shape("M20 -56 C50 -70 74 -50 78 -22 C62 -34 50 -36 40 -40 Z", "#7d8fb8", false, 2.6) + circle(78, -18, 9, "#fff", false, 2.2);
  return G(x, y, s, g);
}
// قطاع الجلد: ٣ بصيلات كبار. o.h(j) => {st, len, w, col, tip, none}، o.vess هرمون في الدم
var SF = 430, FX = [130, 320, 510], BY = 730;
function skinM(t, o) {
  o = o || {}; var s = paper(), i;
  s += R(-400, SF, 1440, 460, DERM, 0, 0) + '<rect x="-400" y="' + SF + '" width="1440" height="460" fill="url(#hatch)" opacity=".16"/>' + R(-400, SF + 440, 1440, 500, FAT, 0, 0);
  for (i = 0; i < 20; i++) s += E(-360 + i * 72, SF + 530 + (i % 3) * 38, 36, 24, "#f7e6a8", 1.6);
  s += R(-400, SF, 1440, 42, EPI, 0, 0) + line(-400, SF, 1040, SF, INK, 3.4) + line(-400, SF + 42, 1040, SF + 42, INK, 1.4, ' opacity=".5"');
  // وعاء دم تحت البصيلات وفروع ليها
  FX.forEach(function (x) { s += P_("M" + x + " 868 L" + x + " 790", INK, 17) + P_("M" + x + " 868 L" + x + " 790", "#d4685c", 12); });
  s += P_("M-400 878 C0 862 300 892 1040 872", INK, 41) + P_("M-400 878 C0 862 300 892 1040 872", "#d4685c", 35);
  for (i = 0; i < 12; i++) { var cx = -100 + ((t * 60 + i * 80) % 960); s += E(cx, 877, 9, 6, "#a63c34", 0); }
  if (o.vess) for (i = 0; i < 6; i++) s += hdot(-60 + ((t * 90 + i * 130) % 780), 874 + Math.sin(t * 3 + i) * 4, 13);
  FX.forEach(function (x, j) {
    var h = (o.h && o.h(j)) || {}, w = h.w || 5, len = h.len == null ? 60 : h.len, jx = h.jx || 0;
    s += shape("M" + (x - 30) + " " + SF + " L" + (x - 17) + " " + (SF + 50) + " L" + (x - 17) + " " + (BY - 40) + " L" + (x + 17) + " " + (BY - 40) + " L" + (x + 17) + " " + (SF + 50) + " L" + (x + 30) + " " + SF + " Z", SHEATH, false, 2.4);
    if (!h.none) { var top = SF - len; s += '<path d="M' + f(x - w / 2) + ' ' + (BY - 44) + ' L' + f(x - w / 2) + ' ' + SF + ' Q' + f(x - w / 2) + ' ' + f((SF + top) / 2) + ' ' + f(x + len * 0.16 + Math.sin(t * 2 + j) * 5) + ' ' + f(top) + ' Q' + f(x + w / 2 + 3) + ' ' + f((SF + top) / 2) + ' ' + f(x + w / 2) + ' ' + SF + ' L' + f(x + w / 2) + ' ' + (BY - 44) + ' Z" fill="' + (h.col || "#b98d5c") + '" stroke="' + INK + '" stroke-width="1.4"/>'; }
    s += bulb(x + jx, BY, 1, t, h.st || "sleep");
    if ((h.st || "sleep") === "sleep" && !h.noz) s += zzz(x + 50, BY - 64, t + j * 0.4, 1, BLUE);
  });
  return s;
}
function mix(a, b, k) { var p = function (c) { return [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }); }, A = p(a), B = p(b); return "#" + A.map(function (v, i) { return ("0" + Math.round(lerp(v, B[i], clamp(k))).toString(16)).slice(-2); }).join(""); }
// جسم الست من قدام (شفاف): كلى وغدد كظرية ورحم ومبايض
function bodyW(x, y, s, t, o) {
  o = o || {}; var g = "", sk = SKINB, b = Math.sin(t * 2) * 1.5;
  g += limb3([[-34, 60], [-40, 210], [-36, 340]], TR, 58) + limb3([[34, 60], [40, 210], [36, 340]], TR, 58);
  g += shape("M-70 382 L-70 366 Q-36 344 -14 366 L-14 382 Z M70 382 L70 366 Q36 344 14 366 L14 382 Z", SNK, false, 2.6);
  g += limb3([[-86, -170], [-116, -60], [-120, 40]], SWT, 32) + circle(-120, 58, 17, sk, false, 2.4) + limb3([[86, -170], [116, -60], [120, 40]], SWT, 32) + circle(120, 58, 17, sk, false, 2.4);
  g += shape("M-88 -196 Q0 -224 88 -196 C98 -130 66 -80 66 -40 C68 0 84 30 80 78 Q0 100 -80 78 C-84 30 -68 0 -66 -40 C-66 -80 -98 -130 -88 -196 Z", SWT, true, 3);
  g += headF(0, -304, 0.56, 0, { mode: o.mode || "smile", nobust: 1 });
  // شباك أشعة
  g += '<path d="M-58 -112 Q0 -126 58 -112 C52 -80 52 -30 58 0 C64 30 66 50 62 70 Q0 86 -62 70 C-66 50 -64 30 -58 0 C-52 -30 -52 -80 -58 -112 Z" fill="#fbeee0" stroke="' + INK + '" stroke-width="2.6"/>';
  g += P_("M-3 -114 V20 M-3 20 L-24 60 M-3 20 L18 60", "#c4544a", 5) + P_("M6 -114 V18", "#5b7fa3", 5);
  [-1, 1].forEach(function (q) {
    g += '<g transform="translate(' + f(q * 33) + ' -60) scale(' + q + ' 1)">' + P_("M-10 2 L-24 6", "#c4544a", 5) + '<path d="M-6 -24 C16 -30 22 -4 16 14 C10 30 -10 28 -9 14 C-8 6 -2 4 -3 -2 C-4 -8 -14 -14 -6 -24 Z" fill="#a8534a" stroke="' + INK + '" stroke-width="2"/></g>';
    g += (o.adr ? glow(q * 32, -94, 24 + Math.sin(t * 5) * 3, o.adr) : "") + shape("M" + (q * 32 - 17) + " -84 Q" + (q * 32) + " -112 " + (q * 32 + 17) + " -84 Q" + (q * 32) + " -92 " + (q * 32 - 17) + " -84 Z", "#e8b84a", false, 2.2);
    g += P_("M" + q * 10 + " 22 C" + q * 24 + " 8 " + q * 40 + " 10 " + q * 42 + " 26", "#d98c86", 7) + (o.ov ? glow(q * 40, 36, 24 + Math.sin(t * 5 + 1) * 3, o.ov) : "") + E(q * 40, 36, 13, 10, "#f3d9cf", 2.2) + circle(q * 40 - 4, 35, 2.6, "#c98a6e", false, 0) + circle(q * 40 + 5, 38, 2.6, "#c98a6e", false, 0);
  });
  g += shape("M-18 18 Q0 10 18 18 C16 40 8 50 6 66 L-6 66 C-8 50 -16 40 -18 18 Z", "#d98c86", true, 2.4);
  return G(x, y + b, s, g);
}
// يافطة محل
function shopSign(x, y, k, txt, sub, t) { return pbub(x, y, k, G(0, 0, 1, line(-50, -64, -50, -40, INK, 4) + line(50, -64, 50, -40, INK, 4) + R(-96, -42, 192, 84, "#f2c14e", 3, 8) + R(-88, -34, 176, 68, "#fbf0cf", 1.6, 5) + T(txt, 0, 0, 30, ORANGE, 900) + T(sub, 0, 26, 21, INK, 800), Math.sin(t * 2.4) * 4)); }
function ovary(x, y, s, t, cy) {
  var g = P_("M-250 60 C-200 0 -170 -10 -120 0", "#d98c86", 30) + E(0, 0, 150, 108, "#f3d9cf", 4) + '<ellipse rx="150" ry="108" fill="url(#hatch)" opacity=".5"/>', n = 12;
  for (var i = 0; i < n; i++) { var a = i / n * 6.283, k = clamp(cy * n - i); if (k > 0) g += G(Math.cos(a) * 112, Math.sin(a) * 74, pop(k) * (1 + 0.06 * Math.sin(t * 4 + i)), circle(0, 0, 23, "#bcd6e6", false, 2.6) + circle(-7, -7, 5, "#fff", false, 0)); }
  return G(x, y, s, g + E(0, 0, 60, 36, "#e8b9ad", 2.2));
}
function womanIc(col) { return shape("M-26 0 L-40 0 L-16 -78 L16 -78 L40 0 Z", col, true, 2.6) + shape("M-26 -92 C-32 -144 32 -144 26 -92 C30 -78 20 -74 16 -80 L-16 -80 C-20 -74 -30 -78 -26 -92 Z", HR4, false, 2.2) + E(0, -102, 17, 20, SKINB, 2.2); }
var LND = [[-14, 90], [-9, 43], [-9, 37], [-5.5, 36], [-2, 36.8], [0, 38.5], [3, 42], [6, 43.2], [9, 44.3], [12, 42], [15.5, 40], [16, 38], [17, 39], [18.5, 40], [16, 41.5], [13.5, 43.5], [13, 45.5], [15, 45], [19, 42], [20, 39.5], [22, 36.7], [24, 38], [23, 40.3], [26, 40.8], [29, 41.2], [28, 43.5], [31, 46.5], [35, 45], [38, 47], [38, 44.5], [41.5, 42], [48, 43], [48, 90]];
var LND2 = [[26, 40], [27, 37], [30.5, 36.5], [36, 36.7], [35, 33], [34, 31.2], [31, 31.5], [25, 31.8], [20, 32.5], [19, 30.3], [15, 32.3], [11, 33.5], [11, 37], [5, 36.9], [-2, 35.2], [-6, 35.8], [-10, 31], [-16, 22], [-17, 14], [-8, 4.5], [8, 4.5], [9.5, -1], [13, -12], [13, -40], [33, -40], [40, -14], [39, -5], [47, 3], [51, 11.5], [43, 11.8], [39.5, 15.5], [37, 21], [34, 27.5], [32.6, 29.9], [34.3, 28], [35, 29.5], [35, 28], [39, 21.5], [43, 13], [45, 12.8], [52, 16.5], [59.5, 22.5], [56.5, 25.5], [51.5, 24.5], [50, 27], [48, 30], [50, 30], [54, 26.8], [57, 27], [61, 25.3], [66, 25], [66, 90], [48, 90], [48, 43], [41.5, 41.5], [35, 42], [29, 41]];
function geo(p) { return [(p[0] + 11) * 8.9, 760 - (p[1] - 12) * 11.2]; }

// ══ المشاهد ═════════════════════════════════════════════════
function mirror(t, o) { return shape("M480 760 L440 980 L456 980 L496 780 L536 980 L552 980 L512 760 Z", "#9a6a3e", true, 2.6) + E(496, 560, 138, 214, "#b98a54", 3.4) + clipD("M496 362 C570 362 618 450 618 560 C618 670 570 758 496 758 C422 758 374 670 374 560 C374 450 422 362 496 362 Z", R(370, 350, 260, 420, "#dfeaf0", 0) + headF(496, 580, 0.86, t, o) + line(400, 470, 450, 400, "#fff", 8, ' opacity=".7"')) + '<ellipse cx="496" cy="560" rx="122" ry="198" fill="none" stroke="' + INK + '" stroke-width="3"/>'; }
// 0: الست قدام المراية، والشنب بيظهر في الانعكاس
shot(0, camMove([320, 600, 1.0], [345, 590, 1.08]), function (u, d, t) {
  var a = cue(0, "شعر"), b = cue(0, "الشنب"), sh = u > b - 0.1;
  return floorR(t) + mirror(t, { mode: sh ? "shock" : "calm", st: ease((u - a) / 1.0) * 0.8, look: -0.5 }) + mama4(170, FL, 1.28, t, { worry: sh }) + qMark(330, 260, (u - cue(0, "هو")) / 0.3, t, 0.8);
});
// 1: شعراية فوق الشفة بتصبّح
shot(1, function (u, d) { var k = ease((u - cue(1, "وفجأة") + 0.2) / 0.7); return [lerp(320, 336, k), lerp(560, 610, k), lerp(1.0, 1.5, k)]; }, function (u, d, t) {
  var a = cue(1, "شعراية"), s = paper() + headF(320, 560, 1.75, t, { mode: u > a ? "shock" : "smile" });
  s += pbub(356, 662, (u - a) / 0.35, hairG(0, 0, 0.5, t, { wave: 1 }));
  return s + bubble("صباح الخير!", 330, 385, (u - cue(1, "صباح")) / 0.3, 27, 30);
});
// 2: الشعراية على كرسي بحر فوق الشفة
shot(2, camMove([320, 560, 1.05], [320, 560, 1.12]), function (u, d, t) {
  var s = paper() + '<path d="M-60 700 C80 640 220 640 320 680 C420 640 560 640 700 700 L700 1200 L-60 1200 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="3"/>';
  s += shape("M60 860 C180 780 270 780 320 812 C370 780 460 780 580 860 C460 884 180 884 60 860 Z", "#c9606a", true, 3) + shape("M60 860 C180 884 460 884 580 860 C500 980 140 980 60 860 Z", "#d97a80", true, 3);
  s += P_("M200 60 C190 200 150 330 180 400 C200 440 250 420 280 440 M440 60 C450 200 490 330 460 400 C440 440 390 420 360 440 M280 440 Q320 470 360 440", "#c4865f", 5);
  // شمسية وكرسي
  s += line(450, 700, 470, 470, "#9a6a3e", 9) + G(470, 470, 1, shape("M-120 10 C-100 -90 100 -90 120 10 Z", "#e07a5a", false, 3) + shape("M-60 10 C-50 -70 -10 -76 0 -66 L0 10 Z M60 10 C58 -50 90 -50 120 10 Z", "#fbf6ea", false, 2), Math.sin(t * 1.5) * 3);
  s += P_("M200 720 L290 640 M290 720 L210 640", "#9a6a3e", 9) + limb3([[180, 560], [225, 650], [330, 655]], "#5b9bd5", 14);
  s += G(262, 662, 0.95, hairG(0, 0, 1, t, { wave: u > cue(2, "وليه") }), -14);
  return s + qMark(130, 480, (u - cue(2, "منين")) / 0.3, t, 0.7) + tag("المكان ده بالذات؟", 320, 330, (u - cue(2, "المكان")) / 0.3, ORANGE, 30);
});
// 3: ساكن عندك: بطاقة سكن
shot(3, camMove([320, 600, 1.0], [320, 590, 1.08]), function (u, d, t) {
  var a = cue(3, "ده"), s = skinM(t, { h: function (j) { return { st: j === 1 ? "happy" : "sleep", len: 40, w: 5 }; } });
  s += op(1 - ease((u - a + 0.3) / 0.3), arrow(80, 210, 250, 400, INK, 7, ease(u / 0.6)) + tag("من برة؟", 130, 180, u / 0.3, INK, 28)) + op(1 - ease((u - a + 0.3) / 0.3), crossMark(180, 310, 1.1, (u - cue(3, "مجاش")) / 0.3));
  s += pbub(320, 280, (u - a) / 0.35, G(0, 0, 1, card(-200, -90, 400, 180) + R(-200, -90, 400, 40, OLIVE, 2.6, 12) + T("بطاقة سكن", 0, -61, 25, "#fff", 900) + clipD("M96 -40 h84 v112 h-84 Z", R(96, -40, 84, 112, "#dfeaf0", 0) + hairG(136, 80, 0.68, t, {})) + R(96, -40, 84, 112, "none", 2.2, 2) + T("العنوان: فوق الشفة", 84, -8, 22, INK, 800, "start") + T("من يوم الولادة", 84, 34, 24, ORANGE, 900, "start"), Math.sin(t * 2) * 2));
  return s;
});
// 4: الوبر
shot(4, camMove([320, 560, 1.0], [330, 600, 1.35]), function (u, d, t) {
  var a = cue(4, "بشعر"), s = paper() + headF(320, 560, 1.75, t, { mode: "smile", fuzz: ease((u - a + 0.2) / 0.7) });
  for (var i = 0; i < 3; i++) s += P_("M" + f(30 + ((t * 160 + i * 220) % 700) - 60) + " " + (300 + i * 170) + " q24 -16 48 0 t48 0", "#8fb0c4", 4, ' opacity=".7"');
  return s + tag("الوبر", 480, 860, (u - cue(4, "الوبر")) / 0.3, ORANGE, 34);
});
// 5: بصيلات نايمة
shot(5, camMove([320, 580, 1.0], [320, 650, 1.18]), function (u, d, t) {
  return skinM(t, { h: function () { return { len: 60 }; } }) + ring(320, 730, 82, t, ease((u - cue(5, "بصيلة")) / 0.5)) + tag("البصيلة", 320, 960, (u - cue(5, "بصيلة")) / 0.3, OLIVE, 30) + tag("ممنوع الإزعاج", 230, 300, (u - cue(5, "نايمة")) / 0.3, BLUE, 30);
});
// 6: التستوستيرون واصل في الدم
shot(6, camMove([250, 700, 1.1], [320, 760, 1.2]), function (u, d, t) {
  var x = lerp(-60, 215, ease(u / (d * 0.75))), s = skinM(t, { vess: 1, h: function () { return { len: 60 }; } });
  return s + horm(x, 800, 1.05, t, {}) + nb("التستوستيرون", 320, 985, (u - cue(6, "التستوستيرون")) / 0.3, 28);
});
// 7: كومة كبيرة للراجل وصغيرة للست
shot(7, camMove([320, 600, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var a = cue(7, "الرجالة") - 0.2, b = cue(7, "الست"), s = paper(), i, r, c;
  s += pbub(470, 440, (u + 0.1) / 0.3, headF(0, 0, 0.8, t, { man: 1, beard: 0.35, mode: "smile" })) + pbub(170, 440, (u - b + 0.5) / 0.3, headF(0, 0, 0.8, t, { mode: "smile" }));
  var n = 0; for (r = 0; r < 5; r++) for (c = 0; c < 5 - r; c++) { s += pbub(470 + (c - (4 - r) / 2) * 46, 900 - r * 42, (u - a + 0.2 - n * 0.035) / 0.25, hdot(0, Math.sin(t * 4 + n) * 2, 21)); n++; }
  s += pbub(170, 900, (u - cue(7, "بكمية")) / 0.3, hdot(0, Math.sin(t * 4) * 3, 21));
  s += line(60, 928, 280, 928, INK, 5) + line(350, 928, 590, 928, INK, 5);
  return s + tag("كمية صغيرة", 170, 780, (u - cue(7, "بكمية")) / 0.3, ORANGE, 27);
});
// 8: فرعين: المبيض والغدة الكظرية
shot(8, camMove([320, 580, 1.0], [320, 610, 1.1]), function (u, d, t) {
  var a = cue(8, "المبيض"), b = cue(8, "الغدة"), s = paper() + bodyW(320, 640, 1.12, t, { ov: ease((u - a) / 0.3), adr: ease((u - b) / 0.3) });
  var pO = [[365, 680], [330, 610], [326, 520]], pA = [[356, 535], [334, 560], [326, 520]];
  if (u > a) s += flow(pO, t, 3, HORM, 0.6, 6); if (u > b) s += flow(pA, t, 3, HORM, 0.6, 6);
  s += op(ease((u - a) / 0.3), line(275, 681, 175, 770, INK, 2.4)) + op(ease((u - b) / 0.3), line(357, 535, 475, 440, INK, 2.4));
  s += shopSign(165, 810, (u - a) / 0.3, u > cue(8, "فرعين") - 0.3 ? "فرع ١" : "المبيض", u > cue(8, "فرعين") - 0.3 ? "المبيض" : "", t) + shopSign(475, 400, (u - b) / 0.3, u > cue(8, "فرعين") - 0.3 ? "فرع ٢" : "الغدة", u > cue(8, "فرعين") - 0.3 ? "الغدة" : "الكظرية", t);
  return s;
});
// 9: الهرمون بيخبط على البصيلة
shot(9, camMove([300, 660, 1.2], [320, 690, 1.42]), function (u, d, t) {
  var a = cue(9, "اصحي") + 0.25, w = u > a, s = skinM(t, { h: function (j) { return j === 1 ? { st: w ? "wake" : "sleep", len: 60, jx: w ? Math.sin(t * 30) * 3 * (1 - clamp((u - a) / 0.8)) : 0, noz: 1 } : { len: 60, noz: 1 }; } });
  s += horm(222, 745, 0.86, t, { knock: 1 });
  for (var i = 0; i < 3; i++) if (Math.sin(t * 16) > 0) s += line(268, 690 - i * 14, 256 + i * 4, 676 - i * 16, ORANGE, 5);
  return s + bubble("اصحي!", 225, 620, (u - cue(9, "اصحي")) / 0.25, 34, -10) + bubble("عندنا شغل", 400, 540, (u - cue(9, "عندنا")) / 0.3, 28, -60);
});
// 10: الوبر بيتحول لشعر تخين
shot(10, camMove([320, 570, 1.12], [320, 500, 1.18]), function (u, d, t) {
  var k = ease((u - cue(10, "يتحول")) / 1.6), z = cue(10, "وفاكر"), s = skinM(t, { vess: 1, h: function (j) { return { st: "happy", len: lerp(60, 150, k), w: lerp(5, 22, k), col: mix("#b98d5c", BLACK, k), none: j === 1 && u > z }; } });
  if (u > z - 0.05) s += hairG(320, SF + 6, lerp(0.95, 1.25, pop((u - z) / 0.4)), t, { muscle: 1, st: 1 });
  return s + tag("وبر", 130, 300, (1 - ease((u - cue(10, "يتحول")) / 0.3)) * clamp(u / 0.3), OLIVE, 28) + tag("أتخن وأغمق", 320, 185, (u - cue(10, "أتخن")) / 0.3, ORANGE, 32);
});
// 11: الشفة والدقن حساسين
shot(11, function (u, d) { if (u >= cue(11, "بتسمع") - 0.25) return [320, 620, 1.0]; var k = ease((u - 0.1) / 1.4); return [320, lerp(560, 650, k), lerp(1.0, 1.3, k)]; }, function (u, d, t) {
  var b = cue(11, "بتسمع"), s;
  if (u < b - 0.25) { s = paper() + headF(320, 560, 1.75, t, { mode: "smile", hot: ease((u - cue(11, "الشفة") + 0.2) / 0.4) });
    return s + tag("الشفة", 470, 655, (u - cue(11, "الشفة")) / 0.3, ORANGE, 27) + tag("الدقن", 180, 800, (u - cue(11, "والدقن")) / 0.3, ORANGE, 27); }
  s = skinM(t, { h: function (j) { return { st: "listen", len: 60 }; } }) + horm(48, 822, 0.72, t, {});
  for (var i = 0; i < 3; i++) { var p = (t * 0.9 + i / 3) % 1; s += op(1 - p, P_("M" + f(70 + p * 60) + " " + f(770 - p * 30) + " q" + f(16 + p * 16) + " " + f(20 + p * 26) + " 0 " + f(40 + p * 52), ORANGE, 4)); }
  return s + bubble("بس بس!", 105, 610, (u - b) / 0.3, 28, -60);
});
// 12: التحليل مظبوط والشعر طالع برضو
shot(12, camMove([320, 600, 1.0], [320, 580, 1.08]), function (u, d, t) {
  var a = cue(12, "مظبوطة"), b = cue(12, "والشعر"), s = paper();
  s += pbub(500, 420, (u - b) / 0.35, hairG(0, 0, 1.25, t, { wave: 1 })) ;
  s += R(130, 400, 390, 480, INK, 0, 10) + R(120, 390, 390, 480, "#fffdf6", 3, 10) + R(245, 370, 140, 40, METAL, 2.6, 6) + T("تحليل هرمونات", 315, 460, 34, BLUE, 900);
  ["T", "DHT", "FSH"].forEach(function (n, i) { var y = 540 + i * 74; s += T(n, 200, y + 10, 28, INK, 800) + R(250, y - 12, 210, 24, "#e9e3d2", 2, 12) + R(310, y - 12, 90, 24, "#a9c46a", 1.4, 0) + circle(355 + Math.sin(t * 2 + i) * 14, y, 13, OLIVE, false, 2.4); });
  return s + G(410, 800, 0.9, check(0, 0, (u - a) / 0.3)) + nb("طبيعي", 230, 800, (u - a) / 0.3, 24) + tag("برضو طالع!", 320, 950, (u - cue(12, "يطلع")) / 0.3, ORANGE, 30);
});
// 13: الورث
shot(13, camMove([320, 640, 1.0], [320, 640, 1.08]), function (u, d, t) {
  var s = floorR(t), a = cue(13, "وصل") - 0.2, c = cue(13, "شقة"), k = ease((u - a) / 0.4), q = [HR4, HR4D, SWT, SWTD, TR, TRD];
  HR4 = "#b9b2a8"; HR4D = "#8f887e"; SWT = "#5f7f86"; SWTD = "#46636a"; TR = "#6a5a4a"; TRD = "#54473a";
  s += mama4(110, FL, 1.12, t, { smile: 1 }); HR4 = q[0]; HR4D = q[1]; SWT = q[2]; SWTD = q[3]; TR = q[4]; TRD = q[5];
  s += flip(535, mama4(535, FL, 1.2, t, { smile: u < a, worry: u >= a }));
  s += pbub(322, 860, k > 0 ? (u - a) / 0.35 : 0, hairG(0, 0, 1.1, t, { wave: 1 }));
  s += G(322, 860, 1, R(-84, 0, 168, 118, "#a5703f", 3, 6) + '<rect x="-84" y="0" width="168" height="118" fill="url(#hatch)"/>' + R(-84, 24, 168, 14, GOLD, 2, 0) + R(-16, 16, 32, 36, GOLD, 2.4, 4)) + G(238, 860, 1, shape("M0 0 C10 -50 158 -50 168 0 Z", "#a5703f", true, 3), -100 * k);
  s += T("ورث", 322, 950, 34, "#fbf0cf", 900) + tag("وراثة", 320, 300, (u - cue(13, "وراثة")) / 0.3, ORANGE, 36);
  s += pbub(322, 500, (u - c + 0.1) / 0.3, R(-64, -110, 128, 160, "#d9b98a", 3, 4) + [0, 1, 2, 3, 4, 5].map(function (i) { return R(-44 + (i % 2) * 52, -94 + Math.floor(i / 2) * 44, 34, 28, "#bcd6e6", 2, 2); }).join("") + crossMark(0, -30, 1.5, (u - c - 0.3) / 0.3));
  return s;
});
// 14: خريطة البحر المتوسط والشرق الأوسط
shot(14, camMove([320, 580, 1.0], [330, 570, 1.12]), function (u, d, t) {
  var s = '<rect x="-400" y="-400" width="1500" height="2000" fill="#b9d3df"/>', a = cue(14, "البحر"), b = cue(14, "والشرق"), i, sm = function (P) { return poly(P.map(geo)) + " Z"; };
  for (i = 0; i < 9; i++) s += P_("M" + f(60 + hsh(i) * 480 + Math.sin(t + i) * 8) + " " + f(790 + hsh(i + 3) * 160) + " q12 -8 24 0 t24 0", "#8fb4c6", 3);
  s += '<g transform="translate(0 0)">' + shape(sm(LND), "#e6d5a8", true, 2.6) + shape(sm(LND2), "#e6d5a8", true, 2.6);
  [[14, 37.5, 14, 9], [9, 40, 8, 14], [9, 42.2, 5, 9], [25, 35.2, 15, 4], [33.2, 35, 10, 5]].forEach(function (q) { var p = geo(q); s += E(p[0], p[1], q[2], q[3], "#e6d5a8", 2); });
  s += E(geo([51, 41.5])[0], geo([51, 41.5])[1], 18, 46, "#b9d3df", 2.4) + line(geo([48, 43.6])[0], geo([48, 43.6])[1], geo([48, 80])[0], geo([48, 80])[1], "#e2d1a4", 6) + '</g>';
  var pm = geo([18, 36]), pe = geo([42, 30]);
  s += op(ease((u - a) / 0.4) * (0.5 + 0.2 * Math.sin(t * 4)), '<ellipse cx="' + pm[0] + '" cy="' + pm[1] + '" rx="215" ry="105" fill="' + ORANGE + '" opacity=".5"/>') + op(ease((u - b) / 0.4) * (0.5 + 0.2 * Math.sin(t * 4 + 1)), '<ellipse cx="' + pe[0] + '" cy="' + pe[1] + '" rx="130" ry="120" fill="' + ORANGE + '" opacity=".5"/>');
  [[-4, 40], [9, 45.5], [22, 40], [1, 33.5], [21, 29.5]].forEach(function (q, j) { var p = geo(q); s += pbub(p[0], p[1] + 20, (u - a - j * 0.12) / 0.3, hairG(0, 0, 0.36, t + j, { wave: j % 2 })); });
  [[30, 28], [33, 39.5], [44, 33], [46, 24], [54, 32]].forEach(function (q, j) { var p = geo(q); s += pbub(p[0], p[1] + 20, (u - b - j * 0.12) / 0.3, hairG(0, 0, 0.42, t + j + 2, { wave: j % 2 })); });
  return s + tag("نصيب الورث أكبر شوية", 320, 850, (u - cue(14, "نصيبهم")) / 0.3, ORANGE, 30);
});
// 15: تكيس المبايض
shot(15, function (u, d) { return [320, 600, 1.0 + 0.06 * ease(u / d)]; }, function (u, d, t) {
  var b = cue(15, "فأشهر") - 0.1, s;
  if (u < b) return paper() + headF(320, 560, 1.75, t, { mode: "shock", st: ease(u / 1.2) }) + tag("كتير وخشن", 320, 900, (u - cue(15, "كتير")) / 0.3, ORANGE, 34);
  s = paper() + ovary(330, 560, 1.5, t, ease((u - b) / 1.2));
  for (var i = 0; i < 7; i++) { var p = (t * 0.35 + i / 7) % 1; s += op(1 - p, hdot(330 + (hsh(i) - 0.5) * 340, 390 - p * 200, 18)); }
  return s + tag("تكيس المبايض", 320, 860, (u - cue(15, "تكيس")) / 0.3, ORANGE, 38);
});
// 16: ٧ من ١٠
shot(16, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var a = cue(16, "سبعين") - 0.5, s = paper();
  for (var i = 0; i < 10; i++) { var on = u > a + i * 0.09 && i < 7; s += G(88 + (i % 5) * 116, 600 + Math.floor(i / 5) * 210, 1.15 + (on ? 0.05 * Math.sin(t * 5 + i) : 0), womanIc(on ? ORANGE : PUTTY)); }
  return s + numBox(" 70% ", 320, 350, (u - a - 0.2) / 0.3, 56) + tag("سببها تكيس المبايض", 320, 920, (u - cue(16, "المية")) / 0.3, ORANGE, 30);
});
// 17: علامات تستدعي الدكتور
shot(17, camMove([320, 600, 1.0], [320, 600, 1.04]), function (u, d, t) {
  var b = cue(17, "روحي") - 0.15, s = paper(), i;
  if (u < b) {
    var c1 = card(-265, -95, 530, 190), g1 = c1 + T("دورة ملخبطة", 235, 12, 36, ORANGE, 900, "start") + R(-235, -65, 150, 130, "#fff", 2.6, 8) + R(-235, -65, 150, 32, BLUE, 2.4, 8);
    for (i = 0; i < 12; i++) g1 += circle(-214 + (i % 4) * 36, -14 + Math.floor(i / 4) * 27, 9, [1, 2, 6, 11].indexOf(i) >= 0 ? "#d4685c" : "#eee6d2", false, 1.6);
    s += pbub(320, 330, (u - cue(17, "دورة")) / 0.3, g1);
    var g2 = card(-265, -95, 530, 190) + T("شعر زاد فجأة", 235, 12, 36, ORANGE, 900, "start") + R(-240, 40, 170, 30, SKINB, 2.4, 4), v = ease((u - cue(17, "زاد")) / 0.6);
    for (i = 0; i < 11; i++) g2 += line(-230 + i * 15, 40, -226 + i * 15 + Math.sin(t * 3 + i) * 3, 40 - (i % 4 === 0 ? 40 + 50 * v : 90 * v * (0.7 + 0.3 * hsh(i))), BLACK, 5);
    s += pbub(320, 560, (u - cue(17, "الشعر")) / 0.3, g2);
    var g3 = card(-265, -95, 530, 190) + T("الصوت تخن", 235, 12, 36, ORANGE, 900, "start") + G(-190, 12, 0.42, headF(0, 0, 1, t, { mode: "shock", nobust: 1 })) + waveRay(-140, 20, -40, 20, t, BLUE, 20, 44, 1, 6);
    return s + pbub(320, 790, (u - cue(17, "الصوت")) / 0.3, g3);
  }
  s = floorR(t) + R(350, 430, 230, 550, "#8fb3a8", 3.4, 4) + '<rect x="350" y="430" width="230" height="550" fill="url(#hatch)"/>' + R(385, 520, 160, 190, "#e9f1f4", 2.6, 4) + circle(376, 760, 10, GOLD, false, 2.4) + R(410, 575, 110, 30, "#d4483c", 0, 3) + R(450, 535, 30, 110, "#d4483c", 0, 3) + nb("الدكتور", 465, 380, (u - b) / 0.25, 28);
  s += mama4(lerp(90, 215, ease((u - b) / 1.2)), FL, 1.2, t, { smile: 1 });
  return s + pbub(235, 235, (u - cue(17, "مش")) / 0.3, threadT(0, 0, 0.9, t) + crossMark(0, 0, 1.3, (u - cue(17, "للفتلة")) / 0.25));
});
// 18: الفتلة بتشد الشعراية والبصيلة بتجهز اللي بعدها
shot(18, camMove([320, 520, 1.05], [320, 620, 1.2]), function (u, d, t) {
  var a = cue(18, "بتشد"), k = ease((u - a) / 0.5), b = cue(18, "بتجهز"), n = ease((u - b) / 1.2);
  var s = skinM(t, { h: function (j) { return { st: j === 1 ? "up" : "sleep", len: 60, none: j === 1 }; } });
  if (n > 0) s += clipD("M200 200 H440 V" + (BY - 60) + " H200 Z", G(320, lerp(BY + 60, SF + 50, n), 0.62, hairG(0, 0, 1, t, { bag: 1, w: 26 })));
  s += op(1 - ease((u - a - 0.9) / 0.4), G(320, SF + 30 - 230 * k, 0.8, hairG(0, 0, 1, t, { sad: 1 }), 14 * k)) + op(1 - ease((u - a - 1.0) / 0.4), threadT(328, 370 - 210 * k, 1.4, t));
  return s + tag("البصيلة لسه قاعدة", 320, 965, (u - cue(18, "والبصيلة")) / 0.3, OLIVE, 28) + bubble("اللي بعدها يجهز!", 330, 290, (u - b) / 0.3, 29, 0);
});
// 19: الليزر
shot(19, camMove([320, 540, 1.0], [320, 580, 1.08]), function (u, d, t) {
  var a = cue(19, "البصيلة"), b = cue(19, "كذا") - 0.1, c = cue(19, "ولو") - 0.1, zap = u > a - 0.2 && u < c ? 0.6 + 0.4 * Math.sin(t * 14) : 0;
  var s = skinM(t, { vess: u > c, h: function (j) { return j === 1 ? { st: u > a ? "tired" : "up", len: 18, w: 14, col: BLACK } : { len: 30, st: "sleep" }; } });
  s += op(zap, beam(320, SF - 40, BY - 50, 1, t, 30) + glow(320, BY - 10, 74, 0.6)) + handpiece(320, SF - 26, 0.95, 0, zap, t);
  s += pbub(488, 260, (u - b) / 0.3, card(-92, -80, 184, 160) + T("الجلسة", 0, -36, 28, INK, 800) + T(ar(1 + Math.min(5, Math.max(0, Math.floor((u - b) * 3.2)))), 0, 48, 74, ORANGE, 900));
  if (u > c) s += horm(200, 760, 0.95, t, { knock: 1 });
  return s + tag("عالجي الهرمون كمان", 320, 960, (u - cue(19, "يتعالج")) / 0.3, ORANGE, 30);
});
// 20: نفس عدد البصيلات
shot(20, camMove([320, 580, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var a = cue(20, "البصيلات") - 0.2, b = cue(20, "الراجل") - 1.0, s = paper() + line(320, 200, 320, 900, INK, 3, ' stroke-dasharray="10 9"');
  s += headF(166, 560, 0.94, t, { mode: "smile", dots: ease((u - a) / 1.0) }) + headF(476, 560, 0.94, t, { man: 1, mode: "smile", dots: ease((u - b) / 0.8) });
  return s + pbub(320, 300, (u - cue(20, "قريب")) / 0.3, circle(0, 0, 54, "#f8f2e4", false, 3) + T("≈", 0, 24, 72, ORANGE, 900)) + tag("بصيلات", 166, 900, (u - a) / 0.3, OLIVE, 28) + tag("بصيلات", 476, 900, (u - b) / 0.3, OLIVE, 28);
});
// 21: نقطة هرمون وحنفية هرمون
shot(21, camMove([320, 580, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var a = cue(21, "دقن") - 0.2, k = ease((u - a) / 1.2), s = paper() + line(320, 180, 320, 940, INK, 3, ' stroke-dasharray="10 9"');
  s += headF(166, 650, 0.94, t, { mode: "smile" }) + headF(476, 650, 0.94, t, { man: 1, mode: "smile", beard: k });
  var p = (t * 0.7) % 1; s += G(166, 300, 1, shape("M-16 -90 C-34 -60 -30 -30 -14 -24 L14 -24 C30 -30 34 -60 16 -90 Z", "#c9606a", true, 2.6) + shape("M-12 -24 L12 -24 L5 50 L-5 50 Z", "#e4eef0", false, 2.4)) + op(1 - p, hdot(166, 360 + p * 100, 12));
  s += G(476, 270, 1, R(-110, -34, 110, 34, METAL, 3, 6) + shape("M-20 -34 L20 -34 Q30 -34 30 -20 L30 40 L-6 40 L-6 0 L-20 0 Z", METAL, true, 3) + R(-66, -66, 12, 32, METALD, 2, 2) + E(-60, -70, 34, 10, ORANGE, 2.4));
  if (u > a - 0.2) for (var i = 0; i < 16; i++) { var q = (t * 1.3 + i / 16) % 1; s += hdot(488 + (hsh(i) - 0.5) * 34, 318 + q * 160, 13); }
  return s + tag("شوية هرمون مش أكتر", 320, 950, (u - cue(21, "شوية")) / 0.3, ORANGE, 30);
});
// 22: الست بتغمز، والبصيلة صحيت بدري
shot(22, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var a = cue(22, "متتخضيش"), b = cue(22, "دي") - 0.1, s = floorR(t);
  if (u < b) return s + mirror(t, { mode: u > a ? "wink" : "smile", look: -0.4 }) + pbub(512, 624, (u - 0.3) / 0.3, hairG(0, 0, 0.29, t, { wave: 1, crown: 1 })) + mama4(170, FL, 1.28, t, { smile: 1 });
  s = paper() + '<circle cx="320" cy="560" r="250" fill="' + DERM + '" stroke="' + INK + '" stroke-width="3"/>' + bulb(320, 600, 2.5, t, "tired") + hairG(320, 480, 1.0, t, { crown: 1, wave: 1 });
  s += G(520, 760, 1 + 0.05 * Math.sin(t * 30), circle(-34, -52, 20, "#d4685c", false, 3) + circle(34, -52, 20, "#d4685c", false, 3) + line(-30, 48, -44, 66, INK, 7) + line(30, 48, 44, 66, INK, 7) + circle(0, 0, 58, "#d4685c", false, 3.4) + circle(0, 0, 44, "#fff", false, 2.4) + line(0, 0, 0, -30, INK, 5) + line(0, 0, 20, 12, INK, 5), Math.sin(t * 30) * 7);
  return s + tag("صحيت بدري!", 300, 910, (u - cue(22, "صحيت")) / 0.3, ORANGE, 38);
});
