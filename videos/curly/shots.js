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
function tag(text, x, y, k, col, sz, fill) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.66 + 52; return G(x, y, k, card(-w / 2, -sz * 0.9, w, sz * 1.8, fill) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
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
function P_(d, col, w, ex) { return '<path d="' + d + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2.4) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function cue(i, word) { var l = LN[i], w = l.text.split(" "), tot = w.join("").length, a = 0; for (var k = 0; k < w.length; k++) { if (w[k].indexOf(word) === 0) return (l.end - l.start) * a / tot; a += w[k].length; } throw new Error("cue " + i + " " + word); }
function floorR(t) { return paper() + R(-600, FL, 1840, 600, "#dcc9a6", 0, 0) + '<rect x="-600" y="' + FL + '" width="1840" height="600" fill="url(#hatch)" opacity=".25"/>' + line(-600, FL, 1240, FL, INK, 2.6); }
function mix(a, b, k) { var p = function (c) { return [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }); }, A = p(a), B = p(b); return "#" + A.map(function (v, i) { return ("0" + Math.round(lerp(v, B[i], clamp(k))).toString(16)).slice(-2); }).join(""); }
// ── رسومات الشعر الكيرلي: راس من ورا، خصلة، قطاع، قشور، إيد، جهاز الرطوبة ──
var CORAL = "#cf5f47", CORALD = "#a8452f", WETH = "#4d3a38", WETL = "#a08f98", DRYH = "#7d523a", DRYL = "#b98660", DRYD = "#4a2e20", WATER = "#5f9cc4", WATERL = "#a9d0e6", GEL = "#e0ac3c", BRSK = "#c98d68", BRSD = "#a66d4b";
// خصلة ملولوة رفيعة (خط متموّج بإطار ولمعة)
function curlLock(x0, y0, x1, y1, amp, wl, w, col, hi, t, ph) {
  var len = Math.hypot(x1 - x0, y1 - y0), n = Math.max(6, Math.round(len / (wl / 5))), P = [], H = "";
  for (var i = 0; i <= n; i++) { var q = i / n, a = q * len / wl * 6.283 + ph, sw = Math.sin(t * 1.3 + ph) * 5 * q * q; P.push([lerp(x0, x1, q * q * 0.6 + q * 0.4) + Math.sin(a) * amp * Math.min(1, q * 4) + sw, lerp(y0, y1, q)]); }
  var d = smooth(P);
  if (amp > 1) for (i = 1; i < n; i++) { if (Math.cos((i / n) * len / wl * 6.283 + ph) > 0.55) H += "M" + f(P[i][0] - w * 0.22) + " " + f(P[i][1] - w * 0.3) + " l" + f(w * 0.44) + " " + f(w * 0.45) + " "; } else H = d;
  return P_(d, INK, w + 4) + P_(d, col, w) + (H ? P_(H, hi, amp > 1 ? w * 0.26 : 1.6, ' opacity=".8"') : "");
}
// سحابة شعر هايش: بتترسم مرة واحدة وتتكبر
var CLOUD = (function () {
  var B = "", n = 46; for (var i = 0; i <= n; i++) { var a = i / n * 6.283, r = 178 + 16 * Math.sin(i * 2.7) + 10 * hsh(i % n); B += (i ? "L" : "M") + f(Math.cos(a) * r) + " " + f(Math.sin(a) * r * 0.98) + " "; }
  function st(n0, n1, rmin, rmax, len) { var d = ""; for (var i = n0; i < n1; i++) { var a = hsh(i) * 6.283, r = lerp(rmin, rmax, Math.sqrt(hsh(i + 999))), x = Math.cos(a) * r, y = Math.sin(a) * r, b = a + 1.57 + (hsh(i + 55) - 0.5) * 2.2, l = len * (0.6 + hsh(i + 77) * 0.8), c = (hsh(i + 31) - 0.5) * l * 1.2, ux = Math.cos(b), uy = Math.sin(b); d += "M" + f(x) + " " + f(y) + " q" + f(ux * l * 0.3 - uy * c) + " " + f(uy * l * 0.3 + ux * c) + " " + f(ux * l * 0.6) + " " + f(uy * l * 0.6) + " t" + f(ux * l * 0.4 + uy * c * 0.3) + " " + f(uy * l * 0.4 - ux * c * 0.3) + " "; } return d; }
  function out(n0, n1) { var d = ""; for (var i = n0; i < n1; i++) { var a = i / (n1 - n0) * 6.283 + hsh(i), r = 165, l = 30 + 38 * hsh(i + 5), ux = Math.cos(a), uy = Math.sin(a), c = (hsh(i + 8) - 0.5) * 60; d += "M" + f(ux * r) + " " + f(uy * r) + " q" + f(ux * l * 0.6 - uy * c) + " " + f(uy * l * 0.6 + ux * c) + " " + f(ux * l) + " " + f(uy * l) + " "; } return d; }
  return P_(out(0, 120), INK, 1.8) + '<path d="' + B + 'Z" fill="' + DRYH + '" stroke="none"/>' + P_(st(0, 150, 10, 170, 62), DRYD, 3.2) + P_(st(200, 380, 10, 178, 56), DRYL, 2.6) + P_(st(400, 500, 10, 180, 50), INK, 1.5) + P_(out(500, 590), DRYL, 1.6);
})();
function cloud(x, y, s, t) { return G(x, y, s * (1 + 0.012 * Math.sin(t * 2.2)), CLOUD, Math.sin(t * 0.9) * 1.6); }
// الراس من ورا. o.wet شعر مبلول، o.frizz من 0 لـ1، o.dry كيرلي محدد ناشف، o.straight شعر ناعم
function backHead(x, y, s, t, o) {
  o = o || {}; var fz = clamp(o.frizz || 0), g = "", col = o.dry ? DRYH : o.straight ? "#4b3328" : mix(WETH, DRYH, fz), hi = o.dry ? DRYL : o.straight ? "#94694c" : mix(WETL, DRYL, fz);
  g += shape("M-34 -70 L-36 -8 C-70 14 -150 26 -186 62 C-214 92 -218 200 -222 900 L222 900 C218 200 214 92 186 62 C150 26 70 14 36 -8 L34 -70 Z", BRSK, false, 3);
  g += shape("M-48 -4 C-80 18 -150 28 -186 62 C-214 92 -218 200 -222 900 L222 900 C218 200 214 92 186 62 C150 26 80 18 48 -4 C24 16 -24 16 -48 -4 Z", CORAL, true, 3) + P_("M-48 4 C-24 26 24 26 48 4", CORALD, 3) + P_("M-150 170 C-140 250 -146 330 -150 440 M150 170 C140 250 146 330 150 440", CORALD, 3) + P_("M-90 110 C-60 130 -44 170 -40 210 M90 110 C60 130 44 170 40 210", CORALD, 2.4);
  if (fz > 0.02) g += op(fz * 3, cloud(0, -190, lerp(0.62, o.big || 1.1, ease(fz)), t));
  if (fz < 0.98) {
    var h = shape("M-98 -190 C-104 -330 104 -330 98 -190 C100 -110 60 -70 0 -66 C-60 -70 -100 -110 -98 -190 Z", col, false, 3), st = o.straight, ly = st ? 3 : 4, nn = st ? 13 : 10;
    for (var L0 = 0; L0 < ly; L0++) for (var i = 0; i < nn; i++) {
      var a = ((i + (L0 % 2) * 0.5) / (nn - 0.5) - 0.5) * 2, j = L0 * 20 + i, w0 = 96 * Math.sqrt(1 - Math.pow(0.78 - L0 * 0.26, 2)), sx = a * w0, sy = -190 - 112 * (0.8 - L0 * 0.25) * (1 - a * a * 0.5), spread = st ? 1.02 : 1.42 + fz * 0.5, ex = a * 100 * spread, ey = (st ? 84 : 36) - a * a * (st ? 18 : 62) + hsh(j) * (st ? 6 : 34) + (o.down || 0) * 34 - fz * 60;
      h += curlLock(sx, sy, ex, ey, st ? 0.4 : 9 + fz * 8, 44 + hsh(j + 3) * 12, st ? 15 : 14, col, hi, t, hsh(j + 9) * 6.28);
    }
    g += op(1 - Math.max(0, fz - 0.45) * 2, h);
  }
  if (o.wet && fz < 0.5) for (var q = 0; q < 9; q++) { var p = (t * 0.45 + hsh(q + 3)) % 1, dx = (hsh(q + 40) - 0.5) * 230; g += op(1 - p, dropS(dx, lerp(20, 270, p * p), 0.34, WATER)); }
  return G(x, y, s, g);
}
// خصلة كبيرة ملفوفة شريط. o.wet/o.gel غلاف، o.frizz انفكاك
function bigLock(x, y0, len, w, t, o) {
  o = o || {}; var n = o.n || 6, p = len / n, h = p * 0.74, sl = p * 0.42, back = "", front = "", lines = "", hl = "", fz = clamp(o.frizz || 0), col = mix(DRYH, "#4a3230", o.wet || 0), hiC = mix(DRYL, "#9fb9c9", o.wet || 0), g = "";
  function X(yy) { return x + Math.sin(t * 1.2 + yy * 0.004) * 7 * (yy - y0) / len; }
  for (var i = 0; i < n; i++) {
    var y = y0 + i * p, W = w * (i === n - 1 ? 0.8 : 1), X0 = X(y), l = X0 - W, r = X0 + W, by = y + p, c = 16;
    if (i < n - 1) back += "M" + f(r) + " " + f(y + sl) + " L" + f(r) + " " + f(y + sl + h) + " L" + f(l) + " " + f(by + h * (i === n - 2 ? 0.25 : 0.9)) + " L" + f(l) + " " + f(by) + " Z ";
    if (i === n - 1) front += "M" + f(l) + " " + f(y) + " C" + f(X0 - W * 0.4) + " " + f(y + c) + " " + f(X0 + W * 0.4) + " " + f(y + sl + c) + " " + f(r) + " " + f(y + sl) + " C" + f(r) + " " + f(y + h) + " " + f(X0 + W * 0.2) + " " + f(y + p) + " " + f(X0 + W * 0.7) + " " + f(y + p * 1.25) + " C" + f(X0 - W * 0.3) + " " + f(y + p * 1.2) + " " + f(l) + " " + f(y + h) + " " + f(l) + " " + f(y) + " Z ";
    else front += "M" + f(l) + " " + f(y) + " C" + f(X0 - W * 0.4) + " " + f(y + c) + " " + f(X0 + W * 0.4) + " " + f(y + sl + c) + " " + f(r) + " " + f(y + sl) + " Q" + f(r + 9) + " " + f(y + sl + h / 2) + " " + f(r) + " " + f(y + sl + h) + " C" + f(X0 + W * 0.4) + " " + f(y + sl + h + c) + " " + f(X0 - W * 0.4) + " " + f(y + h + c) + " " + f(l) + " " + f(y + h) + " Q" + f(l - 9) + " " + f(y + h / 2) + " " + f(l) + " " + f(y) + " Z ";
    if (i < n - 1) for (var k = 1; k < 7; k++) { var yy = y + h * k / 7, d = "M" + f(l + 3) + " " + f(yy) + " C" + f(X0 - W * 0.4) + " " + f(yy + c) + " " + f(X0 + W * 0.4) + " " + f(yy + sl + c) + " " + f(r - 3) + " " + f(yy + sl) + " "; if (k === 3 || k === 4) hl += "M" + f(X0 - W * 0.45) + " " + f(yy + c * 0.75 + sl * 0.12) + " Q" + f(X0) + " " + f(yy + sl * 0.5 + c * 0.9) + " " + f(X0 + W * 0.4) + " " + f(yy + sl * 0.82 + c * 0.62) + " "; else lines += d; }
  }
  if (fz < 0.95) {
    var all = back + front, b = "";
    if (o.wet || o.gel) { var cc = o.gel ? GEL : WATER, ka = o.gel || o.wet; b += op(ka, '<path d="' + all + '" fill="none" stroke="' + INK + '" stroke-width="30" stroke-linejoin="round"/><path d="' + all + '" fill="' + cc + '" stroke="' + (o.gel ? "#f0cd7a" : WATERL) + '" stroke-width="25" stroke-linejoin="round"/>'); }
    b += shape(back, mix(col, "#1d1512", 0.55), false, 2.6) + shape(front, col, false, 2.8) + P_(lines, mix(col, "#1d1512", 0.5), 1.5) + P_(hl, hiC, 3.4);
    if (o.wet) b += op(o.wet * 0.38, '<path d="' + front + '" fill="' + WATER + '"/>');
    g += op(1 - Math.max(0, fz - 0.3) * 1.5, b);
  }
  if (fz > 0.02) {
    var D = ["", "", ""]; for (var j = 0; j < 72; j++) { var P = [], ph = hsh(j) * 6.28, fr = 9 + hsh(j + 20) * 12, a0 = (hsh(j + 50) - 0.5) * 2; for (i = 0; i <= 14; i++) { var q = i / 14, sp = w * (0.55 + fz * (0.35 + 1.15 * q)); P.push([x + a0 * sp + Math.sin(q * fr + ph + t * (0.5 + hsh(j) * 0.6)) * (8 + 26 * fz) * Math.min(1, q * 5 + 0.2), y0 + q * len * (0.86 + hsh(j + 70) * 0.18)]); } D[j % 3] += smooth(P) + " "; }
    g += op(fz * 5, P_(D[0], INK, 2.2) + P_(D[1], DRYH, 3.4) + P_(D[2], DRYL, 2.6));
  }
  return g;
}
// قطاع الشعرات: k من 0 (بعيد) لـ1 (حزمة)، wet سمك المية، gel
var XS = [[0, 0], [-190, -170], [30, -215], [205, -120], [-215, 60], [195, 110], [-20, 215]];
function strands7(x, y, s, t, o) {
  var k = o.k || 0, P = XS.map(function (p, i) { var a = i ? (i - 1) / 6 * 6.283 + 0.3 : 0, r = i ? 96 : 0, wob = 5 * (1 - k * 0.6); return [lerp(p[0], Math.cos([0, 3.7, 4.75, 5.8, 2.65, 0.5, 1.57][i]) * r, k) + Math.sin(t * 1.7 + i * 2) * wob, lerp(p[1], Math.sin([0, 3.7, 4.75, 5.8, 2.65, 0.5, 1.57][i]) * r, k) + Math.cos(t * 1.5 + i * 3) * wob]; }), g = "";
  function goo(pad, col, th) { var d = ""; for (var i = 0; i < 7; i++) { d += '<circle cx="' + f(P[i][0]) + '" cy="' + f(P[i][1]) + '" r="' + f(42 + pad) + '" fill="' + col + '"/>'; for (var j = 0; j < i; j++) { var D = Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]), w = th * clamp((190 - D) / 70); if (w > 4) d += '<path d="M' + f(P[i][0]) + ' ' + f(P[i][1]) + ' L' + f(P[j][0]) + ' ' + f(P[j][1]) + '" stroke="' + col + '" stroke-width="' + f(w + (col === INK ? 7 : 0)) + '"/>'; } } return d; }
  if (o.wet > 0.02) g += goo(26 * o.wet + 3.5, INK, 84 * o.wet) + goo(26 * o.wet, WATER, 84 * o.wet);
  if (o.gel > 0.02) g += goo(30 * o.gel + 3.5, INK, 100) + goo(30 * o.gel, GEL, 100);
  P.forEach(function (p, i) { g += circle(p[0], p[1], 42, DRYH, true, 3) + circle(p[0], p[1], 9, DRYD, false, 1.6) + P_("M" + f(p[0] - 26) + " " + f(p[1] - 14) + " Q" + f(p[0] - 16) + " " + f(p[1] - 30) + " " + f(p[0] + 2) + " " + f(p[1] - 31), DRYL, 4); });
  return G(x, y, s, g);
}
// بخار
function steam(x, y, t, k, n, w) { var s = ""; for (var i = 0; i < (n || 5); i++) { var p = (t * 0.5 + hsh(i + 2)) % 1, xx = x + (i / Math.max(1, (n || 5) - 1) - 0.5) * (w || 200), yy = y - p * 170; s += op(k * Math.sin(p * 3.14), P_("M" + f(xx) + " " + f(yy) + " q18 -18 0 -38 t0 -38", "#8fb6cc", 5)); } return s; }
function gauge(x, y, v, txt) { var H = 300; return R(x - 24, y, 48, H, "#f8f2e4", 3, 24) + clipD("M" + (x - 20) + " " + (y + 4) + " h40 v" + (H - 8) + " h-40 Z", R(x - 20, y + 4 + (H - 8) * (1 - v), 40, (H - 8) * v + 2, WATER, 0)) + [0.25, 0.5, 0.75].map(function (q) { return line(x + 24, y + H * q, x + 38, y + H * q, INK, 2.4); }).join("") + T(txt || "مية", x, y + H + 44, 32, BLUE, 900); }
function clockS(x, y, r, a, k) { return pbub(x, y, k == null ? 1 : k, circle(5, 6, r, INK, false, 0) + circle(0, 0, r, "#f8f2e4", false, 3.4) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { var b = i * 0.5236; return line(Math.cos(b) * r * 0.8, Math.sin(b) * r * 0.8, Math.cos(b) * r * 0.9, Math.sin(b) * r * 0.9, INK, 2.6); }).join("") + line(0, 0, Math.sin(a) * r * 0.7, -Math.cos(a) * r * 0.7, ORANGE, 4.5) + line(0, 0, Math.sin(a / 12 + 1) * r * 0.45, -Math.cos(a / 12 + 1) * r * 0.45, INK, 5.5) + circle(0, 0, 5, INK, false, 0)); }
function xMark(x, y, s, k) { k = pop(k); return k <= 0 ? "" : G(x, y, s * k, P_("M-60 -60 L60 60 M60 -60 L-60 60", INK, 27) + P_("M-60 -60 L60 60 M60 -60 L-60 60", ORANGE, 19)); }
// إيد جاية من اليمين. pose: point / flat
function handR(x, y, s, rot, pose) {
  var g = shape("M70 -36 C140 -42 300 -56 620 -62 L620 74 C300 62 140 46 70 40 Z", BRSK, true, 3), pt = pose === "point";
  if (pt) g += tube([[60, 34], [22, 38], [30, 50]], 24, BRSD) + shape("M20 -34 C50 -52 110 -46 120 0 C116 46 60 58 26 44 C6 30 4 -20 20 -34 Z", BRSK, false, 3) + tube([[56, -26], [0, -30], [-74, -26]], 23, BRSK) + tube([[52, 0], [14, -4], [16, 8], [40, 10]], 21, BRSK) + tube([[52, 20], [18, 17], [20, 29], [42, 30]], 20, BRSK) + P_("M-72 -31 L-60 -31", "#f3d9c4", 7) + tube([[84, -28], [52, -44], [26, -46]], 20, BRSK);
  else g += shape("M20 -40 C50 -58 110 -48 120 0 C116 48 60 62 22 46 C4 30 4 -24 20 -40 Z", BRSK, false, 3) + [[-32, -66], [-11, -84], [11, -82], [32, -62]].map(function (q) { return tube([[46, q[0]], [0, q[0] * 1.1], [q[1], q[0] * 1.15 + 6]], 21, BRSK) + P_("M" + q[1] + " " + f(q[0] * 1.15 + 2) + " l9 -2", "#f3d9c4", 7); }).join("") + tube([[88, -34], [50, -62], [10, -68]], 22, BRSK);
  return G(x, y, s, g, rot);
}
// شعرة متكبرة بقشورها. o.lift رفع القشور، o.swell انتفاخ
function shaft(x, y, s, t, o) {
  o = o || {}; var lf = clamp(o.lift || 0), W = 150 * (1 + 0.28 * (o.swell || 0)), g = "", pit = 84, col = o.col || "#b57a55";
  g += R(-W, -720, W * 2, 1440, DRYD, 3, 0);
  for (var r = 8; r >= -8; r--) for (var q = 0; q < 7; q++) { var c = [-3, 3, -2, 2, -1, 1, 0][q] + (r & 1 ? 0.5 : 0); if (c > 3) c = -3.5; var a = c * 0.42, cx = W * Math.sin(a), hw = W * 0.27 * Math.cos(a) + 13, j = (r + 9) * 9 + q, hh = 122 + hsh(j) * 14, up = lf * (0.55 + 0.9 * hsh(j + 5)), rot = -Math.sin(a) * 34 * up + (hsh(j + 2) - 0.5) * 22 * up + Math.sin(t * 3 + j) * 2.4 * lf;
    var y0 = r * pit - 40, hx = hsh(j + 7) * 10, d = "M" + f(-hw) + " 0 L" + f(hw) + " 0 L" + f(hw * 1.03) + " " + f(hh - 16 - hx) + " Q" + f(hw * 0.4) + " " + f(hh + 10) + " 0 " + f(hh) + " Q" + f(-hw * 0.5) + " " + f(hh + 12) + " " + f(-hw * 1.03) + " " + f(hh - 18) + " Z";
    g += G(cx, y0, 1, (up > 0.05 ? '<path d="' + d + '" transform="translate(' + f(-9 * up) + ' ' + f(14 * up) + ')" fill="#2a1a12" opacity=".6"/>' : "") + shape(d, mix(mix(col, "#e0b48e", hsh(j + 11) * 0.45), "#6b452f", Math.abs(c) * 0.12 + lf * 0.12), true, 2.4) + P_("M" + f(-hw * 0.4) + " " + f(hh * 0.62) + " l0 " + f(hh * 0.25) + " M" + f(hw * 0.25) + " " + f(hh * 0.55) + " l0 " + f(hh * 0.3), "#6b452f", 1.6), rot); }
  return G(x, y, s, g, o.rot || 0);
}
// البنت الكيرلي من قدام
function girlF(x, y, s, t, o) {
  o = o || {}; var fz = o.frizz || 0, col = o.wet ? WETH : DRYH, hi = o.wet ? WETL : DRYL, g = "", bl = (t % 3.4) < 0.13 ? 0.1 : 1, i, a;
  if (fz > 0.02) g += op(fz * 2, cloud(0, -20, 0.7 + 0.35 * fz, t));
  else { g += E(0, -40, 122, 116, col, 3); for (i = 0; i < 14; i++) { a = (i / 13 - 0.5) * 2; g += curlLock(a * 104, -60 - 40 * (1 - a * a), a * 168, 140 + 26 * hsh(i) - Math.abs(a) * 26, 10, 46, 16, col, hi, t, hsh(i + 4) * 6); } }
  g += shape("M-30 60 L-30 140 C-90 152 -168 166 -186 236 L-196 420 L196 420 L186 236 C168 166 90 152 30 140 L30 60 Z", BRSK, false, 3) + shape("M-52 142 C-104 156 -168 168 -186 236 L-196 420 L196 420 L186 236 C168 168 104 156 52 142 C30 180 -30 180 -52 142 Z", CORAL, true, 3) + P_("M-28 92 C-12 108 12 108 28 92", BRSD, 6);
  g += shape("M-82 -30 C-84 -110 84 -110 82 -30 C82 40 44 96 0 98 C-44 96 -82 40 -82 -30 Z", BRSK, false, 3);
  g += G(-34, -8, 1, E(0, 0, 16, 13 * bl, "#fff", 2.4) + (bl > 0.5 ? circle((o.look || 0) * 5, 1, 7.5, "#4a2c1c", false, 1.2) + circle((o.look || 0) * 5 + 2, -2, 2.2, "#fff", false, 0) : "") + P_("M-18 -8 Q0 -20 18 -7", INK, 3.4)) + G(34, -8, 1, E(0, 0, 16, 13 * bl, "#fff", 2.4) + (bl > 0.5 ? circle((o.look || 0) * 5, 1, 7.5, "#4a2c1c", false, 1.2) + circle((o.look || 0) * 5 + 2, -2, 2.2, "#fff", false, 0) : "") + P_("M-18 -7 Q0 -20 18 -8", INK, 3.4));
  g += P_("M-54 -34 Q-34 -46 -16 -36 M54 -34 Q34 -46 16 -36", DRYD, 5) + P_("M2 -4 C6 14 14 24 2 28 Q-4 30 -8 26", BRSD, 3) + E(-50, 30, 14, 8, "#e08a74", 0, ' opacity=".55"') + E(50, 30, 14, 8, "#e08a74", 0, ' opacity=".55"');
  g += o.sad ? P_("M-20 64 Q0 48 20 64", "#8c3a30", 4.5) : shape("M-26 46 Q0 58 26 46 Q18 76 0 76 Q-18 76 -26 46 Z", "#fff", false, 2.6) + P_("M-26 46 Q0 58 26 46", "#8c3a30", 4);
  if (fz > 0.02) g += clipD("M-120 -160 L120 -160 L120 -40 Q0 -100 -120 -40 Z", cloud(0, -46, 0.52, t));
  else { for (i = 0; i < 7; i++) { a = (i / 6 - 0.5) * 2; g += curlLock(a * 30, -122, a * 114, -72 + a * a * 190, 8, 40, 15, col, hi, t, i * 1.3); } }
  return G(x, y, s, g);
}
function mirrorG(x, y, inner) { var d = "M" + (x - 210) + " " + y + " a210 270 0 1 0 420 0 a210 270 0 1 0 -420 0 Z"; return E(x + 7, y + 9, 232, 292, INK, 0) + E(x, y, 232, 292, "#b98a4e", 3.4) + E(x, y, 212, 272, "#dfe9ea", 3) + clipD(d, inner) + P_("M" + (x - 160) + " " + (y - 60) + " q10 -90 70 -140 M" + (x - 176) + " " + (y + 10) + " l2 -30", "#fff", 9, ' opacity=".7"'); }
// أنبوبة كريم، فوطة، تيشيرت، مشط
function cream(x, y, s, rot) { return G(x, y, s, shape("M-52 -170 L52 -170 L44 70 L-44 70 Z", "#f8f2e4", true, 3) + R(-54, -186, 108, 20, OLIVE, 2.6, 4) + R(-24, 70, 48, 36, OLIVE, 2.6, 6) + T("كريم", 0, -50, 34, OLIVE, 900) + G(0, 10, 0.9, P_("M-16 -20 q16 12 0 24 t0 24 M8 -20 q16 12 0 24 t0 24", DRYH, 4)), rot); }
function towelS(x, y, s, rot) { return G(x, y, s, shape("M-100 -140 Q0 -164 100 -140 L112 130 Q84 152 56 134 Q28 156 0 136 Q-28 158 -56 136 Q-84 152 -110 130 Z", "#f8f2e4", true, 3.2) + P_("M-101 -84 Q0 -106 102 -84 M-103 -54 Q0 -76 105 -54", CORAL, 11) + P_("M-50 -20 q8 60 -4 120 M10 -26 q-8 60 4 120 M62 -20 q6 60 -4 110", GREY, 2.4), rot); }
function teeS(x, y, s, rot) { return G(x, y, s, shape("M-60 -130 C-40 -104 40 -104 60 -130 L150 -86 L122 -10 L88 -26 L92 140 L-92 140 L-88 -26 L-122 -10 L-150 -86 Z", "#e6edf0", true, 3.2) + P_("M-60 -130 C-40 -94 40 -94 60 -130", BLUE, 4) + P_("M-40 0 q20 50 0 120 M46 -4 q-16 50 0 120", GREY, 2.4) + T("قطن", 0, 50, 44, BLUE, 900), rot); }
function comb(x, y, s, rot) { var d = R(-110, -26, 220, 34, OLIVE, 3, 10); for (var i = 0; i < 13; i++) d += R(-104 + i * 16.4, 8, 9, 62, OLIVE, 2, 4); return G(x, y, s, d, rot); }
// العالم السويسري
function sci(x, y, s, t) {
  var g = shape("M-34 60 L-40 130 C-120 140 -178 170 -190 240 L-200 800 L200 800 L190 240 C178 170 120 140 40 130 L34 60 Z", "#56697c", true, 3) + R(-33, 60, 66, 80, SKINS, 2.8), i, bl = (t % 3) < 0.13 ? 0.1 : 1;
  g += shape("M-40 124 L0 300 L40 124 Q0 150 -40 124 Z", "#f8f2e4", false, 2.6) + shape("M-26 120 Q0 134 26 120 L34 170 Q14 160 8 196 Q0 168 -8 196 Q-14 160 -34 170 Z", "#fff", false, 2.6) + P_("M-44 126 L-70 250 L0 330 L70 250 L44 126", INK, 3) + [360, 410, 460].map(function (yy) { return circle(26, yy, 8, GOLD, false, 2); }).join("") + line(0, 330, 0, 800, INK, 2.6);
  g += E(0, -50, 104, 92, "#efeadd", 3) + shape("M-72 -24 C-74 -104 74 -104 72 -24 C72 46 40 92 0 94 C-40 92 -72 46 -72 -24 Z", SKINB, false, 3);
  for (i = 0; i < 3; i++) g += E(-90, 0 + i * 36, 32, 20, "#efeadd", 2.8) + P_("M-108 " + (i * 36) + " q18 -12 34 0", GREY, 2.2) + E(90, i * 36, 32, 20, "#efeadd", 2.8) + P_("M74 " + (i * 36) + " q18 -12 34 0", GREY, 2.2);
  g += shape("M-84 -40 C-80 -124 80 -124 84 -40 C50 -84 -50 -84 -84 -40 Z", "#efeadd", true, 2.8);
  g += [-28, 28].map(function (ex) { return E(ex, -8, 13, 11 * bl, "#fff", 2.2) + (bl > 0.5 ? circle(ex + 4, -6, 6, "#3a4a58", false, 1) : "") + P_("M" + (ex - 18) + " -30 q18 -10 36 0", GREY, 5); }).join("") + P_("M2 -4 C10 18 18 28 2 32", SKINS, 3.4) + P_("M-20 56 Q2 70 24 54", "#8c3a30", 4);
  return G(x, y, s, g);
}
// جهاز قياس الرطوبة بشعرة: h من 0 (جفاف) لـ1 (رطوبة)
function hygro(x, y, s, t, h) {
  var a = lerp(-0.95, 0.95, h), W = "#a9773f", g = E(0, 372, 190, 18, INK, 0, ' opacity=".18"') + R(-170, 330, 340, 38, W, 3, 6) + R(-150, -360, 26, 692, W, 3, 4) + R(124, -360, 26, 692, W, 3, 4) + R(-170, -384, 340, 32, W, 3, 6);
  g += shape("M-112 252 A150 150 0 0 1 112 252 L84 270 A114 114 0 0 0 -84 270 Z", "#f8f2e4", false, 2.6);
  for (var i = 0; i <= 8; i++) { var b = lerp(-0.8, 0.8, i / 8); g += line(Math.sin(b) * 128, 352 - Math.cos(b) * 128 - 0, Math.sin(b) * 146, 352 - Math.cos(b) * 146, INK, i % 4 ? 2 : 4); }
  g += R(-26, -356, 34, 26, GOLD, 2.6, 4);
  var wy = lerp(10, 92, h); g += P_("M-10 -330 C" + f(-10 + 3 * Math.sin(t * 2)) + " -200 -10 -60 -10 60", INK, 7) + P_("M-10 -330 C" + f(-10 + 3 * Math.sin(t * 2)) + " -200 -10 -60 -10 60", DRYL, 3.6);
  g += line(26, 60, 26, wy + 40, INK, 2.6) + shape("M12 " + f(wy + 40) + " h28 l8 44 h-44 Z", METALD, true, 2.6);
  g += circle(8, 60, 19, GOLD, false, 3) + circle(8, 60, 5, INK, false, 0);
  g += G(0, 330, 1, P_("M0 0 L0 -130", INK, 9) + P_("M0 0 L0 -130", ORANGE, 5) + shape("M-9 -122 L0 -146 L9 -122 Z", ORANGE, false, 1.6), a * 48) + circle(0, 330, 12, GOLD, false, 3);
  return G(x, y, s, g);
}
function cloudW(x, y, s, t) { var g = shape("M-90 30 C-130 30 -130 -26 -88 -26 C-84 -74 -14 -84 4 -46 C40 -72 88 -46 80 -8 C118 -4 114 32 84 32 Z", "#dfe8ec", true, 3); for (var i = 0; i < 6; i++) { var p = (t * 0.8 + hsh(i)) % 1; g += op(1 - p, dropS(-70 + i * 28, 56 + p * 90, 0.36, WATER)); } return G(x, y, s, g); }
// ── المشاهد ──
// 0: مبلول مرتب → ناشف هايش
shot(0, camMove([320, 560, 1.06], [320, 540, 1.0]), function (u, d, t) {
  var c = cue(0, "ينشف") - 0.35, k = ease((u - c) / 1.0), s = paper() + backHead(320, 720, 1.18, t, { wet: 1, frizz: k });
  if (k < 0.3) s += sparkle(320, 500, t, ease(u / 0.6), 6, 210);
  return s + clockS(530, 190, 70, ease((u - c + 0.2) / 1.2) * 6.283, (u - c + 0.4) / 0.3) + tag("مبلول", 130, 180, k > 0.4 ? 0 : (u - cue(0, "وهو")) / 0.3, BLUE, 40) + tag("ناشف", 130, 180, (u - c - 0.5) / 0.3, ORANGE, 40);
});
// 1: نفس الراس نصين
shot(1, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var c = cue(1, "إيه") - 0.1;
  var s = paper() + clipD("M320 -200 L1200 -200 L1200 1400 L320 1400 Z", backHead(320, 720, 1.18, t, { wet: 1 })) + clipD("M320 -200 L-600 -200 L-600 1400 L320 1400 Z", backHead(320, 720, 1.18, t, { frizz: 1 })) + line(320, 100, 320, 1100, INK, 9) + line(320, 100, 320, 1100, "#f8f2e4", 4.5);
  return s + tag("قبل", 510, 940, (u - 0.2) / 0.3, BLUE, 40) + tag("بعد", 130, 940, (u - 0.5) / 0.3, ORANGE, 40) + qMark(320, 330, (u - c) / 0.35, t, 1.2) + clockS(320, 160, 74, u * 2.3, (u - 0.6) / 0.3);
});
// 2: جوه خصلة مبلولة
shot(2, camMove([320, 440, 1.0], [320, 540, 1.14]), function (u, d, t) {
  var s = paper() + bigLock(320, 40, 880, 92, t, { wet: 1, col: "#4a3230", hi: "#9fb9c9" });
  for (var i = 0; i < 5; i++) { var p = (t * 0.35 + i / 5) % 1; s += dropS(320 + Math.sin(i * 2.4) * 96, 160 + p * 700, 0.4, WATERL); }
  return s + tag("المية", 505, 470, (u - cue(2, "المية")) / 0.3, BLUE, 34);
});
// 3: المية بتشد الشعرات على بعض
shot(3, camPush(320, 540, 0.98, 1.08), function (u, d, t) {
  var a = cue(3, "فبتشد") - 0.3, k = ease((u - a) / 1.5), s = paper() + strands7(320, 550, 1.1, t, { k: 0.12 * ease(u / 1.4) + 0.88 * k, wet: 1 });
  if (u > a && k < 0.98) for (var i = 0; i < 6; i++) { var b = i * 1.047 + 0.5; s += arrow(320 + Math.cos(b) * 345, 550 + Math.sin(b) * 345, 320 + Math.cos(b) * 270, 550 + Math.sin(b) * 270, ORANGE, 7); }
  return s + tag("مية", 130, 200, (u - 0.3) / 0.3, BLUE, 38) + tag("شعرة", 510, 200, (u - cue(3, "شعرة") + 0.3) / 0.3, "#7d523a", 38) + tag("بتشدّهم لبعض", 320, 930, (u - a - 0.8) / 0.3, ORANGE, 38);
});
// 4: شعرات متفرقة تتلم خصلة
shot(4, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var a = cue(4, "بيتجمع") - 0.1, k = ease((u - a) / 1.3), s = paper() + bigLock(320, 60, 820, 88, t, { frizz: 1 - k, wet: k });
  if (k < 0.95) [300, 480, 660].forEach(function (y) { s += arrow(40, y, 120, y, ORANGE, 7, ease(u / 0.4)) + arrow(600, y, 520, y, ORANGE, 7, ease(u / 0.4)); });
  var b = cue(4, "تلف"); if (u > b) { var p = ease((u - b) / 0.8); s += P_("M470 620 C580 600 580 500 470 480", ORANGE, 8, ' stroke-dasharray="' + f(260 * p) + ' 400"') + (p > 0.9 ? arrow(500, 487, 462, 478, ORANGE, 8) : ""); }
  return s + tag("خصلة واحدة", 320, 960, (u - cue(4, "خصل،")) / 0.3, OLIVE, 40);
});
// 5: المية تقيلة بتنزّل الشعر
shot(5, camMove([320, 520, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var k = ease((u - 0.8) / 1.2), n = cue(5, "وتمنعه"), s = paper();
  if (u > n - 0.1) s += op(ease((u - n + 0.1) / 0.4), '<ellipse cx="320" cy="490" rx="262" ry="258" fill="none" stroke="' + ORANGE + '" stroke-width="5" stroke-dasharray="16 13"/>');
  s += backHead(320, 720, 1.18, t, { wet: 1, down: k });
  s += arrow(84, 420, 84, 420 + 230 * k, BLUE, 11, k > 0.02 ? 1 : 0) + arrow(556, 420, 556, 420 + 230 * k, BLUE, 11, k > 0.02 ? 1 : 0);
  return s + tag("المية بتتقّله", 320, 170, (u - 0.4) / 0.3, u > n ? BLUE : BLUE, 38) + xMark(520, 270, 0.6, (u - cue(5, "ينفش") + 0.1) / 0.3);
});
// 6: قدام المراية
shot(6, camPush(320, 540, 1.0, 1.07), function (u, d, t) {
  var c = cue(6, "هو") - 0.1, s = paper() + R(-600, 900, 1840, 300, "#dcc9a6", 3) + mirrorG(320, 520, girlF(320, 510, 1.14, t, { wet: 1, look: Math.sin(t * 1.4) * 0.6 }));
  s += R(120, 872, 400, 34, "#f8f2e4", 3, 8) + R(150, 800, 44, 74, WATERL, 2.6, 8) + R(156, 780, 32, 22, BLUE, 2.4, 4) + R(446, 816, 56, 58, CORAL, 2.6, 8);
  s += steam(120, 420, t, 0.8, 3, 130) + steam(540, 420, t + 0.4, 0.8, 3, 130);
  if (u > c) s += sparkle(320, 440, t, ease((u - c) / 0.4), 8, 220);
  return s + bubble("هو ده شعري!", 320, 172, (u - c) / 0.3, 42, 0);
});
// 7: المية بتتبخر
shot(7, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var a = cue(7, "تتبخر"), v = 1 - ease((u - a + 0.5) / 2.2), s = paper() + bigLock(260, 60, 820, 86, t, { wet: v, frizz: 0.28 * (1 - v) });
  s += steam(260, 380, t, u > 0.3 ? 1 : 0, 6, 320) + steam(260, 700, t + 0.5, u > 0.3 ? 1 : 0, 5, 340) + gauge(530, 180, Math.max(0.02, v), "المية");
  return s + inset(505, 740, 118, strands7(0, 0, 0.44, t, { k: 1 - 0.45 * (1 - v), wet: v }), (u - cue(7, "والغرا")) / 0.3) + tag("الغرا بيختفي", 320, 960, (u - cue(7, "بيختفي") + 0.2) / 0.3, ORANGE, 38);
});
// 8: كل شعرة لوحدها
shot(8, camPush(320, 540, 1.04, 1.0), function (u, d, t) {
  var k = 0.28 + 0.72 * ease(u / 1.3), s = paper() + bigLock(320, 60, 820, 86, t, { frizz: k });
  [[190, 330, 70, 270], [450, 420, 575, 360], [180, 620, 55, 660], [460, 720, 590, 790]].forEach(function (q, i) { s += arrow(q[0], q[1], q[2], q[3], ORANGE, 8, ease((u - 0.3 - i * 0.18) / 0.4)); });
  return s + tag("كل واحدة على مزاجها", 320, 970, (u - cue(8, "وتلف")) / 0.3, ORANGE, 36);
});
// 9: ناعم ولا كيرلي
shot(9, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var s = paper() + clipD("M322 -200 L1200 -200 L1200 1400 L322 1400 Z", backHead(484, 700, 0.74, t, { straight: 1 })) + clipD("M318 -200 L-600 -200 L-600 1400 L318 1400 Z", backHead(156, 700, 0.74, t, { frizz: 1, big: 0.98 })) + line(320, 100, 320, 1100, INK, 4, ' stroke-dasharray="12 10"');
  return s + tag("ناعم", 484, 270, (u - 0.2) / 0.3, OLIVE, 38) + tag("كيرلي", 156, 270, (u - 0.5) / 0.3, ORANGE, 38) + qMark(320, 420, (u - 0.7) / 0.35, t, 1.1);
});
// 10: شعرات مفرودة بترص
shot(10, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var a = cue(10, "فالشعرات") - 0.2, k = ease((u - a) / 1.3), s = paper();
  for (var i = 0; i < 9; i++) { var o = i - 4, x = 320 + o * lerp(58, 30, k), y = lerp(-120 + 160 * hsh(i), 0, k) * 0.6, sw = Math.sin(t * 1.4 + i * 0.4 * (1 - k)) * 8; s += tube([[x + (1 - k) * (hsh(i + 3) - 0.5) * 60, 160 + y], [x + sw * 0.4, 440], [x + sw * 0.8, 660], [x + sw, 880 + y * 0.4]], 22, i % 2 ? DRYH : "#97694a") + P_("M" + f(x - 5 + sw * 0.5) + " 420 L" + f(x - 5 + sw * 0.8) + " 640", DRYL, 3.4); }
  if (k < 0.9 && u > a) s += arrow(70, 540, 140, 540, ORANGE, 8) + arrow(570, 540, 500, 540, ORANGE, 8);
  return s + tag("مفرود", 520, 100, (u - cue(10, "مفرود،")) / 0.3, OLIVE, 38) + check(530, 860, (u - cue(10, "بسهولة.")) / 0.3) + tag("جنب بعض", 320, 970, (u - cue(10, "جنب")) / 0.3, OLIVE, 38);
});
// 11: لفات مختلفة مش راكبة
shot(11, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var a = cue(11, "فصعب") - 0.2, s = paper(), C = [[DRYH, 38, 170, 0], ["#a87755", 24, 96, 1.6], ["#5c3a2a", 50, 250, 3.0], ["#c08a5c", 18, 62, 0.6]], b = u > a ? Math.abs(Math.sin((u - a) * 4.2)) : 1, near = u > a ? lerp(92, 132, b) : 142;
  C.forEach(function (c, i) { var P = [], x = 320 + (i - 1.5) * near; for (var q = 0; q <= 60; q++) { var y = 150 + q * 12; P.push([x + Math.sin((y - 150) / c[2] * 6.283 + c[3]) * c[1] * ease(q / 5) + Math.sin(t * 1.5 + i) * 5 * q / 60, y]); } P = P.slice(0, 2 + Math.round(59 * ease((u - i * 0.15) / 0.8))); s += tube(P, 20, c[0]) + P_(smooth(P.map(function (p) { return [p[0] - 4, p[1]]; })), "#dcae84", 3, ' opacity=".6"'); });
  if (u > a && b < 0.45) s += [[250, 380], [330, 560], [410, 720]].map(function (q) { return star(q[0], q[1], 34, "#f2c14e", t * 40); }).join("");
  return s + tag("كل واحدة لفّتها غير", 320, 970, (u - cue(11, "ليها")) / 0.3, ORANGE, 36) + xMark(320, 520, 1.5, (u - cue(11, "يركبوا")) / 0.3);
});
// 12 و13: زيت الفروة على رسمة واحدة
function STR() { return [[180, 190], [180, 900]]; }
var COILP = (function () { var P = [[450, 190], [450, 260]]; for (var i = 1; i <= 84; i++) P.push([450 + Math.sin(i / 84 * 6.283 * 5) * 82, 260 + i / 84 * 640]); return P; })();
function oilS(t, o) {
  var s = paper() + tube(STR(), 24, DRYH) + tube(COILP, 24, o.dry ? mix(DRYH, "#c9a988", 0.75 * o.dry) : DRYH);
  s += shape("M20 60 L620 60 L620 236 Q560 252 500 238 Q400 254 320 240 Q200 256 120 238 Q60 250 20 236 Z", BRSK, true, 3) + shape("M20 60 L620 60 L620 110 L20 110 Z", BRSD, false, 2.4) + R(166, 70, 28, 176, DRYD, 2.6, 8) + R(436, 70, 28, 176, DRYD, 2.6, 8);
  s += shape("M194 170 C236 130 268 160 256 190 C244 218 210 206 194 196 Z", "#efc75e", true, 2.6) + shape("M436 170 C394 130 362 160 374 190 C386 218 420 206 436 196 Z", "#efc75e", true, 2.6);
  if (o.k > 0) for (var i = 0; i < 7; i++) { var p = (t * 0.42 + i / 7) % 1; s += G(180 + (i % 2 ? 9 : -9), 230 + p * 660, 1, circle(0, 0, 11, "#f3cf5f", false, 2.2)); var q = ((t * 0.13 + i / 7) % 1) * 0.3; var z = along(COILP, 0.09 + q); s += circle(z[0], z[1], 11, "#f3cf5f", false, 2.2); }
  return s;
}
shot(12, camPush(320, 540, 1.0, 1.04), function (u, d, t) {
  var b = cue(12, "لكن");
  var s = oilS(t, { k: 1 }) + op(ease((u - 0.2) / 0.3), line(238, 184, 285, 310, INK, 2.6)) + tag("زيت", 288, 330, (u - 0.3) / 0.3, "#a87412", 32);
  s += arrow(90, 380, 90, 380 + 330 * ease((u - cue(12, "المفرودة")) / 0.7), OLIVE, 9, u > cue(12, "المفرودة") ? 1 : 0);
  return s + check(100, 830, (u - cue(12, "بسهولة،")) / 0.3) + (u > b ? ring(450, 440, 118, t, ease((u - b) / 0.6)) : "") + tag("بيتوه في اللفات", 400, 965, (u - cue(12, "بيتوه")) / 0.3, ORANGE, 36);
});
shot(13, camMove([320, 540, 1.04], [430, 740, 1.65]), function (u, d, t) {
  var k = ease((u - 0.2) / 0.9), s = oilS(t, { k: 1, dry: k }), e = COILP[COILP.length - 1];
  s += op(k, P_("M" + f(e[0]) + " " + f(e[1]) + " l-16 34 M" + f(e[0]) + " " + f(e[1]) + " l4 40 M" + f(e[0]) + " " + f(e[1]) + " l24 30", INK, 9) + P_("M" + f(e[0]) + " " + f(e[1]) + " l-16 34 M" + f(e[0]) + " " + f(e[1]) + " l4 40 M" + f(e[0]) + " " + f(e[1]) + " l24 30", "#c9a988", 5));
  for (var i = 0; i < 7; i++) { var z = along(COILP, 0.62 + i * 0.05); s += op(k, P_("M" + f(z[0] - 9) + " " + f(z[1] - 4) + " l8 5 l-3 6 l12 3", INK, 2.4)); }
  return s + pbub(300, 700, (u - cue(13, "وعطشانة.") + 0.2) / 0.3, dropS(0, 0, 1.5, "#f8f2e4") + xMark(0, 0, 0.42, 1)) + tag("ناشفة", 440, 1000, (u - cue(13, "ناشفة")) / 0.3, ORANGE, 30);
});
// 14: قشور مقفولة
function fish(x, y, s, t) { var g = shape("M70 0 L120 -44 L110 0 L120 44 Z", BLUE, true, 2.8) + shape("M-100 0 C-60 -66 40 -62 80 0 C40 62 -60 66 -100 0 Z", "#8db3c9", false, 3), d = ""; for (var r = -2; r <= 2; r++) for (var c = 0; c < 5; c++) d += "M" + (-32 + c * 21 + (r & 1 ? 10 : 0)) + " " + (r * 17 - 9) + " q-15 9 0 18 "; return G(x, y, s, g + clipD("M-100 0 C-60 -66 40 -62 80 0 C40 62 -60 66 -100 0 Z", P_(d, INK, 2.2)) + circle(-68, -9, 7, "#fff", false, 2.2) + circle(-69, -9, 3, INK, false, 0), Math.sin(t * 3) * 5); }
shot(14, camMove([320, 540, 0.96], [320, 540, 1.1]), function (u, d, t) {
  var z = ease((u - cue(14, "قربنا") + 0.2) / 1.4), s = paper() + shaft(320, 540, lerp(0.09, 1, z), t, { rot: 16 });
  if (z < 0.6) s += op(1 - z * 1.7, circle(320, 540, lerp(100, 420, z), "none", false, 9) + line(390, 612, 500, 730, INK, 20));
  if (z > 0.9) { var sx = wrap(t * 260, -300, 900); s += '<rect x="' + f(sx) + '" y="-100" width="60" height="1300" fill="#fff" opacity=".16" transform="rotate(16 320 540)"/>'; }
  return s + tag("قشور", 130, 190, (u - cue(14, "بقشور")) / 0.3, OLIVE, 42) + pbub(462, 850, (u - cue(14, "زي") - 0.1) / 0.3, circle(5, 6, 130, INK, false, 0) + circle(0, 0, 130, "#f8f2e4", false, 3) + fish(-6, 0, 0.95, t));
});
// 15: القشور بتترفع
shot(15, camMove([320, 540, 1.1], [350, 540, 1.22]), function (u, d, t) {
  var a = cue(15, "بتترفع"), s = paper() + shaft(320, 540, 1, t, { rot: 16, lift: 0.15 * ease(u / 1.2) + 0.85 * ease((u - a + 0.5) / 1.2) });
  return s + tag("القشور اترفعت", 320, 230, (u - a) / 0.3, ORANGE, 36) + tag("سطح خشن", 330, 880, (u - cue(15, "خشن.") + 0.2) / 0.3, ORANGE, 38);
});
// 16: الرطوبة تدخل والشعرة تتنفخ، وبعدها الهيشان
shot(16, camPush(320, 540, 1.0, 1.06), function (u, d, t) {
  var b = cue(16, "وتتلوي") - 0.1, c = cue(16, "وده") - 0.1, s = paper();
  if (u < b) { var sw = ease((u - cue(16, "فتتنفخ") + 0.2) / 0.9); s += shaft(320, 540, 0.92, t, { rot: 16, lift: 0.9, swell: sw });
    for (var i = 0; i < 22; i++) { var p = (t * 0.55 + hsh(i)) % 1, sd = i % 2 ? 1 : -1, y = 130 + hsh(i + 9) * 800, xe = 320 - (y - 540) * 0.28 + sd * 90; s += op(Math.min(1, (1 - p) * 3), dropS(lerp(320 + sd * 400, xe, p), y, 0.48, WATER)); }
    if (sw > 0.05) s += arrow(210, 560, 80, 590, ORANGE, 11, sw) + arrow(430, 520, 560, 490, ORANGE, 11, sw);
    return s + tag("رطوبة الهوا", 320, 180, (u - cue(16, "الرطوبة")) / 0.3, BLUE, 40); }
  s += backHead(320, 760, 1.12, t, { frizz: 0.6 + 0.4 * ease((u - b) / 0.6), big: 1.32 });
  return s + tag("الهيشان", 320, 170, (u - c - 0.15) / 0.3, ORANGE, 56);
});
// 17: الفوطة والمشط
shot(17, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var b = cue(17, "أو") - 0.05, c = cue(17, "إنت") - 0.1, s = paper();
  if (u < b) { s += backHead(320, 740, 1.15, t, { frizz: 0.42 * ease((u - 0.4) / 1.0) }); s += handR(500 + Math.sin(t * 13) * 14, 480, 0.9, 8, "flat"); return s + towelS(410 + Math.sin(t * 13) * 26, 500 + Math.cos(t * 13) * 12, 1.05, 8 + Math.sin(t * 13) * 5) + xMark(410, 500, 1.1, (u - cue(17, "بالفوطة") - 0.15) / 0.25); }
  if (u < c) { var y = lerp(270, 700, ((u - b) * 0.75) % 1); return s + bigLock(290, 60, 820, 86, t, { frizz: 0.3 + 0.5 * ease((u - b) / 1.1) }) + comb(300, y, 1.25, 0) + handR(430, y - 10, 0.85, 4, "flat") + tag("وهو ناشف", 320, 180, (u - b - 0.2) / 0.3, ORANGE, 38) + xMark(520, 820, 0.8, (u - cue(17, "ناشف،") + 0.1) / 0.25); }
  return s + bigLock(290, 60, 820, 86, t, { frizz: 0.7 + 0.3 * ease((u - c) / 0.6) }) + handR(400 + Math.sin(t * 6) * 12, 520, 1, 6, "flat") + tag("بتفك الخصلة بإيدك", 320, 970, (u - c - 0.3) / 0.3, ORANGE, 36);
});
// 18: كريم على خصلة مبلولة
shot(18, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var a = cue(18, "الكريم") - 0.2, b = cue(18, "والشعر"), k = ease((u - a - 0.2) / 1.4), y = lerp(260, 720, 0.5 + 0.5 * Math.sin((u - a) * 1.9 - 1.5)), s = paper() + bigLock(250, 60, 800, 86, t, { wet: 1, col: "#4a3230", hi: "#9fb9c9" });
  var D = ""; for (var i = 0; i < 24; i++) { var yy = 120 + hsh(i) * 680; if ((yy - 100) / 700 < k) D += "M" + f(190 + hsh(i + 7) * 110) + " " + f(yy) + " q14 24 4 " + f(40 + hsh(i + 2) * 30) + " "; } if (D) s += P_(D, INK, 11) + P_(D, "#fffaf0", 7.5);
  for (i = 0; i < 3; i++) { var p = (t * 0.8 + i / 3) % 1; s += op(1 - p * 0.6, dropS(276, 880 + p * 130, 0.5, WATER)); }
  if (u > a) s += handR(lerp(700, 350, ease((u - a) / 0.5)), y, 0.95, 5, "flat");
  return s + pbub(520, 230, (u - a) / 0.3, cream(0, 0, 0.8, 8)) + tag("لسه مبلول", 440, 900, (u - b) / 0.3, BLUE, 40) + check(565, 790, (u - cue(18, "مبلول.")) / 0.3);
});
// 19: الجل قالب
shot(19, camPush(320, 540, 1.0, 1.06), function (u, d, t) {
  var b = cue(19, "زي") - 0.1, e = cue(19, "تمشي.") - 0.6, s = paper();
  if (u < b) return s + strands7(320, 560, 1.25, t, { k: 1, gel: ease(u / 0.8) }) + label(470, 420, 520, 250, "الجل", "#b98414", ease((u - 0.3) / 0.5), 32) + steam(320, 400, t, ease((u - 0.6) / 0.4), 5, 300);
  s += bigLock(280, 60, 820, 86, t, { gel: 1 });
  if (u > e - 0.6) s += steam(280, 420, t, 1, 5, 340) + steam(280, 760, t + 0.4, 1, 5, 340);
  s += P_("M112 90 L92 90 L92 890 L112 890 M448 90 L468 90 L468 890 L448 890", ORANGE, 7, ' opacity="' + f(ease((u - cue(19, "يمسكها")) / 0.4)) + '"');
  return s + tag("قالب خفيف", 320, 975, (u - b) / 0.3, "#a87412", 42) + inset(530, 240, 82, strands7(0, 0, 0.42, t, { k: 1, gel: 1 }), (u - b - 0.2) / 0.3);
});
// 20: تيشيرت قطن، وماتلمسوش
shot(20, camPush(320, 540, 1.0, 1.05), function (u, d, t) {
  var b = cue(20, "وسيبه") - 0.1, s = paper();
  if (u < b) { var pr = Math.sin(t * 3.4); s += backHead(320, 740, 1.15, t, { wet: 1 }); return s + handR(470, 640 + pr * 12, 0.9, -6, "flat") + G(390, 640 + pr * 14, 1, teeS(0, 0, 1, 0)) + arrow(170, 860 + pr * 10, 170, 740 + pr * 10, OLIVE, 11) + tag("اضغط بس", 320, 180, (u - cue(20, "بالضغط")) / 0.3, OLIVE, 42) + check(540, 210, (u - cue(20, "قطن،")) / 0.3); }
  var c = cue(20, "تلمسه"), p = ease((u - b) / (LN[20].end - LN[20].start - b)), A = p * 6.28, hx = 520 + 14 * Math.sin(t * 3);
  s += bigLock(250, 60, 820, 86, t, { gel: 0.9 }) + handR(hx, 600, 0.95, 3, "point");
  s += circle(520, 220, 70, "none", false, 0) + '<circle cx="520" cy="220" r="66" fill="#f8f2e4" stroke="' + INK + '" stroke-width="24"/><circle cx="520" cy="220" r="66" fill="none" stroke="' + PUTTY + '" stroke-width="17"/><circle cx="520" cy="220" r="66" fill="none" stroke="' + OLIVE + '" stroke-width="17" stroke-dasharray="' + f(A * 66) + ' 600" transform="rotate(-90 520 220)"/>' + T("بينشف", 520, 345, 34, INK, 900);
  return s + xMark(545, 610, 0.85, (u - c + 0.1) / 0.3) + tag("ماتلمسوش", 320, 975, (u - c) / 0.3, ORANGE, 42);
});
// 21: جهاز العالم السويسري
shot(21, camMove([320, 540, 1.0], [330, 540, 1.05]), function (u, d, t) {
  var a = cue(21, "عالم") - 0.2, b = cue(21, "جهاز") - 0.2, e = cue(21, "بشعرة") - 0.1, s = floorR(t);
  if (u < a) { var w = ease(u / (a * 0.9)); return paper() + R(90, 300, 460, 480, INK, 0, 18) + R(82, 290, 460, 480, "#f8f2e4", 3.4, 18) + R(82, 290, 460, 110, CORAL, 3.4, 18) + T("السنة", 312, 364, 52, "#fff", 900) + T(ar(Math.round(lerp(2026, 1783, w))), 312, 640, 170, INK, 900) + P_("M150 860 C260 920 400 920 500 860", ORANGE, 9) + arrow(170, 872, 146, 854, ORANGE, 9) + [180, 440].map(function (x) { return circle(x, 292, 14, METALD, false, 3); }).join(""); }
  s += sci(u > b ? lerp(320, 180, ease((u - b) / 0.6)) : 320, 560, u > b ? lerp(1.2, 0.94, ease((u - b) / 0.6)) : 1.2, t);
  if (u > b) s += op(ease((u - b) / 0.3), hygro(lerp(800, 470, ease((u - b) / 0.6)), 620, 0.92, t, 0.5 + 0.35 * Math.sin(t * 1.6)));
  return s + tag("سنة ١٧٨٣", 320, 170, u > e ? 0 : (u - a - 0.2) / 0.3, BLUE, 40) + (u > e ? ring(461, 480, 70, t, ease((u - e) / 0.5)) + tag("شعرة بني آدم!", 320, 170, (u - e) / 0.3, ORANGE, 44) : "");
});
// 22: تطول وتقصر
shot(22, camPush(320, 540, 1.0, 1.04), function (u, d, t) {
  var a = cue(22, "وتقصر") - 0.2, b = cue(22, "يعني") - 0.1, h = ease((u - 0.3) / 1.0) * (1 - ease((u - a) / 0.9)), s;
  if (u < b) { s = floorR(t) + hygro(320, 610, 1.0, t, h) + tag("رطوبة", 550, 860, 1, BLUE, 28) + tag("جفاف", 92, 860, 1, ORANGE, 28);
    return s + (u < a ? cloudW(150, 220, 1, t) : sunS(520, 210, 58, t)) + (u < a ? tag("تطول", 500, 440, (u - 0.5) / 0.3, BLUE, 44) + arrow(400, 340, 400, 600, BLUE, 11, ease((u - 0.4) / 0.6)) : tag("تقصر", 140, 440, (u - a - 0.2) / 0.3, ORANGE, 44) + arrow(400, 600, 400, 340, ORANGE, 11, ease((u - a) / 0.6))); }
  var p = 0.5 + 0.5 * Math.sin((u - b) * 2.6 - 1.5); s = paper() + girlF(320, 560, 1.5, t, { look: lerp(-1, 1, p) }) + cloudW(120, 200, 0.85, t) + sunS(530, 200, 50, t);
  return s + tag("بيحس بالجو", 320, 980, (u - cue(22, "بيحس")) / 0.3, OLIVE, 46);
});
// 23: مشهد المتابعة
shot(23, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var lk = cue(23, "لايك") - 0.15, tap = cue(23, "وتابعنا") + 0.15, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35)), hp = ease((u - tap + 0.6) / 0.5) - ease((u - tap - 0.3) / 0.6), hx = lerp(620, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tap) < 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.3), 6, 170);
  s += likeIcon(130, 890, (u - lk) / 0.3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - lk) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
