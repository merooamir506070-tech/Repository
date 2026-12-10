// لفّة البيبي الصحيحة للنوم: مشهد لكل سطر (0 لـ20)، بستايل السكتش. العالم 640×1045 والكاميرا [x, y, zoom].
// رسمة البطانية من فوق (wrapTop) مشتركة للسطور 1–11 و17–18، وأشعة الحوض (hips) للسطور 12–14، والسرير من الجنب (crib) للسطور 15–16 و20.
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
function cal2(x, y, txt, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 34; var w = Math.max(130, txt.length * sz * 0.62 + 30); return G(x, y, k, R(-w / 2, -70, w, 140, BONE, 2.4, 6) + R(-w / 2, -70, w, 36, TERRA, 2.4, 6) + '<circle cx="-30" cy="-70" r="6" fill="' + INK + '"/><circle cx="30" cy="-70" r="6" fill="' + INK + '"/>' + T(txt, 0, 40, sz, INK, 900)); }
function flip(x, inner) { return '<g transform="translate(' + f(2 * x) + ' 0) scale(-1 1)">' + inner + '</g>'; }
function star(x, y, r, col, rot) { var P = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; P.push([Math.cos(a) * rr, Math.sin(a) * rr]); } return G(x, y, 1, shape(poly(P) + " Z", col || "#f2c14e", false, 2.2), rot || 0); }
function sparkle(x, y, t, k, n, rad) { var s = ""; n = n || 5; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + t * 0.6, p = 0.6 + 0.4 * Math.sin(t * 4 + i * 1.7); s += op(k * p, star(x + Math.cos(a) * (rad || 90), y + Math.sin(a) * (rad || 90) * 0.8, 10 + 6 * p, "#f2c14e")); } return s; }
var SKINB = "#f2c7a6", SKINS = "#e3a98a";
var ONES = "#9cc9bd", ONESD = "#78a99c", DIAP = "#f6f1e4", HAIRB = "#7a5236", BLUSH = "#f0a08e", MUSC = "#c4524a", PILLA = "#e8cf9c", PILLB = "#c9b6d9", RUG = "#d7bf98", FLOORC = "#e6d6b6";
function babyHead(o, t) {
  var g = "";
  g += circle(-10, 4, 11, SKINB, false, 2);   // الودن
  g += circle(0, 0, 44, SKINB, false, 2.4);
  g += '<path d="M-30 -30 C-20 -50 14 -52 30 -34 C14 -40 -6 -40 -30 -30 Z" fill="' + HAIRB + '" stroke="' + INK + '" stroke-width="1.6"/><path d="M2 -44 q8 -14 -4 -20 q14 0 12 14" stroke="' + HAIRB + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  g += circle(24, 14, 8, BLUSH, false, 0).replace("<circle", '<circle opacity=".7"');
  g += '<path d="M42 -2 q8 6 0 12" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>';   // المناخير
  if (o.sleep) g += '<path d="M16 -8 q7 6 14 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  else { var bl = Math.abs(Math.sin(t * 0.9)) > 0.97 ? 0.2 : 1; g += E(24, -8, 4.5, 6 * bl, INK, 0) + circle(25.5, -10, 1.6, "#fff", false, 0); }
  if (o.cry) g += E(32, 22, 7, 6 + 2 * Math.abs(Math.sin(t * 8)), "#7a3a30", 1.6);
  else if (o.smile) g += '<path d="M26 18 q8 8 14 -1" stroke="' + INK + '" stroke-width="2.4" fill="' + "#c4535a" + '" stroke-linecap="round"/>';
  else g += '<path d="M28 22 q6 2 10 -1" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  if (o.worry) g += line(16, -20, 30, -16, INK, 2);
  return g;
}
// o: xray (0..1 بيشفّف الجسم ويبيّن الضهر)، hl (أجزاء منوّرة في الضهر)، mus (عضلات: قوة 0..1)، musCol، sleep، cry، smile
// ══ الأم الجديدة (مشاهد ٠–٢): قاعدة على ركبها من الجنب، وشها لليمين، شعر طويل مفرود، بلوزة وردي بكم طويل وبنطلون بيج واسع ══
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

function lp(a, b, k) { return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; }
// ── ألوان الفيديو ─────────────────────────────────────────
var BLK = "#a9cfe0", BLKD = "#7fb0c8", BLKI = "#e4f0f5", HEAVY = "#a5574a", HEAVYD = "#7d3f35", RED = "#d8483f", WOMB = "#f2b3a8", XBG = "#1f2a33", CART = "#8fc6e0", FROG = "#7fae4a", FROGD = "#5d8a33";
var MATT = "#f3efe4", CRIB = "#c99a62", CRIBD = "#a37845";

// ── البيبي من فوق (وشه لينا). الأصل نص صدره ─────────────────
// o: armR / armL (0 = متني جنب وشه، 1 = مفرود جنب جسمه)، moro (0..1 إيديه بتتفرد)، legs (0 = ضفدعة، 1 = مفرودين لازقين)
//    eyes: "sleep" | "open" | "cry"، breath، bands (أربطة على الرجلين)
function babyTop(x, y, s, t, o) {
  o = o || {}; var g = "", br = 1 + (o.breath == null ? 0.02 : o.breath) * Math.sin(t * 3.2);
  var kick = o.kick ? Math.sin(t * 4) * 0.25 : 0;
  var legK = clamp((o.legs || 0) + (o.legs ? 0 : Math.max(0, kick)));
  [-1, 1].forEach(function (sd) {
    var hp = [sd * 30, 92], kn = lp([sd * 96, 148], [sd * 22, 190], legK), ft = lp([sd * 58, 214], [sd * 15, 276], legK);
    if (o.kick) { kn = [kn[0] + sd * Math.sin(t * 4 + sd) * 10, kn[1] + Math.cos(t * 4 + sd) * 8]; }
    g += tube([hp, kn, ft], 30, ONES) + E(ft[0], ft[1] + 6, 15, 18, SKINB, 2);
  });
  if (o.bands) [190, 250].forEach(function (yy) { g += R(-46, yy - 8, 92, 16, "#f4efe0", 2.2, 5) + R(-46, yy - 8, 92, 16, "url(#hatch)", 0, 5); });
  // الدراعات
  [-1, 1].forEach(function (sd) {
    var k = clamp(sd < 0 ? (o.armR == null ? 0 : o.armR) : (o.armL == null ? 0 : o.armL)), m = clamp(o.moro || 0);
    var sh = [sd * 52, -60], el = lp([sd * 86, -6], [sd * 70, 12], k), ha = lp([sd * 44, -92], [sd * 62, 72], k);
    if (m > 0) { el = lp(el, [sd * 120, -78], m); ha = lp(ha, [sd * 176, -128], m); }
    g += tube([sh, el, ha], 26, ONESD) + circle(ha[0], ha[1], 14, SKINB, false, 2);
    if (m > 0.5) for (var i = 0; i < 4; i++) { var a = (-130 + i * 30) * Math.PI / 180 * (sd < 0 ? 1 : -1) + (sd < 0 ? 0 : Math.PI); g += op(m, line(ha[0] + sd * 24 * Math.cos(a) * sd, ha[1] + 24 * Math.sin(a), ha[0] + sd * 40 * Math.cos(a) * sd, ha[1] + 40 * Math.sin(a), ORANGE, 3)); }
  });
  // الجسم
  g += G(0, 0, 1, E(0, 6, 62, 86, ONES, 2.4) + E(0, 6, 62, 86, "url(#hatch)", 0) + E(0, 82, 46, 26, DIAP, 2.2) + '<path d="M-14 -70 Q0 -58 14 -70" stroke="' + INK + '" stroke-width="1.8" fill="none"/>', 0);
  g += R(-14, -92, 28, 30, SKINB, 2);
  g += babyFace(0, -128, 1, t, o);
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g.replace('<g transform="translate(0.0 0.0) scale(1.0)">', '<g transform="translate(0 0) scale(' + f(br) + ' ' + f(1 + (br - 1) * 0.5) + ')">') + '</g>';
}
function babyFace(x, y, s, t, o) {
  o = o || {}; var g = circle(-56, 4, 12, SKINB, false, 2) + circle(56, 4, 12, SKINB, false, 2) + circle(0, 0, 56, SKINB, false, 2.4);
  g += '<path d="M-36 -36 C-24 -58 22 -60 38 -38 C20 -46 -10 -48 -36 -36 Z" fill="' + HAIRB + '" stroke="' + INK + '" stroke-width="1.6"/><path d="M0 -52 q10 -16 -4 -22 q16 0 12 16" stroke="' + HAIRB + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  g += circle(-30, 16, 9, BLUSH, false, 0).replace("<circle", '<circle opacity=".7"') + circle(30, 16, 9, BLUSH, false, 0).replace("<circle", '<circle opacity=".7"');
  var ey = o.eyes || "sleep";
  if (ey == "sleep") g += '<path d="M-28 -4 q9 7 18 0 M10 -4 q9 7 18 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  else if (ey == "cry") g += '<path d="M-28 -8 l16 4 l-16 4 M28 -8 l-16 4 l16 4" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  else g += E(-19, -4, 6, 8, INK, 0) + E(19, -4, 6, 8, INK, 0) + circle(-17, -7, 2, "#fff", false, 0) + circle(21, -7, 2, "#fff", false, 0) + '<path d="M-30 -22 l12 -4 M30 -22 l-12 -4" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>';
  g += circle(0, 8, 4, SKINS, false, 0);
  if (ey == "cry") g += E(0, 28, 13, 9 + 3 * Math.abs(Math.sin(t * 8)), "#7a3a30", 1.8);
  else if (ey == "open") g += E(0, 28, 7, 8, "#7a3a30", 1.6);
  else g += '<path d="M-6 26 q6 4 12 0" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  return G(x, y, s, g);
}

// ── البطانية من فوق ومراحل اللفّة (رسمة مشتركة) ─────────────
// المعيّن: نصه (320, 600) ونص قطره 280. o: fold، place، armR، wrapR، bottom، wrapL، (والباقي بيروح لـbabyTop)
var DC = [320, 600], DH = 280, FOLDY = 440, BX = 320, BY = 500, BS = 0.9;
function quad(P, fill, hatch) { return shape(poly(P) + " Z", fill, hatch, 2.4); }
function lq(A, B, k) { return A.map(function (a, i) { return lp(a, B[i], ease(k)); }); }
var FLAP_R0 = [[200, 440], [40, 600], [200, 760], [262, 640]], FLAP_R1 = [[214, 446], [450, 520], [422, 650], [242, 690]];
var FLAP_L0 = [[440, 440], [600, 600], [440, 760], [378, 640]], FLAP_L1 = [[426, 446], [196, 520], [218, 650], [398, 690]];
var FLAP_B0 = [[236, 684], [320, 880], [404, 684]], FLAP_B1 = [[236, 684], [320, 566], [404, 684]];
function wrapTop(t, o) {
  o = o || {}; var s = "";
  var dk = o.diamond == null ? 1 : o.diamond;
  if (dk <= 0) return s;
  var dia = [[320, 320], [600, 600], [320, 880], [40, 600]];
  var dg = quad(dia, BLKI, false);
  for (var i = 1; i < 6; i++) dg += clipD(poly(dia) + " Z", line(40 + i * 93, 320, -240 + i * 93, 880, BLK, 6, ' opacity=".55"'));
  s += pbub(320, 600, dk, G(-320, -600, 1, dg));
  // الطرف اللي فوق بيتثني لتحت
  var fk = ease(o.fold || 0);
  if (fk > 0) {
    var tip = [320, lerp(320, 560, fk)];
    s += quad([[200, 440], [440, 440], tip], fk < 0.5 ? BLKI : BLK, fk >= 0.5) + line(200, 440, 440, 440, INK, 2.4);
  }
  // البيبي
  var pk = o.place == null ? 1 : o.place;
  if (pk > 0) {
    var drop = (1 - ease(pk)) * -160, sc = BS * lerp(1.15, 1, ease(pk));
    var shadow = op(pk, E(BX, BY + 40, 110 * ease(pk), 150 * ease(pk), INK, 0, ' opacity=".10"'));
    s += shadow + babyTop(BX, BY + drop, sc, t, o);
  }
  var wr = o.wrapR || 0, wb = o.bottom || 0, wl = o.wrapL || 0;
  if (wr > 0) s += quad(lq(FLAP_R0, FLAP_R1, wr), wr > 0.5 ? BLK : BLKI, wr > 0.5);
  if (wb > 0) s += shape(poly(lq(FLAP_B0, FLAP_B1, wb)) + " Z", wb > 0.5 ? BLK : BLKI, wb > 0.5, 2.4) + (wb > 0.9 && !o.tight ? '<path d="M250 690 Q320 600 390 690" stroke="' + INK + '" stroke-width="1.6" fill="none" stroke-dasharray="6 6" opacity=".6"/>' : "");
  if (wl > 0) s += quad(lq(FLAP_L0, FLAP_L1, wl), wl > 0.5 ? BLKD : BLKI, wl > 0.5);
  if (wr > 0.9 || wl > 0.9) s += line(250, 470, 390, 470, INK, 1.4, ' opacity=".35"');
  return s;
}
// كل اللفّة خلصانة
var DONE = { fold: 1, armR: 1, armL: 1, wrapR: 1, bottom: 1, wrapL: 1 };
function W(t, extra) { return wrapTop(t, Object.assign({}, DONE, extra || {})); }

// ── السرير من الجنب والبيبي الملفوف ───────────────────────────
var MY = 700;   // سطح المرتبة
function crib(t, back) {
  var s = paper() + R(-600, 880, 1840, 700, "#e6d6b6", 0) + line(-600, 880, 1240, 880, INK, 3);
  s += R(60, 430, 520, 16, CRIB, 2.4, 6);   // الدرابزين اللي ورا
  for (var i = 0; i < 12; i++) s += R(78 + i * 44, 446, 10, 260, CRIBD, 1.6, 4);
  s += R(40, 380, 26, 500, CRIB, 2.4, 6) + R(574, 380, 26, 500, CRIB, 2.4, 6);
  s += R(66, MY, 508, 46, MATT, 2.4, 10) + R(66, MY, 508, 46, "url(#hatch)", 0, 10) + R(66, 746, 508, 22, CRIB, 2.4, 4);
  return s;
}
// rot: لف الراس (-90 = وشه لفوق، 90 = وشه في المرتبة)، front = وشه لينا (على جنبه)
function bundleSide(x, y, s, t, o) {
  o = o || {}; var g = "", br = Math.sin(t * 3) * 1.5, roll = o.roll || 0;
  g += '<path d="M-150 ' + f(-40 - br) + ' C-176 ' + f(-40 - br) + ' -176 40 -150 40 L50 40 C80 40 84 ' + f(-40 - br) + ' 50 ' + f(-40 - br) + ' Z" fill="' + BLK + '" stroke="' + INK + '" stroke-width="2.4"/>';
  g += '<path d="M-150 ' + f(-40 - br) + ' C-176 ' + f(-40 - br) + ' -176 40 -150 40 L50 40 C80 40 84 ' + f(-40 - br) + ' 50 ' + f(-40 - br) + ' Z" fill="url(#hatch)"/>';
  g += '<path d="M-110 ' + f(-38 - br) + ' L-40 38 M-40 ' + f(-40 - br) + ' L30 38 M20 ' + f(-40 - br) + ' L60 10" stroke="' + BLKD + '" stroke-width="3" fill="none"/>';
  if (o.front) g += babyFace(100, -6, 0.86, t, { eyes: o.eyes || "sleep" });
  else g += G(100, -6, 1, babyHead({ sleep: o.eyes != "open" && o.eyes != "cry", cry: o.eyes == "cry" }, t), o.rot == null ? -90 : o.rot);
  return G(x, y, s, g);
}
function pillowS(x, y, w, h, col) { return shape("M" + f(x - w / 2) + " " + f(y) + " C" + f(x - w / 2) + " " + f(y - h) + " " + f(x + w / 2) + " " + f(y - h) + " " + f(x + w / 2) + " " + f(y) + " Z", col || PILLA, true, 2.4); }
function teddy(x, y, s, rot) { var g = circle(-26, -96, 14, "#b9824e", false, 2.2) + circle(26, -96, 14, "#b9824e", false, 2.2) + E(0, -30, 40, 36, "#b9824e", 2.4) + circle(0, -78, 32, "#b9824e", false, 2.4) + E(0, -68, 12, 9, "#e8cfa6", 1.6) + circle(-11, -84, 3.5, INK, false, 0) + circle(11, -84, 3.5, INK, false, 0) + E(0, -30, 22, 20, "#e8cfa6", 1.6); return G(x, y, s, g, rot || 0); }
function looseBlanket(x, y, s, rot) { return G(x, y, s, shape("M-90 0 C-60 -50 -20 -10 10 -40 C40 -70 70 -20 96 -30 L90 20 C60 30 20 10 -10 30 C-40 50 -70 20 -90 30 Z", "#e7b75a", true, 2.4), rot || 0); }

// ── أشعة الحوض من قدام ────────────────────────────────────
// legs: 0 ضفدعة (مثنية ومفتوحة) ← 1 مفرودة لازقة، out: راس العضمة بتطلع من مكانها، glow: المفصل بينوّر، col: لون النور
function hips(t, o) {
  o = o || {}; var s = dark(XBG) + '<rect x="-600" y="-600" width="1840" height="2000" fill="url(#grid)" opacity=".25"/>';
  var cx = 320, cy = 470;
  // جلد شفاف
  var legs = o.legs || 0, kick = o.kick ? Math.sin(t * 3) * 0.3 + 0.3 : 0, out = clamp(o.out || 0);
  var ang = lerp(-50, 8, clamp(legs + kick)) * Math.PI / 180;
  var parts = [-1, 1].map(function (sd) {
    var so = [cx + sd * 122, cy + 60], hd = [so[0] + sd * 40 * out, so[1] - 46 * out];
    var dir = [-sd * Math.sin(ang), Math.cos(ang)], L = 300;
    var kn = [hd[0] + dir[0] * L, hd[1] + dir[1] * L];
    return { sd: sd, so: so, hd: hd, kn: kn, dir: dir };
  });
  parts.forEach(function (p) { s += op(0.22, tube([[p.so[0] - p.sd * 30, p.so[1] - 30], p.kn, [p.kn[0] + p.dir[0] * 140, p.kn[1] + p.dir[1] * 140]], 120, SKINB)); });
  s += op(0.2, E(cx, cy + 10, 230, 150, SKINB, 0));
  // الحوض
  var pel = "M" + (cx - 40) + " " + (cy - 160) + " C" + (cx - 120) + " " + (cy - 170) + " " + (cx - 210) + " " + (cy - 120) + " " + (cx - 200) + " " + (cy - 20) + " C" + (cx - 196) + " " + (cy + 30) + " " + (cx - 160) + " " + (cy + 40) + " " + (cx - 150) + " " + (cy + 60) + " C" + (cx - 140) + " " + (cy + 120) + " " + (cx - 70) + " " + (cy + 140) + " " + (cx - 30) + " " + (cy + 150) + " L" + (cx + 30) + " " + (cy + 150) + " C" + (cx + 70) + " " + (cy + 140) + " " + (cx + 140) + " " + (cy + 120) + " " + (cx + 150) + " " + (cy + 60) + " C" + (cx + 160) + " " + (cy + 40) + " " + (cx + 196) + " " + (cy + 30) + " " + (cx + 200) + " " + (cy - 20) + " C" + (cx + 210) + " " + (cy - 120) + " " + (cx + 120) + " " + (cy - 170) + " " + (cx + 40) + " " + (cy - 160) + " L" + (cx + 26) + " " + (cy - 60) + " C" + (cx + 20) + " " + (cy + 20) + " " + (cx - 20) + " " + (cy + 20) + " " + (cx - 26) + " " + (cy - 60) + " Z";
  s += shape(pel, BONE, false, 2.6) + '<path d="' + pel + '" fill="url(#hatch)" opacity=".5"/>';
  s += E(cx - 70, cy + 90, 36, 30, XBG, 2) + E(cx + 70, cy + 90, 36, 30, XBG, 2);   // فتحات الحوض
  s += R(cx - 22, cy - 210, 44, 60, BONE, 2.4, 10) + R(cx - 22, cy - 280, 44, 60, BONE, 2.4, 10);   // الفقرات
  var gk = clamp(o.glow || 0), gc = o.col || CART;
  parts.forEach(function (p) {
    // التجويف (غضروف طري)
    var a0 = p.sd > 0 ? -150 : -30;
    s += '<circle cx="' + f(p.so[0]) + '" cy="' + f(p.so[1]) + '" r="' + f(60 + 8 * Math.sin(t * 4)) + '" fill="' + gc + '" opacity="' + f(0.5 * gk) + '"/>';
    s += '<path d="M' + f(p.so[0] - p.sd * 44) + ' ' + f(p.so[1] + 30) + ' A46 46 0 0 ' + (p.sd > 0 ? 1 : 0) + ' ' + f(p.so[0] + p.sd * 34) + ' ' + f(p.so[1] - 36) + '" stroke="' + INK + '" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M' + f(p.so[0] - p.sd * 44) + ' ' + f(p.so[1] + 30) + ' A46 46 0 0 ' + (p.sd > 0 ? 1 : 0) + ' ' + f(p.so[0] + p.sd * 34) + ' ' + f(p.so[1] - 36) + '" stroke="' + CART + '" stroke-width="14" fill="none" stroke-linecap="round"/>';
    // عضمة الفخد
    var nk = [p.hd[0] + p.dir[0] * 50 + p.sd * 26, p.hd[1] + p.dir[1] * 50];
    s += tube([p.hd, nk, p.kn], 34, BONE);
    s += circle(p.kn[0] - 14, p.kn[1] + 8, 20, BONE, false, 2.2) + circle(p.kn[0] + 14, p.kn[1] + 8, 20, BONE, false, 2.2);
    s += circle(p.hd[0], p.hd[1], 32, BONE, false, 2.6) + circle(p.hd[0], p.hd[1], 32, "url(#hatch)", false, 0);
  });
  return s;
}
function frogIcon(x, y, s, t) { var j = Math.abs(Math.sin(t * 3)) * -14, g = E(0, 0, 46, 32, FROG, 2.4) + circle(-22, -28, 14, FROG, false, 2.2) + circle(22, -28, 14, FROG, false, 2.2) + circle(-22, -30, 6, INK, false, 0) + circle(22, -30, 6, INK, false, 0) + '<path d="M-16 6 Q0 16 16 6" stroke="' + INK + '" stroke-width="2.2" fill="none"/>' + '<path d="M-40 14 L-70 24 L-56 40 M40 14 L70 24 L56 40" stroke="' + FROGD + '" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; return G(x, y + j, s, g); }
function warnSign(x, y, s, t) { var b = 0.85 + 0.15 * Math.sin(t * 7); return G(x, y, s * b, shape("M0 -46 L44 32 L-44 32 Z", "#f2c14e", false, 3) + T("!", 0, 24, 50, INK, 900)); }
function thermo(x, y, s, k, t) { var col = k > 0.5 ? RED : OLIVE, h = lerp(40, 190, k); return G(x, y, s, R(-18, -230, 36, 240, "#fbfaf2", 2.6, 18) + circle(0, 20, 30, col, false, 2.6) + R(-9, 10 - h, 18, h + 10, col, 0, 6) + [0, 1, 2, 3, 4].map(function (i) { return line(10, -40 - i * 40, 18, -40 - i * 40, INK, 2); }).join("")); }
function heatWaves(x, y, t, k) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 4; i++) { var p = (t * 0.6 + i / 4) % 1; s += op(k * Math.sin(p * Math.PI), '<path d="M' + f(x - 90 + i * 60) + ' ' + f(y - p * 120) + ' q10 -14 0 -28 q-10 -14 0 -28" stroke="' + RED + '" stroke-width="4" fill="none" stroke-linecap="round"/>'); } return s; }
function fingers(x, y, k) { if (k <= 0) return ""; var g = '<path d="M-60 -170 C-40 -100 -30 -60 -14 -10 L14 -10 C10 -60 4 -110 0 -170 Z" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="2.4"/>' + R(-16, -60, 26, 64, SKIN, 2.2, 13) + R(8, -66, 26, 70, SKIN, 2.2, 13) + R(-12, -6, 18, 12, "#f6d9c8", 1.2, 5) + R(12, -8, 18, 12, "#f6d9c8", 1.2, 5); return G(x + (1 - ease(k)) * 100, y - (1 - ease(k)) * 60, 1, g, 58); }
function sweat(x, y, t, k) { var s = ""; for (var i = 0; i < 4; i++) { var p = (t * 0.5 + i / 4) % 1; s += op(k, dropS(x + (i - 1.5) * 22, y + p * 40 + (i % 2) * 10, 0.32, "#bfe3f5")); } return s; }

// ══ المشاهد ══════════════════════════════════════════════
// 0: الأم شايلة البيبي ملفوف، والسؤال: إزاي صح؟
shot(0, camMove([320, 600, 1.0], [320, 600, 1.08]), function (u, d, t) {
  var s = paper() + R(-600, 900, 1840, 700, "#e6d6b6", 0) + line(-600, 900, 1240, 900, INK, 3);
  var rock = Math.sin(t * 2.2) * 6;
  s += mama(230, 900, 1.0, t, { stand: 1, smile: 1, hand: [96, -330 + rock] });
  s += G(340, 556 + rock, 0.72, bundleSide(0, 0, 1, t, { rot: -40 }), -10);
  s += zzz(420, 460, t, 1);
  s += qMark(480, 300, (u - 0.8) / 0.4, t, 0.9);
  return s + tag("اللفّة الصح؟", 320, 990, (u - 1.6) / 0.4, ORANGE, 34);
});
// 1: بينام ليه؟ وإيه اللي بيأذي الوسط؟
shot(1, camMove([320, 600, 1.0], [320, 620, 1.06]), function (u, d, t) {
  var s = paper() + W(t);
  s += qMark(130, 300, (u - 0.2) / 0.4, t, 0.8) + zzz(400, 330, t, 1);
  s += ring(320, 660, 120, t, ease((u - 1.8) / 0.6)) + '<circle cx="320" cy="660" r="140" fill="url(#glowO)" opacity="' + f(0.4 * clamp((u - 1.8) / 0.6) * (0.7 + 0.3 * Math.sin(t * 6))) + '"/>';
  return s + tag("وسطه؟", 500, 900, (u - 2.2) / 0.4, ORANGE, 34);
});
// 2: رد فعل مورو: إيديه بتتفرد فجأة ويصحى
shot(2, camMove([320, 560, 1.0], [320, 540, 1.1]), function (u, d, t) {
  var m = u < 1.4 ? 0 : clamp((u - 1.4) / 0.25) * (1 - clamp((u - 3.4) / 0.6) * 0.7);
  var s = paper() + wrapTop(t, { fold: 1, moro: m, eyes: u < 1.4 ? "sleep" : "cry", breath: u < 1.4 ? 0.02 : 0.05 });
  if (u > 1.4) for (var i = 0; i < 8; i++) { var a = i / 8 * 6.283; s += op(clamp((u - 1.4) / 0.2) * (0.6 + 0.4 * Math.sin(t * 10)), line(320 + Math.cos(a) * 200, 390 + Math.sin(a) * 150, 320 + Math.cos(a) * 240, 390 + Math.sin(a) * 180, ORANGE, 4)); }
  s += zzz(400, 330, t, 1 - clamp((u - 1.4) / 0.2));
  return s + tag("رد فعل مورو", 320, 230, (u - 0.6) / 0.4, BLUE, 32);
});
// 3: اللفّة بتلم إيديه، والإحساس زي بطن أمه
shot(3, camMove([320, 600, 1.0], [320, 600, 1.08]), function (u, d, t) {
  var w = clamp((u - 0.1) / 1.4), womb = clamp((u - 1.6) / 0.8), beat = 1 + 0.04 * Math.max(0, Math.sin(t * 7));
  var s = paper() + op(womb, '<circle cx="320" cy="600" r="' + f(400 * beat) + '" fill="' + WOMB + '" opacity=".55"/><circle cx="320" cy="600" r="' + f(330 * beat) + '" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-dasharray="10 8"/>');
  s += wrapTop(t, { fold: 1, armR: w, armL: w, wrapR: clamp(w * 1.4), bottom: clamp(w * 1.4 - 0.2), wrapL: clamp(w * 1.4 - 0.4), eyes: u < 0.8 ? "cry" : "sleep" });
  s += op(womb, heart(520, 330, lerp(0.9, 1.15, Math.max(0, Math.sin(t * 7))), ORANGE));
  s += zzz(400, 340, t, womb);
  return s + tag("زي بطن أمه", 320, 990, (u - 2.0) / 0.4, BLUE, 32);
});
// 4: افردي البطانية معيّن واثني الطرف اللي فوق
shot(4, camMove([320, 600, 1.05], [320, 600, 1.0]), function (u, d, t) {
  var s = paper() + wrapTop(t, { diamond: clamp(u / 0.5), place: 0, fold: clamp((u - 2.2) / 1.2) });
  s += label(600, 600, 560, 280, "شكل معيّن", BLUE, ease((u - 0.8) / 0.5), 26);
  var a = clamp((u - 2.0) / 0.4) * (1 - clamp((u - 3.6) / 0.4));
  if (a > 0) s += op(a, '<path d="M380 340 C430 380 420 460 360 520" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-dasharray="12 8"/>' + arrow(370, 505, 355, 528, ORANGE, 5, 1));
  return s + tag("اثني لتحت", 320, 990, (u - 2.4) / 0.4, ORANGE, 32);
});
// 5: البيبي على ضهره، وكتافه على خط الثنية
shot(5, camMove([320, 560, 1.0], [320, 480, 1.18]), function (u, d, t) {
  var s = paper() + wrapTop(t, { fold: 1, place: clamp((u - 0.2) / 0.9), eyes: "open" });
  var g = clamp((u - 1.5) / 0.5);
  s += op(g, line(150, 440, 490, 440, ORANGE, 5, ' stroke-dasharray="14 8" opacity="' + f(0.6 + 0.4 * Math.sin(t * 6)) + '"'));
  s += label(470, 440, 540, 300, "خط الثنية", ORANGE, ease((u - 1.8) / 0.5), 24);
  s += tag("بعيد عن وشه", 320, 230, (u - 3.6) / 0.4, OLIVE, 28);
  return s + check(160, 340, (u - 4.2) / 0.3);
});
// 6: الدراع اليمين جنبه، والطرف اليمين على صدره وتحت ضهره
shot(6, camMove([300, 580, 1.08], [320, 580, 1.0]), function (u, d, t) {
  var s = paper() + wrapTop(t, { fold: 1, armR: clamp((u - 0.2) / 0.8), wrapR: clamp((u - 1.8) / 1.4) });
  s += label(90, 600, 80, 820, "الطرف اليمين", OLIVE, ease((u - 1.4) / 0.5), 24);
  var a = clamp((u - 1.8) / 0.4) * (1 - clamp((u - 3.4) / 0.4));
  if (a > 0) s += op(a, '<path d="M60 600 C150 480 360 460 440 520" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-dasharray="12 8"/>' + arrow(420, 508, 446, 524, ORANGE, 5, 1));
  return s + tag("تحت ضهره", 470, 820, (u - 3.2) / 0.4, BLUE, 28);
});
// 7: الطرف اللي تحت على رجليه، سايب
shot(7, camMove([320, 640, 1.0], [320, 680, 1.12]), function (u, d, t) {
  var s = paper() + wrapTop(t, { fold: 1, armR: 1, wrapR: 1, bottom: clamp((u - 0.3) / 1.2), kick: 1 });
  var g = clamp((u - 1.8) / 0.4);
  if (g > 0) { s += op(g, arrow(270, 640, 230, 640, OLIVE, 4, 1) + arrow(370, 640, 410, 640, OLIVE, 4, 1)); }
  s += tag("سايب", 320, 860, (u - 1.9) / 0.4, OLIVE, 32);
  return s + crossMark(500, 860, 0.6, (u - 2.8) / 0.3) + T("مشدود", 500, 930, 24, ORANGE, 800);
});
// 8: الطرف الشمال على الدراع التاني وتحته
shot(8, camMove([340, 580, 1.08], [320, 580, 1.0]), function (u, d, t) {
  var s = paper() + wrapTop(t, { fold: 1, armR: 1, wrapR: 1, bottom: 1, armL: clamp((u - 0.2) / 0.7), wrapL: clamp((u - 1.0) / 1.4) });
  s += label(560, 600, 560, 820, "الطرف الشمال", OLIVE, ease((u - 0.8) / 0.5), 24);
  var a = clamp((u - 1.0) / 0.4) * (1 - clamp((u - 2.6) / 0.4));
  if (a > 0) s += op(a, '<path d="M590 600 C500 480 280 460 200 520" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-dasharray="12 8"/>' + arrow(220, 508, 194, 524, ORANGE, 5, 1));
  return s + check(320, 240, (u - 2.8) / 0.3);
});
// 9: مسافة صباعين عند الصدر
shot(9, camMove([320, 560, 1.0], [320, 480, 1.35]), function (u, d, t) {
  var s = paper() + W(t, { breath: 0.05 });
  s += fingers(320, 480, clamp((u - 1.6) / 0.8));
  s += nb("٢ صباع", 470, 370, (u - 2.4) / 0.4, 20);
  s += arrows(t, 200, 470, 200, 380, 3, BLUE, 30);
  return s + tag("يتنفس براحة", 320, 650, (u - 3.0) / 0.4, BLUE, 26);
});
// 10: الرجلين… الغلطة
shot(10, camMove([320, 600, 1.0], [320, 660, 1.15]), function (u, d, t) {
  var s = paper() + W(t);
  s += '<circle cx="320" cy="660" r="' + f(130 + 8 * Math.sin(t * 6)) + '" fill="url(#glowO)" opacity=".45"/>';
  s += ring(320, 650, 110, t, ease((u - 0.3) / 0.6)) + warnSign(320, 830, 1.2, t) ;
  return s + tag("الغلطة", 320, 250, (u - 1.2) / 0.4, ORANGE, 36);
});
// 11: رجلين مفرودين مربوطين زي العسكري
shot(11, camMove([320, 620, 1.0], [320, 640, 1.06]), function (u, d, t) {
  var k = clamp((u - 0.2) / 1.0);
  var s = paper() + wrapTop(t, { fold: 1, armR: 1, armL: 1, legs: k, bands: u > 1.4 });
  s += crossMark(320, 720, 2.2, (u - 2.0) / 0.4);
  return s + tag("زي العسكري", 320, 260, (u - 2.4) / 0.4, ORANGE, 32);
});
// 12: مفصل الحوض لسه طري، وبيتكوّن مع الحركة
shot(12, camMove([320, 560, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var s = hips(t, { kick: 1, legs: 0.2, glow: clamp((u - 0.4) / 0.6) });
  s += label(198, 530, 120, 280, "مفصل الحوض", "#f8f2e4", ease((u - 0.4) / 0.5), 24);
  s += tag("لسه طري", 450, 280, (u - 1.6) / 0.4, BLUE, 28);
  return s + arrows(t, 120, 900, 520, 900, 4, CART, 20);
});
// 13: الرجل مفرودة فترات طويلة ← خلع الورك
shot(13, camMove([320, 560, 1.0], [300, 540, 1.12]), function (u, d, t) {
  var lg = clamp((u - 0.2) / 1.0), out = ease((u - 2.4) / 1.6);
  var s = hips(t, { legs: lg, out: out, glow: out, col: RED });
  if (lg > 0.9) s += op(clamp((u - 1.2) / 0.3), R(170, 830, 300, 26, "#f4efe0", 2.4, 8));
  s += label(lerp(442, 482, out), lerp(530, 484, out), 520, 240, "راس عضمة الفخد", "#f8f2e4", ease((u - 1.4) / 0.5), 22);
  return s + tag("خلع الورك", 320, 900, (u - 4.0) / 0.4, ORANGE, 34, "#f8f2e4");
});
// 14: الصح: مثنية ومفتوحة زي الضفدعة
shot(14, camMove([320, 560, 1.15], [320, 600, 1.0]), function (u, d, t) {
  var k = 1 - ease((u - 0.2) / 1.2);
  var s = hips(t, { legs: k, out: k, glow: 1 - k, col: CART });
  s += frogIcon(520, 280, 1.0, t) ;
  s += check(130, 280, (u - 1.6) / 0.3);
  return s + tag("زي الضفدعة", 320, 980, (u - 2.6) / 0.4, OLIVE, 32, "#f8f2e4");
});
// 15: على ضهره وبس، مش على بطنه ولا جنبه
shot(15, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = crib(t) + bundleSide(330, MY - 42, 1.0, t, { rot: -90 }) + check(320, 300, (u - 1.4) / 0.3);
  s += op(clamp((u - 2.6) / 0.3), R(-600, -600, 1840, 2200, PAPER, 0, 0, ' opacity=".55"'));
  [[170, "بطنه", 90], [470, "جنبه", null]].forEach(function (c, i) {
    var k = pop((u - 2.8 - i * 0.8) / 0.4); if (k <= 0) return;
    var inner = card(-130, -110, 260, 220, "#fbfaf2") + R(-110, 30, 220, 20, MATT, 2, 6) + (c[2] ? bundleSide(0, 12, 0.6, t, { rot: 90 }) : bundleSide(0, 12, 0.6, t, { front: 1 })) + crossMark(90, -70, 0.55, 1) + T(c[1], 0, -70, 26, INK, 900);
    s += G(c[0], 820, k, inner);
  });
  return s;
});
// 16: لو اتقلب وهو ملفوف، وشه في المرتبة
shot(16, camMove([320, 600, 1.0], [400, 640, 1.3]), function (u, d, t) {
  var r = lerp(-90, 90, ease((u - 0.3) / 1.4)), danger = clamp((u - 1.8) / 0.5);
  var s = crib(t);
  s += op(danger, '<rect x="-600" y="-600" width="1840" height="2200" fill="' + RED + '" opacity="' + f(0.10 + 0.08 * Math.sin(t * 6)) + '"/>');
  s += bundleSide(330, MY - 42, 1.0, t, { rot: r, eyes: "sleep" });
  if (danger > 0) for (var i = 0; i < 3; i++) { var p = (t * 0.8 + i / 3) % 1; s += op(danger * (1 - p), circle(445 + p * 30, MY - 10 - p * 50, 6, "#bfe3f5", false, 1.2)); }
  s += op(danger, crossMark(470, MY - 20, 0.5, 1));
  s += warnSign(320, 300, 1.3 * clamp((u - 2.4) / 0.3), t);
  return s + tag("الموت المفاجئ للرضّع", 320, 960, (u - 3.0) / 0.4, ORANGE, 28);
});
// 17: أول ما يحاول يتقلب (حوالي شهرين) ← بطّلي اللفّة
shot(17, camMove([320, 600, 1.0], [320, 600, 1.04]), function (u, d, t) {
  var free = ease((u - 2.6) / 1.0), rk = Math.sin(t * 3) * 8 * (1 - free);
  var o = Object.assign({}, DONE, { wrapR: 1 - free, wrapL: 1 - free, bottom: 1 - free, armR: 1 - free, armL: 1 - free, eyes: "open", kick: free > 0.5 ? 1 : 0 });
  var s = paper() + G(320, 600, 1, G(-320, -600, 1, wrapTop(t, o)), rk);
  s += cal2(520, 270, u < 1.4 ? "شهر" : "شهرين", (u - 0.6) / 0.4, 34);
  return s + tag("بطّلي اللفّة", 320, 990, (u - 3.0) / 0.4, ORANGE, 32);
});
// 18: بطانية خفيفة قطن، مش تقيلة
shot(18, camMove([320, 620, 1.0], [320, 620, 1.05]), function (u, d, t) {
  var off = ease((u - 1.4) / 1.0), hot = 1 - off;
  var s = paper() + W(t, { eyes: hot > 0.5 && u > 0.6 ? "cry" : "sleep" });
  if (off < 1) s += G(320, 640 - off * 700, 1, shape("M-230 -170 C-120 -200 120 -200 230 -170 L250 200 C120 230 -120 230 -250 200 Z", HEAVY, true, 2.6) + '<path d="M-220 -60 H220 M-226 60 H226" stroke="' + HEAVYD + '" stroke-width="5"/>', off * -14);
  s += heatWaves(320, 360, t, hot * clamp(u / 0.4));
  s += thermo(560, 560, 0.9, lerp(0.95, 0.35, off), t);
  return s + tag("خفيفة وقطن", 300, 990, (u - 2.4) / 0.4, OLIVE, 32);
});
// 19: قفاه عرقان ← حرّان، شيلي حاجة
shot(19, camMove([320, 560, 1.0], [300, 520, 1.1]), function (u, d, t) {
  var s = paper();
  s += G(340, 560, 2.6, babyHead({ sleep: 1 }, t)) + G(330, 700, 1, E(0, 40, 120, 110, ONES, 2.4) + E(0, 40, 120, 110, "url(#hatch)", 0));
  s += G(330, 700, 1, '<path d="M-140 -40 C-60 -80 90 -80 150 -30 L170 90 L-170 90 Z" fill="' + BLK + '" stroke="' + INK + '" stroke-width="2.4"/>', 0).replace('<g', '<g opacity="' + f(1 - ease((u - 2.4) / 0.8)) + '"');
  var hk = ease((u - 0.2) / 0.7);
  s += G(lerp(-40, 230, hk), 640, 1, '<path d="M-200 40 L-20 0 L20 -6 C36 -8 40 10 26 14 L-6 24 C10 30 10 44 -6 46 L-200 80 Z" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="2.4"/>');
  s += sweat(260, 640, t, clamp((u - 0.6) / 0.4));
  s += tag("حرّان", 480, 300, (u - 1.4) / 0.4, ORANGE, 34);
  return s + label(250, 650, 110, 460, "القفا", BLUE, ease((u - 0.6) / 0.5), 24);
});
// 20: السرير فاضي: البيبي لوحده وبس
shot(20, camMove([320, 600, 1.0], [320, 600, 1.08]), function (u, d, t) {
  var s = crib(t), go = function (i) { return ease((u - 1.0 - i * 0.7) / 0.6); };
  var a = go(0), b = go(1), c = go(2);
  s += pillowS(150 - a * 500, MY - a * 300, 150, 60);
  s += teddy(500 + b * 400, MY - b * 320, 0.8, b * 60);
  s += looseBlanket(420 - c * 100, MY - 10 - c * 600, 0.9, c * -40);
  s += bundleSide(310, MY - 42, 1.0, t, { rot: -90 });
  s += check(320, 280, (u - 3.6) / 0.3);
  return s + tag("البيبي لوحده وبس", 320, 980, (u - 3.8) / 0.4, OLIVE, 30);
});
