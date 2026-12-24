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

// ══ زيزو بشكل فيديو الإغماء (videos/faint): هيكل بمفاصل وراس حقيقية من الجنب، وشه لليمين ══
var FSHIRT = "#3f8f8a", FPANTS = "#6b5a45", COAT = "#f6f3ea";
function smoothP(P) { var d = "M" + f(P[0][0]) + " " + f(P[0][1]); for (var i = 0; i < P.length - 1; i++) { var p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)]; d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6) + " " + f(p1[1] + (p2[1] - p0[1]) / 6) + " " + f(p2[0] - (p3[0] - p1[0]) / 6) + " " + f(p2[1] - (p3[1] - p1[1]) / 6) + " " + f(p2[0]) + " " + f(p2[1]); } return d; }
// ══ الشخص: هيكل بمفاصل من الجنب، وشه لليمين. (x, y) = الوسط (الحوض). P زوايا بالدرجات (0 يمين، 90 تحت، -90 فوق) ══
var LEN = { th: 46, sh: 44, to: 60, ua: 30, fa: 28, nk: 7, hr: 12 };
function dir(a) { a = a * Math.PI / 180; return [Math.cos(a), Math.sin(a)]; }
function add(p, a, l) { var d = dir(a); return [p[0] + d[0] * l, p[1] + d[1] * l]; }
var POSE = {
  STAND: { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 96, fa1: 100, ua2: 84, fa2: 92, hd: 0 },
  WALK:  { tr: -88, th1: 70, sh1: 95, th2: 108, sh2: 120, ua1: 115, fa1: 95, ua2: 70, fa2: 60, hd: 0 },
  DIZZY: { tr: -98, th1: 95, sh1: 92, th2: 82, sh2: 92, ua1: -50, fa1: -170, ua2: 100, fa2: 110, hd: 12 },
  FALL1: { tr: -120, th1: 50, sh1: 125, th2: 60, sh2: 120, ua1: 150, fa1: 160, ua2: 30, fa2: 40, hd: 30 },
  LIE:   { tr: -180, th1: 0, sh1: 0, th2: -3, sh2: 2, ua1: 6, fa1: 2, ua2: 4, fa2: 0, hd: 0 },
  LEGSUP:{ tr: -180, th1: -30, sh1: -6, th2: -32, sh2: -8, ua1: 6, fa1: 2, ua2: 4, fa2: 0, hd: 0 },
  SIDE:  { tr: -180, th1: -8, sh1: 165, th2: 2, sh2: 3, ua1: 160, fa1: 20, ua2: 20, fa2: 30, hd: 150 },
  SIT:   { tr: -80, th1: -12, sh1: 72, th2: -6, sh2: 78, ua1: 40, fa1: -15, ua2: 50, fa2: 0, hd: 0 },
  KNEEL: { tr: -80, th1: 2, sh1: 90, th2: 95, sh2: 180, ua1: 70, fa1: 40, ua2: 80, fa2: 50, hd: 15 },
  CPR:   { tr: -45, th1: 92, sh1: 180, th2: 88, sh2: 180, ua1: 80, fa1: 80, ua2: 76, fa2: 76, hd: 30 },
  LIFT:  { tr: -70, th1: 2, sh1: 90, th2: 95, sh2: 180, ua1: 10, fa1: -30, ua2: 0, fa2: -40, hd: 10 },
  TENSE: { tr: -90, th1: 100, sh1: 90, th2: 80, sh2: 90, ua1: 75, fa1: -95, ua2: 105, fa2: -85, hd: 0 },
  PHONE: { tr: -88, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 70, fa1: -110, ua2: 90, fa2: 95, hd: 0 }
};
function lerpPose(A, B, k) { var o = {}; for (var key in A) o[key] = lerp(A[key], B[key], k); return o; }
function joints(P) {
  var H = [0, 0], K1 = add(H, P.th1, LEN.th), A1 = add(K1, P.sh1, LEN.sh), K2 = add(H, P.th2, LEN.th), A2 = add(K2, P.sh2, LEN.sh);
  var S = add(H, P.tr, LEN.to), N = add(S, P.tr, LEN.nk), C = add(N, P.tr + P.hd * 0.3, LEN.hr);
  var E1 = add(S, P.ua1, LEN.ua), W1 = add(E1, P.fa1, LEN.fa), E2 = add(S, P.ua2, LEN.ua), W2 = add(E2, P.fa2, LEN.fa);
  return { H: H, K1: K1, A1: A1, K2: K2, A2: A2, S: S, N: N, C: C, E1: E1, W1: W1, E2: E2, W2: W2 };
}
function limb(a, b, c, w, col, op_) { var d = "M" + f(a[0]) + " " + f(a[1]) + " L" + f(b[0]) + " " + f(b[1]) + " L" + f(c[0]) + " " + f(c[1]); return '<g opacity="' + f(op_ == null ? 1 : op_) + '"><path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 3) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>'; }
function shoe(p, a) { var d = dir(a); return '<ellipse cx="' + f(p[0] + d[0] * 6) + '" cy="' + f(p[1] + d[1] * 6) + '" rx="10" ry="5" transform="rotate(' + f(a) + ' ' + f(p[0] + d[0] * 6) + ' ' + f(p[1] + d[1] * 6) + ')" fill="#2a2622" stroke="' + INK + '" stroke-width="1.5"/>'; }
function headG(o, rot) {
  var g = (o.xray ? '<circle r="12" fill="#e8f0f2" stroke="#2a2622" stroke-width="1.8" opacity=".6"/>' : circle(0, 0, 12, o.pale ? "#e6d3c4" : SKINB, false, 1.8)), fik = o.who === "fikri";
  if (fik) g += '<path d="M-12 1 C-15 -10 -8 -17 1 -16 C7 -16 11 -12 12 -7 L8 -10 L5 -6 L2 -12 L-2 -7 L-4 -13 L-7 -6 L-9 -2 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/>';
  else g += '<path d="M-12 2 C-14 -9 -7 -15 2 -14 C8 -14 12 -10 12 -6 C6 -8 0 -8 -3 -4 C-6 -1 -8 2 -12 2 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.4"/>';
  g += circle(-2, 2, 3, o.pale ? "#e6d3c4" : SKINB, false, 1.2);
  var eo = o.eyes == null ? 1 : o.eyes;
  if (eo > 0.5) g += circle(6.5, -2, 1.7, INK, false, 0); else g += '<path d="M4.5 -1.5 q2 1.6 4 0" stroke="' + INK + '" stroke-width="1.4" fill="none"/>';
  g += '<path d="M4 -6 l5 -0.6" stroke="' + INK + '" stroke-width="1.3"/><path d="M11.6 -1 l2 3.6 l-2.2 0.4" stroke="' + INK + '" stroke-width="1.3" fill="' + SKINB + '"/>';
  g += o.mouth ? '<ellipse cx="8" cy="6.5" rx="1.8" ry="1.4" fill="' + INK + '"/>' : '<path d="M6 6.5 h4" stroke="' + INK + '" stroke-width="1.3"/>';
  if (fik) g += '<circle cx="7" cy="-2" r="4" fill="none" stroke="' + INK + '" stroke-width="1.3"/><path d="M3 -2 h-5" stroke="' + INK + '" stroke-width="1.1"/><path d="M-7 -8 L-1 -1" stroke="' + ORANGE + '" stroke-width="2.4" stroke-linecap="round"/>';
  if (o.xray) g += '<ellipse cx="-1" cy="-3" rx="9" ry="7" fill="' + (o.brainCol || BRAINC) + '" stroke="' + INK + '" stroke-width="1.2" opacity=".95"/><path d="M-6 -4 q2 -3 4 0 q2 3 4 0 q2 -3 4 0 M-6 0 q3 -2 6 0 q3 2 6 0" stroke="' + INK + '" stroke-width=".8" fill="none" opacity=".6"/>';
  return '<g transform="rotate(' + f(rot) + ')">' + g + '</g>';
}
// o: {who: "zizo"|"fikri", flip, eyes (0 مقفولة، 1 مفتوحة), xray, brain (0..1 قد إيه المخ واخد دم), pool (0..1 الدم متجمع في الرجلين), wide (العروق واسعة)، flow (حركة الدم)، t، coat}
// ── رسم الشخص بشكل حقيقي: أطراف مخروطية، جسم بقميص وبنطلون، جزمة، إيد بصوابع، وش من الجنب ──
function perp(a) { return dir(a + 90); }
function taperPath(a, b, w1, w2) { var ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, n = perp(ang); return "M" + f(a[0] + n[0] * w1 / 2) + " " + f(a[1] + n[1] * w1 / 2) + " L" + f(b[0] + n[0] * w2 / 2) + " " + f(b[1] + n[1] * w2 / 2) + " L" + f(b[0] - n[0] * w2 / 2) + " " + f(b[1] - n[1] * w2 / 2) + " L" + f(a[0] - n[0] * w1 / 2) + " " + f(a[1] - n[1] * w1 / 2) + " Z"; }
// طرف من حتتين (فخد + رجل، أو دراع + ساعد) بخط بره بس، من غير خطوط جوه عند المفصل
function limb2(a, b, c, w1, w2, w3, col) {
  var p1 = taperPath(a, b, w1, w2), p2 = taperPath(b, c, w2, w3), cA = '<circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="' + f(w1 / 2) + '"', cB = '<circle cx="' + f(b[0]) + '" cy="' + f(b[1]) + '" r="' + f(w2 / 2) + '"';
  var ol = ' fill="' + INK + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>', fi = ' fill="' + col + '"/>';
  return '<path d="' + p1 + '"' + ol + '<path d="' + p2 + '"' + ol + cA + ol + cB + ol + '<path d="' + p1 + '"' + fi + '<path d="' + p2 + '"' + fi + cA + fi + cB + fi + '<path d="' + p2 + '" fill="url(#hatch)" opacity=".5"/>';
}
function shoeR(p, a, col) {   // جزمة: a اتجاه مقدمة الرجل
  var g = '<path d="M-5 -6 C2 -9 8 -7 14 -4 C22 -3 27 0 27 4 L27 6 L-6 6 C-8 2 -7 -3 -5 -6 Z" fill="' + (col || "#2b2a2a") + '" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/><path d="M-6 4 H27" stroke="#777" stroke-width="1.6"/>';
  return G(p[0], p[1], 1, g, a);
}
function handR(p, a, skin) {   // إيد: a اتجاه الصوابع
  var g = '<path d="M-2 -4.5 C5 -6 11 -4 13 -1 C14 2 11 5 5 5 C1 5 -2 3 -2 0 Z" fill="' + skin + '" stroke="' + INK + '" stroke-width="1.4"/><path d="M2 -4 C5 -9 9 -9 9 -6" fill="' + skin + '" stroke="' + INK + '" stroke-width="1.3"/><path d="M6 -1 h6 M6 2 h5" stroke="' + INK + '" stroke-width=".8" opacity=".5"/>';
  return G(p[0], p[1], 1, g, a);
}
function headR(o, rot) {   // راس حقيقية من الجنب، الوش ناحية +x
  var fik = o.who === "fikri", sk = o.pale ? "#ead6c6" : SKINB, eo = o.eyes == null ? 1 : o.eyes, g = "";
  g += '<path d="M-10 -7 C-9 -14 -2 -17 4 -16 C10 -15 13 -10 13 -4 L13.5 -1 L16 3 L13.5 4 L13.5 6 C13 7 12.5 8 13 9 C12 11 10 13 6 13 C3 13 1 12 -1 10 C-4 10 -8 8 -10 4 C-12 0 -11 -4 -10 -7 Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/>';
  g += '<path d="M-1 10 C2 9.5 5 10 7.5 9" stroke="' + INK + '" stroke-width=".9" fill="none" opacity=".45"/>';   // خط الفك
  g += '<path d="M-3 -2 C-1 -4 2 -3 2 0 C2 3 0 5 -2 4 C-3 3 -4 1 -3 -2 Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.1"/><path d="M-1.5 -0.5 q1.5 0.5 1 2.5" stroke="' + INK + '" stroke-width=".8" fill="none"/>';   // ودن
  if (eo > 0.5) g += '<path d="M6.5 -3.2 q2.6 -1.6 5 0 q-2.4 1.4 -5 0 Z" fill="#fff" stroke="' + INK + '" stroke-width=".9"/>' + circle(9.6, -3.1, 1.25, "#3a2a20", false, 0);
  else g += '<path d="M6.5 -2.8 q2.6 1.4 5 -0.2" stroke="' + INK + '" stroke-width="1.1" fill="none"/>';
  g += '<path d="M6 -6.5 q3 -1.3 6.5 -0.3" stroke="' + HAIRC + '" stroke-width="1.5" fill="none" stroke-linecap="round"/>';
  g += o.mouth ? '<path d="M11 7 q1.5 1 2.6 0" stroke="' + INK + '" stroke-width="1.1" fill="#7a3a33"/>' : '<path d="M10.5 7 q1.6 0.5 3 -0.2" stroke="#9a5a4a" stroke-width="1.1" fill="none"/>';
  if (fik) g += '<path d="M-11 -2 C-13 -10 -8 -18 1 -18 C6 -19 11 -16 13 -11 L10 -12 L11 -9 L7 -11 L6 -8 L3 -12 L1 -8 L-2 -12 L-3 -7 L-6 -10 L-6 -4 L-9 -7 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/>' +
    '<circle cx="9.5" cy="-3" r="3.6" fill="none" stroke="' + INK + '" stroke-width="1.2"/><path d="M6 -3.3 L-2 -2" stroke="' + INK + '" stroke-width="1"/><path d="M-7 -9 L0 -3" stroke="' + ORANGE + '" stroke-width="2.2" stroke-linecap="round"/><path d="M-7 -9 l-1.4 -1.2" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/>';
  else if (o.who === "nw") {   // شعر كيرلي قصير ودقن خفيفة وشنب
    [[-10, -2], [-10.5, -7.5], [-7.5, -12.5], [-3, -16], [2, -17.5], [7, -16.5], [11, -13]].forEach(function (c) { g += circle(c[0], c[1], 4.4, HAIRC, false, 0.9); });
    g += '<path d="M-1.5 8.5 C2 12.5 8 13.6 12.6 9.6 L13.4 6.2 C11 9.6 6 10.6 2.2 8.4 C1 9 -0.4 8.8 -1.5 8.5 Z" fill="' + HAIRC + '" opacity=".9"/>' + '<path d="M10.6 5.3 q1.8 -1.1 3 0.2" stroke="' + HAIRC + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
  }
  else if (o.who === "z3") {   // شعر قصير واقف لفوق وذقن خفيفة
    g += '<path d="M-11 0 C-13 -8 -9 -15 -3 -17 L-1 -21 L2 -17.5 L5 -21.5 L7 -17 L10.5 -20 L11 -15 L14 -15.5 L12.5 -10 C9 -11.5 4 -11 1 -8.5 C-2 -6 -4 -6 -5 -3 C-6 -1 -8 1 -11 0 Z" fill="#3b2a1e" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/>';
    g += '<path d="M-1 9.5 C2 12.8 8 13.4 12.8 9.8 L13.4 6.4 C11 9.8 6 10.4 2.2 8.6 Z" fill="#3b2a1e" opacity=".35"/><path d="M10.6 5.4 q1.6 -0.6 2.8 0" stroke="#3b2a1e" stroke-width="1" fill="none" opacity=".5"/>';
  }
  else if (o.who === "sq") {   // الراجل الجديد: شعر بني مموّج مرجوع لورا بقُصّة لفوق، ودقن كاملة قصيرة
    g += '<path d="M-11.5 1 C-14 -8 -10 -16 -2 -18.5 C3 -20.5 9 -20 12.5 -16.5 C15 -14 15 -11 13.5 -9.5 C11 -12 7 -12.5 3 -11.5 C0 -10.5 -2.5 -9 -4.5 -6 C-6 -3 -8 0 -11.5 1 Z" fill="#5a3a24" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/>';
    g += '<path d="M-8 -12 q5 -5 12 -5 M-9 -7 q5 -5 13 -6" stroke="#7a5236" stroke-width="1" fill="none" stroke-linecap="round"/>';
    g += '<path d="M-1.5 6 C-1 10 2 13.6 6.5 13.8 C10 13.9 12.8 11.5 13.6 8.6 L13.6 5.6 C12.2 7.6 10 8.4 8 8.2 C5.6 8 4 6.5 2.5 5.6 C1 6.4 0 6.4 -1.5 6 Z" fill="#3b2618" stroke="' + INK + '" stroke-width=".8"/>';
    g += '<path d="M9.8 5.2 C11 4.1 13 4.2 14.2 5.4 C13.2 6.3 11.4 6.4 9.8 5.2 Z" fill="#3b2618"/>';
  }
  else if (o.who === "hm") {   // راجل البيت: شعر أسود قصير متسرّح على الجنب، سوالف، وذقن نابتة
    g += '<path d="M-1.5 7 C0 11.5 3 13.4 6.4 13.3 C10 13.2 12.3 11.4 13.2 8.8 L13.2 6.4 C10.6 9.4 5.6 9.6 1.6 6 Z" fill="#2a2320" opacity=".28"/>';
    g += '<path d="M-11 2 C-14 -6 -11 -14 -4 -17 C3 -20 11 -18 14 -12 C14.6 -10.4 14 -9.4 13 -9 C10 -12 5 -11.4 2 -10 L1.6 -3.6 L-0.6 -3.4 L-1.4 -5.6 C-4 -5 -5.4 -3 -6 0 C-7 2 -9 3 -11 2 Z" fill="#26211f" stroke="' + INK + '" stroke-width="1.1" stroke-linejoin="round"/><path d="M-7 -12 q7 -5 16 -2.6" stroke="#5a504a" stroke-width="1" fill="none" stroke-linecap="round"/>';
  }
  else if (o.who === "old") {   // راجل كبير: شعر أبيض خفيف وشنب أبيض
    g += '<path d="M-11 2 C-13 -4 -12 -9 -9 -12 C-6 -9 -4 -7 -1 -7 L-3 -11 C1 -9 3 -10 4 -12 C1 -15 -6 -15 -9 -12" fill="#e9e4da" stroke="' + INK + '" stroke-width="1.1"/>';
    g += '<path d="M9.4 5 C11 3.4 13.6 3.6 14.8 5.6 C13.6 6.8 11.2 6.8 9.4 5 Z" fill="#f2efe8" stroke="' + INK + '" stroke-width=".7"/><path d="M6 -6.6 q3 -1.4 6.5 -0.4" stroke="#d8d2c6" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
    g += '<path d="M2 -8 q3 1 6 0 M3 2 q2 2 4 1" stroke="' + INK + '" stroke-width=".6" fill="none" opacity=".5"/>';
  }
  else if (o.who === "dr3") {   // شعر رمادي منفوش وشنب أسود تقيل
    [[-11, -1], [-11.5, -7], [-8.5, -12.5], [-4, -16.5], [1.5, -18], [6.5, -17], [10.5, -14]].forEach(function (c) { g += circle(c[0], c[1], 4.6, "#bdb7ac", false, 0.9); });
    g += '<path d="M9.6 5.1 C11 3.6 13.4 3.8 14.6 5.4 C13.6 6.4 11.4 6.6 9.6 5.1 Z" fill="#1f1a17"/><path d="M6 -6.6 q3 -1.4 6.5 -0.4" stroke="#8d877c" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
  }
  else g += '<path d="M-11 0 C-13 -9 -7 -17 2 -17 C8 -17 12 -14 13 -9 C9 -11 4 -11 1 -8 C-2 -6 -4 -6 -5 -3 C-6 -1 -8 1 -11 0 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.2"/>' + '<path d="M13.4 2 C13 6 11 9 7.5 10" stroke="' + INK + '" stroke-width=".6" fill="none" opacity=".35"/>';
  return '<g transform="rotate(' + f(rot) + ')">' + g + '</g>';
}
function person(x, y, s, P, o) {
  o = o || {}; if (!o.who) o.who = "nw"; var nw = o.who === "nw"; if (nw) { o.belt = 0; o.collar = 0; }
  var J = joints(P), fik = o.who === "fikri", sh = o.coat ? COAT : (fik ? FSHIRT : nw ? "#a8434f" : SHIRT), pa = fik ? FPANTS : nw ? "#7d8590" : PANTS, skin = o.pale ? "#ead6c6" : SKINB, g = "";
  var shD = o.coat ? "#dcd8cc" : (fik ? "#357a75" : nw ? "#86333d" : "#44698c"), paD = fik ? "#5a4b3a" : nw ? "#636a74" : "#333e4e";
  if (o.who === "z3") { if (!o.coat) { sh = "#6f8a4a"; shD = "#58703a"; } pa = "#c2a77a"; paD = "#a68c60"; }
  if (o.who === "dr3") { pa = "#4a4f5a"; paD = "#3a3e47"; }
  if (o.who === "sq") { if (!o.coat) { sh = "#7b5c8e"; shD = "#634a74"; } pa = "#3f4b5e"; paD = "#323c4c"; o.belt = 0; o.collar = 1; }
  if (o.who === "hm") { sh = "#7fae9b"; shD = "#658f7e"; pa = "#54648a"; paD = "#42507a"; o.belt = 0; o.collar = 0; nw = true; }
  if (o.who === "old") { sh = "#9a7a52"; shD = "#7f6342"; pa = "#6d6a62"; paD = "#57544d"; o.belt = 0; }
  // دراع ورجل بعيدين (لون أغمق شوية)
  var hm = o.who === "hm", armF = function (S, E_, W, a, b, c, col, sk) { return hm ? limb2(S, E_, W, a - 1, b - 0.5, c - 0.6, sk) + [1, 0].map(function (z) { var at_ = z ? ' fill="' + INK + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' : ' fill="' + col + '"/>'; return '<path d="' + taperPath(S, [lerp(S[0], E_[0], 0.72), lerp(S[1], E_[1], 0.72)], a + 1.6, b + 3) + '"' + at_ + '<circle cx="' + f(S[0]) + '" cy="' + f(S[1]) + '" r="' + f(a / 2 + 0.8) + '"' + at_; }).join("") : limb2(S, E_, W, a, b, c, col); };
  g += armF(J.S, J.E2, J.W2, 10, 8.5, 7, shD, "#e0b08e") + handR(J.W2, P.fa2, o.pale ? "#dcc6b6" : "#e6b896");
  g += limb2(J.H, J.K2, J.A2, 18, 13, 9, paD) + shoeR(J.A2, o.ft2 == null ? P.sh2 - 90 : o.ft2, o.who === "hm" ? "#a5532f" : null);
  // الجسم: من الحوض للكتف، ضهر وصدر
  var ax = dir(P.tr), fw = dir(P.tr + 90), at = function (u, v) { return [J.H[0] + ax[0] * u + fw[0] * v, J.H[1] + ax[1] * u + fw[1] * v]; };
  var BK = [[0, -12], [12, -12], [24, -10], [40, -13], [52, -13], [60, -10]], FR = [[63, 9], [56, 13], [44, 14.5], [30, 12], [16, 11.5], [4, 12], [-3, 8]];
  var tp = BK.concat(FR).map(function (q) { return at(q[0], q[1]); }), d = smoothP(tp.concat([tp[0]])) + " Z";
  g += '<path d="' + d + '" fill="' + sh + '" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  g += '<path d="' + d + '" fill="url(#hatch)" opacity=".35"/>';
  // البنطلون عند الوسط
  var pd = smoothP([at(8, -12.5), at(0, -12.5), at(-6, -9), at(-6, 9), at(0, 12.5), at(8, 12)]);
  g += '<path d="' + pd + ' Z" fill="' + pa + '" stroke="' + INK + '" stroke-width="2"/>';
  if (o.belt !== 0) g += '<path d="M' + f(at(8, -12.6)[0]) + ' ' + f(at(8, -12.6)[1]) + ' L' + f(at(8, 12.2)[0]) + ' ' + f(at(8, 12.2)[1]) + '" stroke="#3a2a20" stroke-width="3.4"/>' + R(at(8, 9)[0] - 2.5, at(8, 9)[1] - 2.5, 5, 5, "#c9b27a", 1);
  else if (o.who !== "hm") g += '<path d="M' + f(at(9, 4)[0]) + ' ' + f(at(9, 4)[1]) + ' l' + f(fw[0] * 10 + ax[0] * 6) + ' ' + f(fw[1] * 10 + ax[1] * 6) + '" stroke="#3a2a20" stroke-width="3" stroke-linecap="round"/>';
  // زراير وياقة
  if (!o.coat && !nw) for (var b = 0; b < 4; b++) g += circle(at(20 + b * 10, 11.5)[0], at(20 + b * 10, 11.5)[1], 1, INK, false, 0);
  var c1 = at(60, 8), c2 = at(54, 13), c3 = at(62, 2);
  g += o.collar === 0 ? '<path d="M' + f(c1[0]) + ' ' + f(c1[1]) + ' L' + f(c2[0]) + ' ' + f(c2[1]) + '" stroke="' + INK + '" stroke-width="1.4" fill="none"/>' : '<path d="M' + f(c3[0]) + ' ' + f(c3[1]) + ' L' + f(c2[0]) + ' ' + f(c2[1]) + ' L' + f(c1[0]) + ' ' + f(c1[1]) + ' Z" fill="' + shD + '" stroke="' + INK + '" stroke-width="1.4"/>';
  if (o.coat) { var s1 = at(58, 4), s2 = at(40, 12), s3 = at(28, 13); g += '<path d="M' + f(s1[0]) + ' ' + f(s1[1]) + ' Q' + f(s2[0]) + ' ' + f(s2[1]) + ' ' + f(s3[0]) + ' ' + f(s3[1]) + '" stroke="#444" stroke-width="2.2" fill="none"/>' + circle(s3[0], s3[1], 3.4, "#999", false, 1.2) + R(at(42, 6)[0] - 4, at(42, 6)[1] - 2, 8, 6, "#5b7fa3", 1); }
  // رقبة وراس
  var n0 = at(60, 1), n1 = add(J.N, P.tr, 2);
  g += '<path d="' + taperPath(n0, n1, 11, 9.5) + '" fill="' + skin + '" stroke="' + INK + '" stroke-width="1.6"/>';
  g += G(J.C[0], J.C[1], 1, headR(o, P.tr + 90 + P.hd));
  // رجل قريبة ودراع قريب
  g += limb2(J.H, J.K1, J.A1, 19, 13.5, 9.5, pa) + shoeR(J.A1, o.ft1 == null ? P.sh1 - 90 : o.ft1, o.who === "hm" ? "#b9623a" : null);
  g += (o.hold || "") + armF(J.S, J.E1, J.W1, 10.5, 9, 7.2, sh, skin) + handR(J.W1, P.fa1, skin);
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * (o.flip ? -1 : 1)) + ' ' + f(s) + ')">' + g + '</g>';
}
function jw(x, y, s, P, name, flip) { var p = joints(P)[name]; return [x + p[0] * s * (flip ? -1 : 1), y + p[1] * s]; }
// الموبايل في الحمام: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom].
// الرسم المشترك: مقطع أمامي للحوض sec() (السطور 2 لـ8)، والحمام room() مع القاعدة wc() والراجل man().
var FY = 930, MS = 2.7, SEATY = FY - 112, HIPW = SEATY - 22;
var CERA = "#f7f6f1", CERAD = "#d5d6d0", WATER = "#8fc3dc", BODYC = "#f2d2bd", FATC = "#f7e2c4", RECT = "#d9897f", LUM = "#f8ddd2", VEIN = "#6d4f94", BONEC = "#f1e9d4", WOODC = "#b98552", GERM = "#7f9c3f", GOLD = "#e0ab35";
function thin(g, k) { return g.replace(/stroke-width="([\d.]+)"/g, function (_, w) { return 'stroke-width="' + f(w * k) + '"'; }); }   // خطوط أرفع للقطات القريبة
function lp(a, b, k) { return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; }
function clipR(x, y, w, h, inner, rx) { var id = "cr" + (++CLIPN); return '<clipPath id="' + id + '"><rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + (rx || 0) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function warnT(x, y, k, t) { return pbub(x, y, k, G(0, 0, 1 + 0.08 * Math.sin(t * 8), shape("M0 -58 L58 44 L-58 44 Z", "#f2c14e", false, 4) + T("!", 0, 32, 74, INK, 900))); }
function sparks(x, y, t, k, n, r) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + 0.4, p = (t * 1.8 + i * 0.37) % 1, c = Math.cos(a), q = Math.sin(a), r0 = r * (0.55 + 0.4 * p); s += op(k * (1 - p * 0.7), P_("M" + f(x + c * r0) + " " + f(y + q * r0) + " l" + f(c * 9 - q * 6) + " " + f(q * 9 + c * 6) + " l" + f(q * 11 + c * 3) + " " + f(-c * 11 + q * 3) + " l" + f(c * 10 - q * 6) + " " + f(q * 10 + c * 6), ORANGE, 5)); } return s; }
function ptag(px, py, x, y, text, col, k, sz) { return k <= 0 ? "" : line(px, py, lerp(px, x, ease(k * 2)), lerp(py, y, ease(k * 2)), INK, 3.4) + circle(px, py, 8, col, false, 2.4) + tag(text, x, y, k - 0.3, col, sz); }   // اسم جزء في كارت بخط إشارة
function clock(x, y, r, min, t, col) {   // ساعة حيطة: min دقايق عدّت، بتتلوّن
  var a = min / 60 * 6.283 - 1.5708, s = circle(x, y, r + 9, "#7c5a3c", false, 3) + circle(x, y, r, "#fbf6ea", false, 2);
  if (min > 0.2) s += '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(x) + ' ' + f(y - r * 0.8) + ' A' + f(r * 0.8) + ' ' + f(r * 0.8) + ' 0 ' + (min > 30 ? 1 : 0) + ' 1 ' + f(x + Math.cos(a) * r * 0.8) + ' ' + f(y + Math.sin(a) * r * 0.8) + ' Z" fill="' + (col || ORANGE) + '" opacity=".45"/>';
  for (var i = 0; i < 12; i++) { var b = i / 12 * 6.283; s += line(x + Math.cos(b) * r * 0.82, y + Math.sin(b) * r * 0.82, x + Math.cos(b) * r * 0.93, y + Math.sin(b) * r * 0.93, INK, r > 60 ? 4 : 2); }
  var h = -2.2 + min / 720 * 6.283, w = r > 60 ? 8 : 3.4;
  return s + line(x, y, x + Math.cos(h) * r * 0.48, y + Math.sin(h) * r * 0.48, INK, w) + line(x, y, x + Math.cos(a) * r * 0.74, y + Math.sin(a) * r * 0.74, INK, w * 0.7) + circle(x, y, w * 0.8, ORANGE, false, 1);
}
// ── الموبايل: شاشة ريلز بتتقلب ──
var REEL = ["#d9775a", "#6a9fb5", "#d9a92f", "#8a78b0", "#7da06a"];
function reel(x, y, w, h, t, sp) { var p = t * (sp || 0.8), i0 = Math.floor(p), fr = ease((p - i0 - 0.55) / 0.45), g = ""; for (var j = 0; j < 2; j++) { var yy = y + (j - fr) * h, c = REEL[(i0 + j) % 5]; g += R(x, yy, w, h, c, 0) + circle(x + w * 0.45, yy + h * 0.4, w * 0.17, SKINB, false, w / 80) + shape("M" + f(x + w * 0.16) + " " + f(yy + h * 0.8) + " C" + f(x + w * 0.16) + " " + f(yy + h * 0.5) + " " + f(x + w * 0.74) + " " + f(yy + h * 0.5) + " " + f(x + w * 0.74) + " " + f(yy + h * 0.8) + " Z", "#f8f2e4", false, w / 80) + G(x + w * 0.88, yy + h * 0.55, w / 260, heart(0, 0, 1, "#fff")) + circle(x + w * 0.88, yy + h * 0.68, w * 0.05, "#fff", false, 0) + R(x + w * 0.08, yy + h * 0.88, w * 0.55, h * 0.025, "#fff", 0, 2); } return clipR(x, y, w, h, g, w * 0.06); }
function phone(x, y, w, t, inner, rot) { var h = w * 2; return G(x, y, 1, R(-w / 2 + 5, -h / 2 + 7, w, h, INK, 0, w * 0.13) + R(-w / 2, -h / 2, w, h, "#2f3338", 3, w * 0.13) + (inner || reel(-w / 2 + w * 0.06, -h / 2 + w * 0.09, w * 0.88, h - w * 0.18, t)) + R(-w * 0.12, -h / 2 + w * 0.12, w * 0.24, w * 0.045, "#17191c", 0, w * 0.02), rot || 0); }
function handPhone(P, t, glow) {   // موبايل في إيد الراجل (وحدات الهيكل)
  var J = joints(P), W = J.W1, d = dir(P.fa1), c = [W[0] + d[0] * 9 + 2, W[1] + d[1] * 9 - 5];
  return (glow ? '<path d="M' + f(c[0] - 2) + ' ' + f(c[1]) + ' L' + f(J.C[0] + 17) + ' ' + f(J.C[1] - 4) + ' L' + f(J.C[0] + 12) + ' ' + f(J.C[1] + 14) + ' Z" fill="#bfe3f5" opacity="' + f(0.45 + 0.2 * Math.sin(t * 9)) + '"/>' : "") + G(c[0], c[1], 1, R(-2.6, -14, 5.2, 27, "#2f3338", 1.3, 2) + R(-2.9, -12, 1.8, 23, mix("#bfe3f5", "#ffd9a8", 0.5 + 0.5 * Math.sin(t * 5)), 0), 16);
}
// ── الراجل ──
function legIK(P, A, A2) { var o = {}; for (var k in P) o[k] = P[k]; function one(Ap) { var d = Math.min(Math.hypot(Ap[0], Ap[1]), LEN.th + LEN.sh - 0.5), a0 = Math.atan2(Ap[1], Ap[0]) * 180 / Math.PI, c = (LEN.th * LEN.th + d * d - LEN.sh * LEN.sh) / (2 * LEN.th * d), al = Math.acos(Math.max(-1, Math.min(1, c))) * 180 / Math.PI, th = a0 - al, K = add([0, 0], th, LEN.th); return [th, Math.atan2(Ap[1] - K[1], Ap[0] - K[0]) * 180 / Math.PI]; } var a = one(A), b = one(A2 || [A[0] - 7, A[1]]); o.th1 = a[0]; o.sh1 = a[1]; o.th2 = b[0]; o.sh2 = b[1]; return o; }
function reachP(P, X, Y, arm) { var o = {}; for (var k in P) o[k] = P[k]; var S = joints(P).S, dx = X - S[0], dy = Y - S[1], d = Math.min(Math.hypot(dx, dy), LEN.ua + LEN.fa - 0.5), a0 = Math.atan2(dy, dx) * 180 / Math.PI, c = (LEN.ua * LEN.ua + d * d - LEN.fa * LEN.fa) / (2 * LEN.ua * d), al = Math.acos(Math.max(-1, Math.min(1, c))) * 180 / Math.PI, ua = a0 + al, E_ = add(S, ua, LEN.ua), fa = Math.atan2(S[1] + Math.sin(a0 * Math.PI / 180) * d - E_[1], S[0] + Math.cos(a0 * Math.PI / 180) * d - E_[0]) * 180 / Math.PI; o["ua" + (arm || 1)] = ua; o["fa" + (arm || 1)] = fa; return o; }
var FEET = (FY - 13 - HIPW) / MS;
var PSCROLL = legIK({ tr: -70, ua1: 62, fa1: -28, ua2: 66, fa2: -20, hd: 22 }, [45, FEET]);
var PSITF = legIK({ tr: -84, ua1: 70, fa1: 8, ua2: 74, fa2: 12, hd: 4 }, [45, FEET]);
var STANDY = FY - 13 - 90 * MS;
function man(x, y, P, o) { o = o || {}; o.who = o.who || "hm"; if (o.ft1 == null && o.flat !== 0) { o.ft1 = 0; o.ft2 = 0; } return person(x, y, o.s || MS, P, o); }
// ── الحمام ──
function room(t, o) {
  o = o || {}; var s = R(-600, -600, 1840, FY + 600, "#efe5cd", 0), g = "";
  for (var y = FY - 416, r = 0; y < FY; y += 52, r++) for (var x = -620 + (r % 2) * 52; x < 1240; x += 104) g += R(x, y, 104, 52, r === 0 ? "#cf8f6d" : "#e8d9c3", 1);
  s += g + R(-600, FY - 428, 1840, 14, "#b9764f", 2);
  s += R(-600, FY, 1840, 700, "#c9bfae", 0) + '<rect x="-600" y="' + FY + '" width="1840" height="700" fill="url(#hatch)" opacity=".3"/>' + line(-600, FY, 1240, FY, INK, 3);
  if (o.shelf !== 0) s += R(410, 330, 190, 14, WOODC, 2.4, 3) + R(430, 268, 34, 62, "#8fb7a8", 2.2, 6) + R(438, 254, 18, 16, "#f8f2e4", 2, 3) + R(478, 284, 44, 46, "#e6b35a", 2.2, 5) + '<path d="M560 330 C556 300 540 290 534 276 M560 330 C560 296 562 284 566 262 M560 330 C566 300 582 296 590 280" stroke="#5f8a4a" stroke-width="7" fill="none" stroke-linecap="round"/>' + R(544, 306, 32, 24, "#b9764f", 2.2, 4);
  if (o.roll !== 0) s += R(500, 640, 12, 30, "#8a8f92", 2, 3) + circle(506, 684, 30, "#fbf8f0", false, 2.4) + circle(506, 684, 9, "#c9a680", false, 2) + R(524, 684, 12, 62 + 4 * Math.sin(t * 2), "#fbf8f0", 2);
  return s;
}
function wc(x) {   // قاعدة من الجنب، الوش لليمين
  var y = FY, s = R(x - 142, y - 318, 78, 178, CERA, 2.8, 12) + R(x - 150, y - 332, 94, 20, CERA, 2.6, 8) + E(x - 103, y - 334, 14, 5, "#a9b0b3", 2) + R(x - 142, y - 156, 70, 60, CERAD, 2.2, 6);
  s += shape("M" + f(x - 74) + " " + y + " L" + f(x + 26) + " " + y + " C" + f(x + 24) + " " + f(y - 34) + " " + f(x + 86) + " " + f(y - 50) + " " + f(x + 92) + " " + f(y - 102) + " L" + f(x - 92) + " " + f(y - 102) + " C" + f(x - 90) + " " + f(y - 60) + " " + f(x - 66) + " " + f(y - 40) + " " + f(x - 74) + " " + y + " Z", CERA, false, 2.8) + '<path d="M' + f(x - 60) + " " + f(y - 30) + " C" + f(x - 50) + " " + f(y - 76) + " " + f(x + 30) + " " + f(y - 60) + " " + f(x + 66) + " " + f(y - 90) + '" stroke="' + CERAD + '" stroke-width="5" fill="none"/>';
  return s + R(x - 96, y - 116, 196, 16, "#fbfaf5", 2.6, 8);
}
function sitScene(x, t, o) { o = o || {}; var P = o.P || PSCROLL; return wc(x) + man(x - 4, HIPW, P, { hold: o.noPhone ? "" : handPhone(P, t, 1), eyes: o.eyes, mouth: o.mouth }); }
// ══ المقطع الأمامي للحوض ══ (0,0) فتحة الشرج، فوق = سالب
// o: seat ("chair"|"wc")، sag (نزول النص)، sw (تورم 0..1)، pool (تجمع الدم)، vessels، glow، zoomed
function mir(inner) { return inner + '<g transform="scale(-1 1)">' + inner + '</g>'; }
function sec(cx, cy, sc, t, o) {
  o = o || {}; var sag = o.sag || 0, sw = clamp(o.sw || 0), flat = o.seat === "chair" ? 1 : 0, by = 70, s = "", hB = 78 - flat * 6;
  if (o.seat === "wc") {   // الحوض السيراميك تحت
    s += shape("M-290 " + (by + 22) + " C-280 300 -120 330 0 330 C120 330 280 300 290 " + (by + 22) + " L232 " + (by + 22) + " C222 240 110 280 0 280 C-110 280 -222 240 -232 " + (by + 22) + " Z", CERA, true, 3);
    s += '<path d="M-172 240 C-110 ' + f(276) + ' 110 276 172 240 Z" fill="' + WATER + '" stroke="' + INK + '" stroke-width="2"/>' + line(-90 + 10 * Math.sin(t * 2), 252, -30 + 10 * Math.sin(t * 2), 252, "#fff", 3);
  }
  var half = "M0 -430 L262 -430 C250 -330 268 -240 282 -120 C292 -20 268 " + f(hB) + " 190 " + f(hB) + " L" + f(flat ? 60 : 120) + " " + f(hB + sag * 0.35) + " C" + f(50 - flat * 20) + " " + f(hB + sag) + " 22 " + f(44 + sag + flat * 16) + " 12 " + f(4 + sag * 0.7) + " L0 " + f(4 + sag * 0.7) + " Z";
  s += mir('<path d="' + half + '" fill="' + BODYC + '"/><path d="' + half.replace(/^M0 -430 L262/, "M262").replace(/ L0 [-\d.]+ Z$/, "") + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>');
  s += mir(shape("M238 -400 C230 -310 250 -230 262 -120 C268 -40 250 50 190 56 C130 58 96 40 74 0 C100 -40 130 -90 150 -170 C176 -250 190 -330 196 -400 Z", FATC, false, 1.6) + '<path d="M236 -300 q-16 12 -30 0 M250 -180 q-24 14 -46 0 M246 -60 q-30 16 -60 0 M216 10 q-30 14 -56 0" stroke="#d9b888" stroke-width="2.4" fill="none"/>');
  // العضم: الحوض وعضمة القعدة
  s += mir(shape("M232 -430 C214 -350 190 -300 168 -250 C158 -210 176 -170 172 -120 C170 -70 162 -30 142 -18 C118 -14 108 -40 112 -80 C116 -120 104 -160 108 -210 C116 -280 150 -340 162 -430 Z", BONEC, true, 2.6) + circle(146, -170, 17, "#e2d6b8", false, 2));
  // عضلة قاع الحوض
  s += mir('<path d="M108 -170 C92 -110 66 -78 38 -64" stroke="' + INK + '" stroke-width="21" fill="none" stroke-linecap="round"/><path d="M108 -170 C92 -110 66 -78 38 -64" stroke="#b9564c" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M100 -140 L88 -148 M82 -108 L70 -116 M60 -84 L52 -94" stroke="#e8a59b" stroke-width="2.4"/>');
  // المستقيم
  var q = sag * 0.6, bul = 13 * sw, wl = "M84 -430 C96 -330 92 -220 60 -150 C44 -118 " + f(42 + bul) + " -96 " + f(40 + bul) + " -60 C" + f(38 + bul) + " -30 32 -10 24 " + f(4 + q) + " L0 " + f(4 + q) + " L0 -430 Z";
  s += mir('<path d="' + wl + '" fill="' + RECT + '"/>') + mir(P_("M84 -430 C96 -330 92 -220 60 -150 C44 -118 " + f(42 + bul) + " -96 " + f(40 + bul) + " -60 C" + f(38 + bul) + " -30 32 -10 24 " + f(4 + q), INK, 2.8));
  s += mir('<path d="M60 -430 C70 -330 68 -230 40 -160 C24 -124 5 -110 3 -70 L3 ' + f(4 + q) + ' L0 ' + f(4 + q) + ' L0 -430 Z" fill="' + LUM + '" stroke="none"/>') + mir(P_("M60 -430 C70 -330 68 -230 40 -160 C24 -124 5 -110 3 -70 L3 " + f(4 + q), "#a8584f", 2));
  s += mir(P_("M52 -300 C36 -296 26 -290 18 -280 M50 -210 C36 -206 26 -200 20 -192", "#c98478", 4));
  // عروق واصلة للوسايد
  var A = [[74, -430], [80, -330], [72, -230], [48, -150], [27, -104], [22, -70]], vs = o.vessels == null ? 1 : o.vessels;
  if (vs > 0) {
    s += mir(op(vs, tube(A, 6 + 5 * sw + 3 * (o.pool || 0), mix("#b8483e", VEIN, 0.35 + 0.5 * sw)) + P_("M79 -340 q12 16 8 34 M70 -226 q14 14 8 34 M52 -158 q14 6 16 24", VEIN, 3.4)));
    var pool = o.pool || 0, inner = ""; for (var i = 0; i < 9; i++) { var p = (t * (0.32 + 0.12 * pool) + i / 9) % 1, c = along(A, p); inner += circle(c[0], c[1], 3.6 + 1.2 * pool, "#e0424b", false, 1); if (pool < 0.4) { c = along(A, 1 - p); inner += circle(c[0] + 7, c[1] + 2, 2.8, "#7d5aa6", false, 1); } } s += mir(op(vs, inner));
  }
  // الوسايد
  var pu = 1 + (0.03 + 0.05 * sw) * Math.sin(t * 5), rx = (11 + 17 * sw) * pu, ry = (25 + 15 * sw) * pu, cc = mix("#d9666a", "#7b3f70", 0.15 + 0.7 * Math.max(sw, (o.pool || 0) * 0.35)), cu = "";
  if (o.glow) cu += '<ellipse cx="' + f(18 + 6 * sw) + '" cy="-58" rx="' + f(rx + 16) + '" ry="' + f(ry + 16) + '" fill="#ffb347" opacity="' + f(o.glow * (0.35 + 0.25 * Math.sin(t * 6))) + '"/>';
  cu += E(17 + 8 * sw, -58 + 8 * sw, rx, ry, cc, 2.4) + P_("M" + f(12 + 4 * sw) + " " + f(-58 - ry * 0.5) + " q" + f(rx * 0.7) + " " + f(ry * 0.25) + " 0 " + f(ry * 0.5) + " q" + f(rx * 0.7) + " " + f(ry * 0.25) + " 0 " + f(ry * 0.5), "#f0a9a4", 2.2);
  if (o.pool) for (var j = 0; j < 7; j++) cu += op(o.pool, circle(17 + 8 * sw + (hash(j) - 0.5) * rx * 1.1, -58 + 8 * sw + (hash(j + 9) - 0.5) * ry * 1.3 + Math.sin(t * 3 + j) * 1.5, 3, "#e0424b", false, 0.8));
  if (sw > 0.75) cu += E(19, 10 + q, 15 * (sw - 0.75) * 4 * pu, 17 * (sw - 0.75) * 4 * pu, cc, 2.4);
  s += mir(cu);
  // القعدة
  if (o.seat === "chair") s += R(-310, by + 6, 620, 34, WOODC, 3, 6) + '<rect x="-310" y="' + (by + 6) + '" width="620" height="34" fill="url(#hatch)" opacity=".5"/>' + R(-280, by + 40, 34, 190, WOODC, 3) + R(246, by + 40, 34, 190, WOODC, 3);
  if (o.seat === "wc") s += mir(R(112, by + 5, 196, 34, "#fdfcf8", 3, 17));
  return G(cx, cy, sc, s);
}
function supp(cx, cy, sc, t, xs, k) { var s = ""; xs.forEach(function (x, i) { var b = 8 * Math.sin(t * 5 + i); s += arrow(x, 225 + b, x, 125 + b, OLIVE, 13, ease((k - i * 0.12) / 0.4)); }); return G(cx, cy, sc, s); }
function lens(cx, cy, r, k, inner) { return inset(cx, cy, r, inner, k); }

// ══════════ المشاهد ══════════
// 0
shot(0, camMove([310, 610, 1.0], [330, 640, 1.3]), function (u, d, t) {
  var h = ease((u - cue(0, "بتأذي") + 0.2) / 0.4), s = room(t) + clock(150, 330, 58, 4 + u * 2, t) + sitScene(270, t);
  if (h > 0) s += op(h * (0.55 + 0.35 * Math.sin(t * 8)), '<circle cx="262" cy="' + f(HIPW + 4) + '" r="66" fill="url(#glowO)"/>') + op(h, ring(262, HIPW + 4, 48 + 4 * Math.sin(t * 8), t, 1));
  return s + warnT(478, 470, (u - 0.1) / 0.4, t);
});
// 1
shot(1, camMove([320, 580, 1.0], [320, 580, 1.04]), function (u, d, t) {
  var a = cue(1, "تفتح"), b = cue(1, "وفجأة"), m = u < a ? 5 * ease((u - 0.4) / 0.8) : lerp(5, 30, ease((u - a) / (b - a + 0.4)));
  var s = paper() + clock(320, 380, 165, m, t, m > 12 ? ORANGE : OLIVE) + nb(ar(Math.round(m)) + (m > 10.5 ? " دقيقة" : " دقايق"), 320, 640, 1, 32);
  s += phone(170, 880, 128, t * (u > a ? 1.7 : 0.6)) + G(450, 985, 1, person(0, -60, 2.0, PSCROLL, { who: "hm", hold: handPhone(PSCROLL, t, 1), ft1: 0, ft2: 0 }));
  if (u > b) s += sparks(320, 380, t, ease((u - b) / 0.3), 10, 250);
  return s;
});
// 2
shot(2, camMove([300, 640, 1.1], [300, 660, 1.2]), function (u, d, t) {
  var k = (u - cue(2, "جوه") + 0.15) / 0.4, s = room(t, { shelf: 0, roll: 0 }) + op(ease(k), line(196, HIPW + 6, 400, 440, INK, 4, ' stroke-dasharray="9 7"')) + sitScene(200, t);
  s += op(ease(k), '<circle cx="196" cy="' + f(HIPW + 6) + '" r="32" fill="#fff" fill-opacity=".25" stroke="' + INK + '" stroke-width="4"/>');
  s += lens(425, 445, 128, k, R(-140, -140, 280, 280, "#f8f2e4", 0) + sec(0, 50, 0.42, t, { sag: 10 }));
  return s + qMark(190, 330, k - 0.6, t, 0.9);
});
// 3
shot(3, camMove([320, 570, 1.0], [320, 570, 1.06]), function (u, d, t) {
  var s = paper() + sec(320, 635, 0.86, t, { seat: "chair", vessels: 0.5 }) + supp(320, 635, 0.86, t, [-200, -100, 0, 100, 200], (u - cue(3, "بيسند") + 0.1) / 1);
  return s + tag("كرسي عادي", 320, 180, u / 0.4 + 0.05, BLUE, 40) + tag("كله مسنود", 320, 930, (u - cue(3, "كله")) / 0.4, OLIVE, 42);
});
// 4
shot(4, camMove([320, 570, 1.0], [320, 600, 1.12]), function (u, d, t) {
  var a = cue(4, "مفتوحة"), b = cue(4, "متعلقة"), sg = 26 * ease((u - a) / 1.4) + 2 * Math.sin(t * 3), s = paper() + sec(320, 612, 0.86, t, { seat: "wc", sag: sg, vessels: 0.5 }) + supp(320, 612, 0.86, t, [-210, 210], (u - 0.3) / 0.6);
  s += op(ease((u - a) / 0.4), P_("M226 690 V734 M414 690 V734 M232 714 H408", ORANGE, 4, ' stroke-dasharray="9 7"'));
  s += tag("مفتوحة من النص", 320, 945, (u - a - 0.2) / 0.4, ORANGE, 38);
  if (u > b) for (var i = 0; i < 3; i++) s += arrow(276 + i * 44, 760 + 6 * Math.sin(t * 6), 276 + i * 44, 812 + 6 * Math.sin(t * 6), ORANGE, 7, ease((u - b - i * 0.1) / 0.3));
  return s + tag("قاعدة الحمام", 320, 190, u / 0.4 + 0.05, BLUE, 40);
});
// 5
shot(5, camMove([320, 540, 1.0], [320, 560, 1.12]), function (u, d, t) {
  var a = cue(5, "وسايد"), b = cue(5, "أوعية"), c = cue(5, "بتساعدك"), s = paper() + sec(320, 730, 1.5, t, { glow: ease((u - a) / 0.4) });
  s += ptag(320, 400, 320, 270, "المستقيم", OLIVE, (u - 0.4) / 0.6, 34) + ptag(296, 648, 150, 540, "وسايد", ORANGE, (u - a) / 0.6, 38) + ptag(408, 465, 470, 545, "أوعية دموية", VEIN, (u - b) / 0.6, 27);
  if (u > c) { var z = 10 * Math.abs(Math.sin(t * 3)); s += arrow(190, 645, 262 + z, 645, OLIVE, 11, ease((u - c) / 0.4)) + arrow(450, 645, 378 - z, 645, OLIVE, 11, ease((u - c) / 0.4)); }
  return s + tag("بتساعدك تتحكم", 320, 940, (u - c - 0.2) / 0.4, OLIVE, 40);
});
// 6
shot(6, camMove([320, 570, 1.08], [320, 600, 1.16]), function (u, d, t) {
  var a = cue(6, "الدم"), p = ease((u - 0.8) / (d - 1.2)), s = paper() + sec(320, 730, 1.5, t, { pool: p, sw: 0.18 * p });
  for (var i = 0; i < 2; i++) s += arrow(i ? 500 : 140, 420 + 10 * Math.sin(t * 5), i ? 500 : 140, 560 + 10 * Math.sin(t * 5), "#b8483e", 13, ease((u - a) / 0.5));
  return s + clock(500, 260, 72, lerp(5, 25, ease(u / d)), t) + tag("الدم بيتجمع", 320, 935, (u - a - 0.5) / 0.4, ORANGE, 42);
});
// 7
shot(7, camMove([320, 580, 1.12], [320, 600, 1.2]), function (u, d, t) {
  var c = cue(7, "وإنت"), st = 0.18; for (var i = 0; i < 4; i++) st += 0.17 * ease((u - 0.15 - i * c / 4.2) / 0.3);
  var s = paper() + sec(320, 700, 1.5, t, { pool: 1, sw: Math.min(st, 0.74) });
  if (u > c - 0.2) s += lens(452, 330, 128, (u - c + 0.2) / 0.4, R(-140, -140, 280, 280, "#dceaf0", 0) + G(-108, 212, 1, person(0, 0, 2.7, PSCROLL, { who: "hm", hold: handPhone(PSCROLL, t, 1) })));
  return s + tag("بتتنفخ…", 170, 920, (u - 0.2) / 0.4, ORANGE, 42);
});
// 8
shot(8, camMove([320, 590, 1.18], [320, 560, 1.02]), function (u, d, t) {
  var n = cue(8, "البواسير"), s = paper() + sec(320, 700, 1.5, t, { pool: 1, sw: 0.74 + 0.26 * ease(u / 0.8), glow: 1 });
  s += sparks(320, 640, t, ease((u - 0.4) / 0.4), 10, 170);
  return s + op(ease((u - n) / 0.3), line(370, 640, 440, 330, INK, 3)) + nb("البواسير", 400, 290, (u - n + 0.1) / 0.4, 46);
});
// 9
function dropD(x, y, s) { return dropS(x, y, s, "#c8323a"); }
shot(9, camMove([320, 570, 1.0], [320, 570, 1.05]), function (u, d, t) {
  var P = legIK({ tr: -78, ua1: 0, fa1: 0, ua2: 60, fa2: 20, hd: 14 }, [6, 87], [-10, 87]); P = reachP(P, -15, -6, 1);
  var w = 2 * Math.sin(t * 16), s = room(t, { shelf: 0, roll: 0 }) + man(170 + w, FY - 13 - 87 * MS, P, { eyes: 0, mouth: 1 }) + op(0.6 + 0.3 * Math.sin(t * 8), '<circle cx="' + f(140) + '" cy="' + f(FY - 13 - 85 * MS) + '" r="60" fill="url(#glowO)"/>');
  [["وجع", "بوجع"], ["هرش", "وهرش،"], ["نقط دم", "نقط"]].forEach(function (q, i) {
    var k = (u - cue(9, q[1]) + 0.1) / 0.4, ic = i === 0 ? shape("M10 -44 L-24 8 L-2 8 L-12 46 L26 -10 L2 -10 Z", GOLD, false, 3) : i === 1 ? P_("M-34 -26 q10 14 0 28 q-10 14 0 28 M-10 -30 q10 14 0 28 q-10 14 0 28 M14 -26 q10 14 0 28 q-10 14 0 28", ORANGE, 7) : dropD(-16, -4 + 8 * Math.sin(t * 4), 0.8) + dropD(20, 14 + 8 * Math.sin(t * 4 + 1), 0.6);
    s += pbub(470, 290 + i * 210, k, card(-130, -85, 260, 170) + G(-70, 0, 1, ic, i === 0 ? 5 * Math.sin(t * 9) : 0) + T(q[0], 48, 14, i === 2 ? 38 : 44, INK, 900));
  });
  return s;
});
// 10
function pIcon(x, y, s, col) { return G(x, y, s, circle(0, -44, 13, col, false, 2) + shape("M-19 0 L-16 -24 C-14 -31 14 -31 16 -24 L19 0 Z", col, false, 2)); }
shot(10, camMove([320, 560, 1.08], [320, 570, 1.0]), function (u, d, t) {
  var a = cue(10, "سألت"), n = Math.round(125 * ease((u - 1.2) / (a + 0.6 - 0.6))), s = paper();
  for (var i = 0; i < n; i++) s += pIcon(68 + (i % 14) * 38.8, 455 + Math.floor(i / 14) * 58 + 2 * Math.sin(t * 4 + i), 0.82, i % 3 ? "#8fa7c4" : "#e0a56e");
  s += nb("٢٠٢٥", 180, 220, (u - 0.4) / 0.4, 40) + tag("دراسة أمريكية", 440, 218, (u - cue(10, "دراسة")) / 0.4, BLUE, 32);
  s += tag(ar(n) + " شخص", 320, 330, (u - 1.2) / 0.3, INK, 44);
  return s + phone(320, 985, 38, t, null, 8 * Math.sin(t * 3));
});
// 11
shot(11, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var a = cue(11, "أعلى"), k1 = ease((u - 0.2) / 0.7), k2 = ease((u - 0.2) / 0.7) + 0.46 * ease((u - a) / 0.8), H = 330, by = 850, s = paper();
  s += line(80, by, 570, by, INK, 4) + R(130, by - H * k1, 150, H * k1, "#9db58a", 3, 5) + R(360, by - H * k2, 150, H * k2, "#c4532c", 3, 5) + '<rect x="360" y="' + f(by - H * k2) + '" width="150" height="' + f(H * k2) + '" fill="url(#hatch)" opacity=".4"/>';
  s += line(110, by - H, 560, by - H, INK, 3, ' stroke-dasharray="10 8"') + T("من غيره", 205, by + 50, 36, INK, 900) + T("بالموبايل", 435, by + 50, 36, INK, 900) + phone(435, by - 110, 74, t);
  s += tag("احتمال البواسير", 320, 200, u / 0.4 + 0.02, BLUE, 38) + nb("+٤٦٪", 435, 312 + 5 * Math.sin(t * 5), (u - a - 0.3) / 0.4, 46);
  return s;
});
// 12
function grid100(x, y, n, col, k) { var s = ""; for (var i = 0; i < 100; i++) { var on = i < n * k; s += circle(x + (i % 10) * 25, y - Math.floor(i / 10) * 32, 10, on ? col : "#ded3ba", false, 1.8); } return s; }
shot(12, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var b = cue(12, "مقابل"), s = paper(), k = ease((u - 0.2) / 1.2), j = ease((u - b) / 0.9);
  s += tag("أكتر من ٥ دقايق", 320, 200, u / 0.4 + 0.02, BLUE, 38) + line(320, 280, 320, 940, INK, 2, ' stroke-dasharray="8 8"');
  s += phone(478, 345, 52, t) + grid100(366, 740, 37, ORANGE, k) + nb(ar(Math.round(37 * k)) + "٪", 478, 830, u / 0.4 + 0.1, 40) + T("بالموبايل", 478, 920, 36, INK, 900);
  s += phone(165, 345, 52, t) + crossMark(165, 345, 0.8, 1) + grid100(52, 740, 7, OLIVE, j) + nb(ar(Math.round(7 * j)) + "٪", 165, 830, (u - b) / 0.4, 40) + T("من غيره", 165, 920, 36, INK, 900);
  return s;
});
// 13
shot(13, camMove([320, 560, 1.0], [320, 540, 1.1]), function (u, d, t) {
  var c = cue(13, "بينسيك"), s = paper(), k = ease((u - c + 0.7) / 0.5), scr = R(-95, -198, 190, 396, "#22303a", 0, 10);
  if (k > 0) { for (var i = 0; i < 4; i++) scr += '<circle r="' + f(((t * 60 + i * 25) % 100)) + '" fill="none" stroke="#8fc3dc" stroke-width="3" opacity=".7"/>'; } else scr = null;
  s += phone(320, 560, 216, t, scr, 2 * Math.sin(t * 2));
  if (k > 0) for (var j = 0; j < 6; j++) { var p = (t * 0.45 + j / 6) % 1, a = j * 1.047 + p * 2.4, r = 330 * (1 - p); s += op(k, clock(320 + Math.cos(a) * r, 560 + Math.sin(a) * r * 1.1, Math.max(3, 52 * (1 - p * 0.85)), 5 + p * 40, t)); }
  if (k < 1) s += op(1 - k, tag("مش الموبايل نفسه", 320, 235, (u - cue(13, "مش")) / 0.4, OLIVE, 38));
  return s + tag("بينسيك الوقت!", 320, 930, (u - c) / 0.4, ORANGE, 46);
});
// 14: مقطع الفخد على حرف القاعدة
shot(14, camMove([320, 570, 1.0], [340, 590, 1.14]), function (u, d, t) {
  var a = cue(14, "بيضغط"), n = cue(14, "أعصاب"), k = ease((u - a) / 0.6), pr = (22 + 4 * Math.sin(t * 5)) * k, X = 330, s = paper();
  s += R(-100, 330, 190, 60, "#7fae9b", 0) ;
  var th = "M-60 330 C120 300 330 330 470 360 C560 380 580 440 566 520 L560 1150 L420 1150 C436 760 430 660 410 610 C392 " + f(606 - pr * 0.3) + " 370 " + f(606 - pr) + " " + X + " " + f(606 - pr) + " C290 " + f(606 - pr) + " 270 626 220 628 C100 640 0 640 -60 640 Z";
  s = paper() + shape("M-60 640 L-60 1100 L240 1100 C300 1000 372 860 380 676 L-60 676 Z", CERA, true, 3) + shape(th, BODYC, false, 3) + '<path d="' + th + '" fill="url(#hatch)" opacity=".15"/>';
  s += shape("M-60 420 C120 410 300 420 440 430 C480 410 520 430 516 470 C512 500 500 510 500 540 L496 1150 L452 1150 L450 540 C440 500 420 486 400 476 C260 466 100 466 -60 470 Z", BONEC, true, 2.6);
  var N = [[-60, 560], [120, 562], [240, 566], [X, 568 - pr * 0.9], [410, 560], [446, 620], [440, 760], [440, 1150]];
  s += tube(N, 13, "#f0c64a");
  for (var i = 0; i < 9; i++) { var p = (t * 0.4 + i / 9) % 1, q = along(N, p); if (p < 0.5 || k < 0.4) s += circle(q[0], q[1], 7, "#fff6c9", false, 2); }
  s += R(-60, 634 - pr * 0.2, 440, 44, "#fdfcf8", 3, 21);
  s += arrow(X - 60, 830, X - 60, 712, ORANGE, 14, k) + sparks(X, 568, t, k, 8, 76);
  s += ptag(150, 563, 150, 790, "العصب", "#a87c12", (u - n + 0.3) / 0.6, 42) + ptag(190, 440, 190, 270, "عضمة الفخد", GREY, (u - 0.3) / 0.6, 30);
  return s + ptag(368, 658, 262, 925, "حرف القاعدة", BLUE, (u - cue(14, "حرف")) / 0.6, 34);
});
// 15
shot(15, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var b = cue(15, "ولو"), c = cue(15, "ممكن"), s = room(t, { roll: 0, shelf: 0 }), k = ease((u - b) / 0.5);
  if (k < 0.5) { var J = joints(PSCROLL); s += sitScene(230, t) + sparks(226 + (J.K1[0] + J.A1[0]) / 2 * MS, HIPW + (J.K1[1] + J.A1[1]) / 2 * MS, t, ease(u / 0.4), 9, 96) + tag("بتنمّل", 500, 560, (u - cue(15, "بتنمّل") + 0.1) / 0.4, ORANGE, 42); }
  else {
    var f_ = ease((u - c + 0.2) / 0.6), wob = Math.sin(t * 9) * 4 * (1 - f_), P = lerpPose({ tr: -84 + wob, th1: 84, sh1: 98, th2: 100, sh2: 104, ua1: 20, fa1: -20, ua2: 170, fa2: 200, hd: 8 }, { tr: -52, th1: 60, sh1: 128, th2: 118, sh2: 150, ua1: -38, fa1: -58, ua2: -160, fa2: -140, hd: -14 }, f_), JJ = joints(P);
    s += wc(170) + man(330 + 30 * f_, FY - 13 - JJ.A1[1] * MS, P, { mouth: 1, ft1: 10 * f_, ft2: 50 * f_ }) + sparks(330 + JJ.K1[0] * MS, FY - 90, t, 1, 8, 80);
    s += warnT(530, 330, (u - c) / 0.4, t);
  }
  return s;
});
// 16: الموبايل على رف بره
function doorBg(t) {
  var s = R(-600, -600, 1840, FY + 600, "#d9dfd0", 0) + '<rect x="-600" y="-600" width="1840" height="1530" fill="url(#grid)" opacity=".5"/>' + R(-600, FY - 26, 1840, 26, "#f8f2e4", 2.4) + R(-600, FY, 1840, 700, "#c79a68", 0) + '<rect x="-600" y="' + FY + '" width="1840" height="700" fill="url(#hatch)" opacity=".35"/>' + line(-600, FY, 1240, FY, INK, 3);
  s += R(376, 230, 260, 700, WOODC, 3) + clipR(396, 250, 220, 680, R(396, 250, 220, 680, "#efe5cd", 0) + R(396, 560, 220, 370, "#e8d9c3", 2) + G(150, 100, 0.86, wc(410)), 0) + R(396, 250, 220, 680, "none", 3);
  return s + R(616, 236, 60, 694, "#cda06c", 3) + circle(628, 610, 9, GOLD, false, 2) + tag("WC", 506, 190, 1, BLUE, 32);
}
shot(16, camMove([320, 580, 1.0], [310, 600, 1.08]), function (u, d, t) {
  var a = cue(16, "بره") - 0.1, k = ease((u - 0.5) / (a - 0.6)), X = 250, Y = STANDY, s = doorBg(t) + R(40, 640, 180, 18, WOODC, 2.6, 4) + P_("M62 658 L62 710 L100 658 M198 658 L198 710 L160 658", INK, 4);
  var hx = lerp(-36, -34, k), hy = lerp(-82, -21, k), P = reachP({ tr: -88, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 80, fa1: 80, ua2: 92, fa2: 96, hd: 6 }, -hx, hy, 1), done = u > a;
  if (done) P = lerpPose(P, { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 92, fa1: 80, ua2: 92, fa2: 96, hd: 0 }, ease((u - a) / 0.4));
  s += man(X, Y, P, { flip: 1, hold: done ? "" : handPhone(P, t, 0) });
  if (done) s += phone(130, 596, 42, t, R(-18, -36, 36, 72, "#22303a", 0, 3)) + T("z", 170 + 6 * Math.sin(t * 2), 530, 40, BLUE, 900) + T("z", 196 + 6 * Math.sin(t * 2), 490, 28, BLUE, 900) + check(130, 420, (u - a - 0.2) / 0.4);
  return s;
});
// 17
shot(17, camMove([320, 590, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var b = cue(17, "ولو"), g = cue(17, "قوم"), k = ease((u - g) / 0.6), s = room(t, { shelf: 0 }) + wc(200), left = 5 * clamp((u - 0.4) / (b - 0.4));
  var JS = joints(PSITF), P = lerpPose(PSITF, { tr: -90, th1: 91, sh1: 90, th2: 86, sh2: 90, ua1: 92, fa1: 80, ua2: 92, fa2: 96, hd: 0 }, k);
  s += man(lerp(196, 318, k), FY - 13 - joints(P).A1[1] * MS, P, {}) + clock(490, 345, 96, left, t, left > 4.9 ? ORANGE : OLIVE) + nb(ar(Math.floor(left)) + " دقايق", 490, 498, u / 0.4, 28);
  if (u > g) s += arrow(110, 640, 110, 470, OLIVE, 14, ease((u - g) / 0.4));
  return s + tag("مفيش نتيجة؟ قوم", 240, 180, (u - b) / 0.4, OLIVE, 32);
});
// 18
shot(18, camMove([320, 600, 1.0], [320, 620, 1.08]), function (u, d, t) {
  var by = 860, s = paper() + R(-600, by, 1840, 600, "#c79a68", 0) + '<rect x="-600" y="' + by + '" width="1840" height="600" fill="url(#hatch)" opacity=".35"/>' + line(-600, by, 1240, by, INK, 3), lv = ease((u - 0.1) / 1.2), b = cue(18, "خضار"), wv = 5 * Math.sin(t * 5);
  if (lv < 0.98) s += R(134, 180, 16, by - 200, WATER, 1.6, 8);
  s += '<path d="M' + f(lerp(92, 72, lv)) + ' ' + f(by - 10 - 250 * lv + wv) + ' Q142 ' + f(by - 10 - 250 * lv - wv) + ' ' + f(lerp(192, 212, lv)) + ' ' + f(by - 10 - 250 * lv + wv) + ' L190 ' + (by - 8) + ' L94 ' + (by - 8) + ' Z" fill="' + WATER + '" stroke="' + INK + '" stroke-width="2"/>' + P_("M66 " + (by - 310) + " L90 " + (by - 3) + " L194 " + (by - 3) + " L218 " + (by - 310), INK, 5);
  for (var i = 0; i < 5; i++) { var p = (t * 0.6 + i / 5) % 1; s += op(lv * (1 - p), circle(104 + i * 19, by - 20 - 210 * p * lv, 5, "#e6f4fa", false, 1.4)); }
  var fd = function (i, y) { var k = clamp((u - b - i * 0.16) / 0.35), q = k * k; return k <= 0 ? -400 : lerp(150, y, q) - (k >= 1 ? Math.abs(Math.sin(t * 2.4 + i)) * 4 : 0); };
  s += G(500, fd(2, by - 172), 1, '<path d="M0 60 C-10 30 -50 34 -64 4 C-90 -10 -70 -50 -44 -46 C-40 -80 20 -86 32 -56 C66 -64 84 -24 60 -4 C54 30 14 30 0 60 Z" fill="#6f9a3e" stroke="' + INK + '" stroke-width="3"/><path d="M0 60 C0 30 0 0 -2 -40 M0 26 L-34 -8 M0 20 L32 -10" stroke="#cfe0a0" stroke-width="5" fill="none"/>');
  s += G(360, fd(3, by - 164), 1, shape("M-6 66 C-30 20 -26 -20 -22 -50 L22 -50 C28 -20 22 30 -6 66 Z", "#e07a2e", true, 3) + P_("M-6 -50 q-20 -30 -26 -56 M0 -50 q0 -36 4 -62 M6 -50 q18 -24 30 -48", "#6f9a3e", 9), 24);
  s += G(320, fd(0, by - 98), 1, circle(0, 0, 46, "#c8463a", true, 3) + P_("M0 -40 l-18 -8 M0 -40 l18 -8 M0 -40 v-16", "#5f8a4a", 7)) + G(424, fd(1, by - 104), 1, circle(0, 0, 50, "#e9983a", true, 3) + circle(0, -34, 5, "#5f8a4a", false, 1.6)) + G(530, fd(4, by - 96), 1, circle(0, 0, 44, "#8fb04f", true, 3) + P_("M0 -36 q4 -18 18 -24", "#6b4a2e", 6));
  s += shape("M262 " + (by - 74) + " H588 C580 " + (by - 10) + " 500 " + (by - 4) + " 425 " + (by - 4) + " C350 " + (by - 4) + " 270 " + (by - 10) + " 262 " + (by - 74) + " Z", "#f8f2e4", true, 3);
  return s + tag("أسهل بكتير", 400, 330, (u - cue(18, "أسهل")) / 0.4, OLIVE, 40);
});
// 19
shot(19, camMove([320, 580, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var a = cue(19, "متقولش"), c = cue(19, "اكشف"), s;
  if (u < c - 0.1) {
    s = paper() + dropD(320, 420 + 10 * Math.sin(t * 5), 4.2 * pop(u / 0.4 + 0.1)) + circle(400, 330, 0.1, INK, false, 0);
    return s + tag("بواسير وخلاص", 320, 750, (u - a) / 0.4, INK, 46) + crossMark(320, 890, 2, (u - a - 0.6) / 0.35);
  }
  s = R(-600, -600, 1840, FY + 600, "#dfe6e0", 0) + R(-600, FY, 1840, 700, "#c9bfae", 0) + line(-600, FY, 1240, FY, INK, 3) + R(70, 260, 170, 200, "#fbf6ea", 3) + clipR(76, 266, 158, 188, sec(155, 385, 0.27, t, {})) ;
  s += R(400, 260, 150, 120, "#cfe3ea", 3) + line(475, 260, 475, 380, INK, 3);
  var st = function (x) { return R(x - 52, HIPW + 34, 104, 16, WOODC, 2.6, 4) + line(x - 40, HIPW + 50, x - 46, FY, INK, 7) + line(x + 40, HIPW + 50, x + 46, FY, INK, 7); };
  var DP = lerpPose(PSITF, reachP(PSITF, 46, -24, 1), 1), nod = 4 * Math.sin(t * 4); DP = reachP(DP, 44 + 3 * Math.sin(t * 11), -27, 1); DP.hd = 10 + nod;
  var MP = reachP(PSITF, 36, -36, 1); MP.hd = 4 - nod;
  s += st(120) + man(116, HIPW, MP, {}) + st(520) + person(524, HIPW, MS, DP, { who: "dr3", coat: 1, flip: 1, mouth: Math.sin(t * 10) > 0 ? 1 : 0, ft1: 0, ft2: 0 });
  s += R(238, HIPW - 66, 170, 16, WOODC, 3, 4) + R(314, HIPW - 50, 18, FY - HIPW + 50, WOODC, 3) + R(340, HIPW - 74, 58, 8, "#fbf8f0", 2);
  return s + tag("اكشف", 320, 200, (u - c) / 0.4, BLUE, 46);
});
// 20
function germ(x, y, s, t, i) { var g = ""; for (var j = 0; j < 8; j++) { var a = j * 0.785 + Math.sin(t * 3 + i) * 0.2; g += line(Math.cos(a) * 14, Math.sin(a) * 10, Math.cos(a) * 24, Math.sin(a) * 18, "#56702a", 3); } return G(x, y, s, g + E(0, 0, 18, 13, GERM, 2.4) + circle(-6, -3, 2.6, INK, false, 0) + circle(6, -3, 2.6, INK, false, 0) + P_("M-5 5 q5 4 10 0", INK, 2), 20 * Math.sin(t * 2 + i)); }
shot(20, camMove([320, 580, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var a = cue(20, "ولقت"), b = cue(20, "بكتيريا"), s = paper(), pos = [[140, 440], [320, 440], [500, 440], [140, 730], [320, 730], [500, 730]], fnd = ease((u - a) / 0.5);
  pos.forEach(function (p, i) { var k = pop((u - 0.9 - i * 0.18) / 0.4), bad = i === 4; if (k <= 0) return; if (bad && fnd > 0) s += R(p[0] - 74, p[1] - 132, 148, 264, "#f3b08e", 0, 20); s += G(p[0], p[1], k, phone(0, 0, 112, t + i, bad && fnd > 0 ? R(-50, -101, 100, 202, mix("#6a9fb5", "#d7dfb0", fnd), 0, 6) : null)); });
  if (fnd > 0) for (var i = 0; i < 7; i++) s += op(fnd, germ([292, 346, 316, 290, 350, 312, 344][i] + 5 * Math.sin(t * 2 + i), 654 + i * 25, 0.9, t, i));
  var sc = clamp((u - 2) / (a - 2)), ph = sc * 5, i0 = Math.min(4, Math.floor(ph)), kk = ease(ph - i0), ord = [0, 1, 2, 5, 3, 4], q = u > a ? pos[4] : lp(pos[ord[i0]], pos[ord[i0 + 1]], kk);
  if (u > 1.9) s += G(q[0], q[1], 1, circle(0, 0, 96, "rgba(210,235,245,.22)", false, 0) + '<circle r="96" fill="none" stroke="' + INK + '" stroke-width="17"/><circle r="96" fill="none" stroke="#c9b27a" stroke-width="11"/>' + line(70, 70, 140, 146, INK, 26) + line(74, 74, 138, 144, WOODC, 19));
  s += tag("دراسة في بريطانيا", 320, 220, (u - cue(20, "دراسة")) / 0.4, BLUE, 38) + nb("١ من كل ٦", 200, 960, (u - cue(20, "واحد")) / 0.4, 40);
  return s + tag("بكتيريا", 490, 960, (u - b) / 0.4, GERM, 40);
});
// 21
shot(21, camMove([320, 620, 1.05], [330, 620, 1.14]), function (u, d, t) {
  var s = room(t, { roll: 0, shelf: 0 }), bx = 440, by = 690;
  s += R(370, 270, 170, 220, "#cfe3ea", 4, 14) + line(400, 330, 450, 290, "#fff", 6) + shape("M" + (bx - 100) + " " + by + " H" + (bx + 130) + " C" + (bx + 120) + " " + (by + 74) + " " + (bx + 60) + " " + (by + 84) + " " + (bx + 40) + " " + (by + 84) + " L" + (bx + 34) + " " + FY + " H" + (bx - 14) + " L" + (bx - 20) + " " + (by + 84) + " C" + (bx - 50) + " " + (by + 80) + " " + (bx - 94) + " " + (by + 60) + " " + (bx - 100) + " " + by + " Z", CERA, true, 3);
  s += P_("M" + (bx + 90) + " " + by + " V" + (by - 96) + " Q" + (bx + 90) + " " + (by - 124) + " " + (bx + 50) + " " + (by - 124) + " H" + (bx - 6) + " V" + (by - 104), INK, 21) + P_("M" + (bx + 90) + " " + by + " V" + (by - 96) + " Q" + (bx + 90) + " " + (by - 124) + " " + (bx + 50) + " " + (by - 124) + " H" + (bx - 6) + " V" + (by - 104), "#b9c0c4", 15);
  s += R(bx - 13, by - 102, 14, 104, WATER, 1.6, 6); for (var i = 0; i < 4; i++) s += line(bx - 6, by - 90 + ((t * 160 + i * 26) % 90), bx - 6, by - 78 + ((t * 160 + i * 26) % 90), "#fff", 3);
  var X = 285, r = 3 * Math.sin(t * 12), P = reachP(reachP({ tr: -80, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 0, fa1: 0, ua2: 0, fa2: 0, hd: 16 }, (bx - 26 - X) / MS + r, (by - 52 - STANDY) / MS, 1), (bx - 26 - X) / MS - r, (by - 46 - STANDY) / MS, 2);
  s += man(X, STANDY, P, {}); for (var j = 0; j < 9; j++) { var p = (t * 0.5 + j / 9) % 1; s += op(1 - p, circle(bx - 26 + (hash(j) - 0.5) * 90, by - 46 - p * 150, 8 + 8 * hash(j + 3), "#f4fafc", false, 1.8)); }
  return s + sparkle(bx - 10, by - 60, t, ease((u - cue(21, "نضيف")) / 0.3), 6, 120) + tag("نضيف!", 170, 330, (u - cue(21, "نضيف")) / 0.4, OLIVE, 46);
});
// 22
shot(22, camMove([320, 560, 1.0], [320, 540, 1.2]), function (u, d, t) {
  var c = cue(22, "وتحطه"), k = ease((u - c) / 0.5), S = 7.4, X = 215, Y = 990, B = { tr: -90, th1: 90, sh1: 90, th2: 90, sh2: 90, ua1: 0, fa1: 0, ua2: 90, fa2: 90, hd: 0 };
  var hx = lerp(44, 27, k), hy = lerp(-56, -66, k), P = reachP(B, hx, hy, 1), s = paper() + '<circle cx="330" cy="430" r="330" fill="#e6b07a" opacity=".35"/>', px = X + (hx + 6) * S, py = Y + (hy - 12) * S;
  s += thin(person(X, Y, S, P, { who: "hm", eyes: 1, mouth: k > 0.8 ? 1 : 0, hold: G(hx + 6, hy - 10, 1, R(-3.6, -19, 7.2, 38, "#2f3338", 0.9, 2.4) + R(-4, -16, 2, 32, "#bfe3f5", 0), 5) }), 0.5);
  for (var i = 0; i < 8; i++) { var q = (t * 0.5 + i / 8) % 1, on = k > 0.6; s += germ(on ? lerp(px - 24, X + 18 * S, q) : px + 6 + 8 * Math.sin(t * 2 + i), py - 100 + i * 30 + (on ? 10 * Math.sin(q * 6) : 0), 0.85, t, i); }
  s += tag("نفس الموبايل!", 330, 215, (u - cue(22, "نفس")) / 0.4, ORANGE, 40);
  return s + sparks(X + 12 * S, Y - 80 * S, t, ease((u - c - 0.5) / 0.3), 12, 250);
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
