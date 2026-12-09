// ما بعد جلسة الليزر: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom].
// قطاع الجلد والبصيلة (skinL) هو الرسمة المشتركة للسطور 1–5 و9 و12 و14–16 و18–20، والست استايل ٢ (mama) في مشاهد البيت.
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

// ══ المشاهد ═════════════════════════════════════════════════
// 0: الست خارجة من الجلسة، دراعها محمر، وعلامة استفهام
shot(0, camMove([320, 600, 1.0], [330, 620, 1.1]), function (u, d, t) {
  var s = room(t) + R(40, 600, 150, 380, "#e9ecef", 2.6, 12) + R(60, 630, 110, 80, "#2f3a44", 2.2, 6) + T("LASER", 115, 680, 20, BEAM, 900);
  s += handpiece(150, 600, 0.7, -10, 0, t);
  s += stand(400, t, { hand: [90 + Math.sin(t * 2) * 4, -360] });
  var ax = 400 + 90 * WS, ay = FL - 360 * WS;
  s += glow(ax - 30, ay + 10, 40, 0.5 + 0.3 * Math.sin(t * 4), RED);
  return s + qMark(330, 320, (u - 1.6) / 0.4, t, 0.8) + tag("بعد الجلسة", 470, 250, (u - 0.4) / 0.4, ORANGE, 28);
});
// 1: الشعر بيطلع تاني، والأيام بتعد لـ١٤
shot(1, camMove([320, 700, 1.25], [320, 680, 1.35]), function (u, d, t) {
  var g = ease((u - 0.3) / (d - 0.8)), n = counter(u, 0.3, d - 0.5, 1, 14);
  var s = skinL(t, { hair: function (j) { return { len: lerp(0, 40, g) * (0.7 + 0.3 * hsh(j)) }; } });
  return s + cal2(470, 430, ar(n) + " يوم", (u - 0.2) / 0.3, 30) + qMark(170, 430, (u - 2.4) / 0.4, t, 0.7);
});
// 2: الليزر بيدور على اللون الغامق، والحرارة بتنزل للجذر
shot(2, camMove([320, 600, 1.0], [320, 680, 1.15]), function (u, d, t) {
  var k = ease((u - 0.2) / 0.5), hk = clamp((u - 2.0) / 1.6);
  var s = skinL(t, { hair: function (j) { return { len: 70, heat: j === 3 ? hk : 0 }; } });
  s += beam(320, 290, SK - 70, k, t, 40) + handpiece(320, 290, 0.9, 0, k, t);
  // الحرارة ماشية في الشعرة لتحت
  if (hk > 0) { for (var i = 0; i < 4; i++) { var p = ((t * 0.8 + i / 4) % 1) * hk, yy = lerp(SK - 60, 800, p); s += circle(320, yy, 9, ORANGE, false, 1.4); } }
  s += label(326, SK - 40, 470, 470, "اللون الغامق", ORANGE, ease((u - 1.0) / 0.5), 24) + label(310, 815, 170, 950, "الجذر", OLIVE, ease((u - 3.4) / 0.5), 26);
  return s;
});
// 3: البصيلة بتوصل لـ٧٠ درجة وبتتعطل
shot(3, camMove([320, 780, 1.6], [320, 790, 1.75]), function (u, d, t) {
  var v = counter(u, 0.3, 2.2, 37, 70), s = skinL(t, { hair: function (j) { return { len: 70, heat: j === 3 ? 0.6 + 0.4 * Math.sin(t * 6) : 0 }; } });
  s += thermo(450, 840, u / 0.3, v, t) + numBox(ar(v) + "°", 450, 560, (u - 0.4) / 0.3, 22);
  return s + crossMark(320, 815, 0.7, (u - 2.8) / 0.4) + label(330, 830, 390, 930, "البصيلة", OLIVE, ease((u - 0.2) / 0.5), 22);
});
// 4: الجلد بيحمر، وحبوب حوالين كل شعرة
shot(4, camMove([320, 640, 1.3], [320, 630, 1.45]), function (u, d, t) {
  var red = ease((u - 0.6) / 1.0), b = ease((u - 2.0) / 1.0);
  var s = skinL(t, { red: red, bump: b, hair: function () { return { len: 40 }; } });
  s += tag("يحمر", 180, 420, (u - 0.9) / 0.3, BEAM, 30) + tag("جلد الفرخة", 440, 420, (u - 3.8) / 0.3, ORANGE, 28);
  return s;
});
// 5: الاحمرار بيروح لوحده: ساعات → يومين
shot(5, camMove([320, 640, 1.45], [320, 620, 1.3]), function (u, d, t) {
  var k = ease((u - 0.4) / (d - 0.6));
  var s = skinL(t, { red: 1 - k, bump: 1 - k, hair: function () { return { len: 40 }; } });
  return s + cal2(320, 420, k < 0.5 ? "ساعات" : "يومين", u / 0.3, 34) + check(500, 440, (u - 2.6) / 0.3);
});
// 6: كمادة ساقعة في فوطة، مش تلج على الجلد
shot(6, camMove([320, 620, 1.05], [320, 620, 1.12]), function (u, d, t) {
  var k = ease((u - 0.3) / 0.8), s = paper() + armSide(t, { red: 1 - 0.6 * ease((u - 1.2) / 2) });
  s += compress(lerp(560, 280, k), lerp(380, 590, k) + Math.sin(t * 3) * 3, 1.1, -4);
  s += op(ease((u - 1.2) / 0.3), arrows(t, 280, 560, 280, 470, 3, COLD, 60));
  s += ice(150, 320, 1.4) + crossMark(150, 320, 1, (u - 2.6) / 0.4) + tag("في فوطة", 470, 330, (u - 1.4) / 0.3, BLUE, 28);
  return s + tag("مش تلج على طول", 220, 860, (u - 3.0) / 0.3, BEAM, 24);
});
// 7: جل صبّار أو مرطب من غير ريحة
shot(7, camMove([320, 600, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var s = paper() + armSide(t, {}) + aloeLeaf(140, 470, 0.9, t) + tubeC(470, 380, 0.9, ALOE, "ALOE", -20);
  s += op(ease((u - 0.6) / 0.4), E(300, 600, 60 + Math.sin(t * 3) * 4, 14, "#c8e6b0", 1.6, ' opacity=".9"'));
  s += perfume(520, 850, 0.6) + crossMark(520, 820, 0.8, (u - 1.6) / 0.3);
  return s + tag("صبّار", 140, 230, (u - 0.2) / 0.3, OLIVE, 28) + tag("من غير ريحة", 340, 850, (u - 1.6) / 0.3, ORANGE, 24);
});
// 8: لا شاور سخن ولا ساونا ولا جيم أول يومين
shot(8, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = paper() + cal2(320, 300, "يومين", u / 0.3, 34);
  s += shower(90, 680, 1.4, t) + crossMark(130, 560, 1.1, (u - 1.3) / 0.3);
  s += sauna(320, 700, 1.15, t) + crossMark(320, 580, 1.1, (u - 2.3) / 0.3);
  s += dumbbell(530, 620, 1.1, t) + crossMark(530, 600, 1.1, (u - 3.3) / 0.3);
  return s + T("شاور سخن", 120, 790, 28, INK, 800) + T("ساونا", 320, 790, 28, INK, 800) + T("جيم", 530, 790, 28, INK, 800);
});
// 9: البصيلة لسه سخنة، والحرارة الزيادة بتهيّج الجلد
shot(9, camMove([320, 680, 1.25], [320, 660, 1.3]), function (u, d, t) {
  var hot = ease((u - 1.8) / 0.8), s = skinL(t, { red: 0.3 + 0.5 * hot, bump: 0.4 + 0.4 * hot, hair: function () { return { len: 40, heat: 0.45 + 0.15 * Math.sin(t * 4) }; } });
  s += op(hot, arrows(t, 320, 380, 320, SK - 20, 5, BEAM, 300));
  return s + tag("لسه سخنة", 200, 430, (u - 0.4) / 0.3, ORANGE, 28) + tag("حرارة زيادة", 450, 430, (u - 1.8) / 0.3, BEAM, 26);
});
// 10: مزيل العرق والبارفان: ٢٤ ساعة
shot(10, camMove([320, 600, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var s = paper() + spray(190, 760, 1.6, t) + perfume(450, 760, 1.7) + crossMark(190, 580, 1.4, (u - 1.4) / 0.3) + crossMark(450, 640, 1.4, (u - 2.2) / 0.3);
  return s + numBox("٢٤ ساعة", 320, 380, (u - 2.8) / 0.3, 30) + tag("تحت الباط", 320, 920, (u - 0.3) / 0.3, BLUE, 26);
});
// 11: والأهم: الشمس
shot(11, camMove([320, 560, 1.3], [320, 560, 1.0]), function (u, d, t) {
  return paper() + sunS(320, 560, 70 + 8 * Math.sin(t * 4), t) + tag("الأهم", 320, 820, (u - 0.2) / 0.3, ORANGE, 34);
});
// 12: الجلد حساس، والشمس بتسيب بقع غامقة
shot(12, camMove([320, 600, 1.0], [320, 640, 1.2]), function (u, d, t) {
  var sp = ease((u - 2.4) / 1.8), s = skinL(t, { red: 0.25, spots: sp, hair: function () { return { gone: 1 }; } }) + sunS(520, 260, 46, t);
  for (var i = 0; i < 4; i++) { var tx = 100 + i * 120, sx = 500 - i * 10, sy = 300 + i * 12, q = (t * 0.7 + i / 4) % 1; s += op(ease((u - 1.2) / 0.4), line(sx, sy, tx, SK - 6, "#f2a33a", 4, ' stroke-dasharray="14 10" opacity=".8"') + circle(lerp(sx, tx, q), lerp(sy, SK - 6, q), 8, "#f6c453", false, 1.6)); }
  return s + tag("حساس", 160, 330, (u - 0.4) / 0.3, BLUE, 28) + label(240, SK + 12, 330, 900, "بقع غامقة", MEL, ease((u - 3.2) / 0.5), 24);
});
// 13: صن بلوك ٥٠ لمدة أسبوعين
shot(13, camMove([320, 620, 1.0], [320, 620, 1.06]), function (u, d, t) {
  var s = room(t) + stand(220, t, { smile: 1, hand: [100, -400 + Math.sin(t * 5) * 8] }) + sunBottle(470, 760, 1.1);
  return s + cal2(470, 400, "أسبوعين", (u - 1.8) / 0.3, 30) + tag("٥٠ على الأقل", 470, 960, (u - 0.6) / 0.3, ORANGE, 24);
});
// 14: طب الشعر اللي بيطلع بعد أسبوع أو اتنين؟
shot(14, camMove([320, 700, 1.3], [320, 690, 1.4]), function (u, d, t) {
  var g = ease((u - 0.2) / 1.4), s = skinL(t, { hair: function (j) { return { len: lerp(0, 34, g) * (0.7 + 0.3 * hsh(j)) }; } });
  return s + cal2(460, 450, "أسبوع ٢", u / 0.3, 28) + qMark(180, 450, (u - 1.0) / 0.4, t, 0.7);
});
// 15: دي الشعرة الميتة، والجلد بيطردها لبره
shot(15, camMove([320, 720, 1.5], [320, 680, 1.4]), function (u, d, t) {
  var p = ease((u - 0.8) / (d - 1.0)), s = skinL(t, { hair: function (j) { return j === 3 ? { len: 34, dead: lerp(0, 120, p), grey: 1 } : { len: 30 }; } });
  s += op(ease((u - 1.2) / 0.3), arrow(380, 800, 380, 640, ORANGE, 6, 1)) + crossMark(470, 420, 0.7, (u - 0.2) / 0.3) + T("جديد", 470, 490, 24, INK, 800);
  return s + label(326, 760 - p * 120, 250, 950, "شعرة ميتة", ORANGE, ease((u - 1.4) / 0.4), 24);
});
// 16: سيبيها تقع، أو تقشير خفيف
shot(16, camMove([320, 640, 1.2], [320, 640, 1.25]), function (u, d, t) {
  var lx = lerp(760, -120, ease((u - 1.2) / 1.8)), s = skinL(t, { hair: function (j) { return HX[j] > lx ? { gone: 1 } : { len: 34, dead: 120, grey: 1 }; } });
  for (var j = 0; j < HX.length; j++) if (HX[j] > lx) { var q = clamp((HX[j] - lx) / 300); s += op(1 - q, line(HX[j] + q * 60, SK - 10 - q * 120, HX[j] + q * 60 + 4, SK - 40 - q * 120, "#9a9086", 4)); }
  s += loofah(lx, SK - 40, 1.0, t);
  return s + tag("تقع لوحدها", 200, 420, (u - 0.2) / 0.3, OLIVE, 26) + tag("تقشير خفيف", 450, 420, (u - 1.4) / 0.3, BLUE, 26);
});
// 17: ممنوع الشمع والفتلة والملقاط والمكنة
shot(17, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = paper(), X = [[170, 420], [470, 420], [170, 760], [470, 760]], N = ["الشمع", "الفتلة", "الملقاط", "المكنة"];
  s += waxStrip(170, 420, 1.2) + threadT(470, 420, 1.1, t) + tweezers(170, 740, 1.2, 30) + epil(470, 690, 0.65, 0, t, {});
  for (var i = 0; i < 4; i++) s += T(N[i], X[i][0], X[i][1] + 130, 26, INK, 800) + crossMark(X[i][0], X[i][1], 1, (u - 0.6 - i * 0.7) / 0.3);
  return s + tag("بين الجلسات", 320, 260, u / 0.3, ORANGE, 30);
});
// 18: الشمع بيشيل الجذر فالليزر مش لاقي حاجة، والموس بيسيبه
shot(18, camMove([320, 640, 1.0], [320, 640, 1.05]), function (u, d, t) {
  var s = skinL(t, { hair: function (j) { return j < 3 ? { gone: 1 } : (j > 3 ? { len: 4, heat: ease((u - 2.6) / 0.6) } : { gone: 1 }); } });
  s += line(320, 300, 320, 1000, INK, 3, ' stroke-dasharray="10 8"');
  var k = ease((u - 1.0) / 0.5);
  s += beam(140, 330, 790, k, t, 30) + beam(500, 330, SK - 4, k, t, 30);
  s += waxStrip(140, 300, 0.6) + razor(500, 230, 0.8, 0);
  return s + crossMark(140, 815, 0.8, (u - 1.8) / 0.3) + check(500, 520, (u - 3.0) / 0.3) + tag("الجذر", 330, 960, (u - 0.4) / 0.3, OLIVE, 26) + tag("الموس", 390, 250, (u - 3.4) / 0.3, BLUE, 24);
});
// 19: من ٦ لـ٨ جلسات، والشعر مش كله في نفس الوقت
shot(19, camMove([320, 640, 1.0], [320, 640, 1.08]), function (u, d, t) {
  var Lh = [70, 10, 40, 0, 60, 20, 50], s = skinL(t, { hair: function (j) { return Lh[j] ? { len: Lh[j] + Math.sin(t * 2 + j) * 3 } : { gone: 1 }; } });
  return s + numBox("٦–٨ جلسات", 320, 360, (u - 0.4) / 0.3, 30) + tag("مش في نفس الوقت", 320, 470, (u - 2.6) / 0.3, BLUE, 26);
});
// 20: الليزر بيأثر على الشعر اللي بينمو بس، والباقي نايم
shot(20, camMove([320, 660, 1.05], [320, 640, 1.0]), function (u, d, t) {
  var grow = [1, 0, 1, 0, 1, 0, 1], k = ease((u - 0.6) / 0.5);
  var s = skinL(t, { hair: function (j) { return grow[j] ? { len: 60, heat: k * (0.6 + 0.3 * Math.sin(t * 6)) } : { len: 30, grey: 1 }; } });
  for (var j = 0; j < 7; j++) if (grow[j]) s += beam(HX[j], 300, SK - 60, k, t, 22); else s += zzz(HX[j] + 10, SK - 50, t, ease((u - 2.6) / 0.4), BLUE);
  s += tag("نمو", 140, 300, (u - 1.0) / 0.3, ORANGE, 26) + tag("نايم", 500, 300, (u - 2.8) / 0.3, BLUE, 26);
  return s + cal2(320, 1000, "٤–٦ أسابيع", (u - 6.2) / 0.3, 26);
});
// 21: فقاعات أو قشرة أو وجع جامد → الدكتور
shot(21, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = paper() + pbub(150, 380, (u - 0.6) / 0.3, blister(0, 0, 1.4)) + pbub(320, 380, (u - 1.4) / 0.3, crust(0, 0, 1.3)) + pbub(490, 380, (u - 1.9) / 0.3, painI(0, 0, 1, t));
  s += T("فقاعات", 150, 480, 24, INK, 800) + T("قشرة", 320, 480, 24, INK, 800) + T("وجع جامد", 490, 480, 24, INK, 800);
  s += op(ease((u - 2.6) / 0.4), arrow(320, 540, 320, 640, ORANGE, 6, 1)) + medCard(320, 760, (u - 2.8) / 0.4);
  return s + tag("للدكتور", 320, 920, (u - 3.2) / 0.3, BEAM, 30);
});
// 22: أول ليزر ١٩٦٠: «حل بيدور على مشكلة»
shot(22, camMove([320, 600, 1.15], [320, 600, 1.0]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2000" fill="' + SEPIA + '"/><rect x="-600" y="-600" width="1840" height="2000" fill="url(#grid)" opacity=".5"/>';
  s += rubyLaser(250, 580, 1.2, t, ease((u - 0.8) / 1.0));
  s += numBox("١٩٦٠", 320, 330, (u - 1.2) / 0.3, 30) + bubble("حل بيدور على مشكلة!", 320, 800, (u - 3.6) / 0.4, 30, -60);
  return s + qMark(520, 820, (u - 5.2) / 0.4, t, 0.6);
});
