// البانيو: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045 والكاميرا [x, y, zoom].
// الحمّام من الجنب (bathroom + tub) رسمة مشتركة لأغلب السطور، والصالة على شمال نفس الرسمة.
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
  if (!o.armP && !o.noArm) body += leg([[sx, sy], [ex, ey], [hx, hy]], BLOUSE, 22) + circle(hx, hy, 11, SKINB, false, 2);
  g += '<g transform="translate(0 ' + f(by + 60 - up) + ')">' + body + '</g>';
  if (o.armP) { var AP = o.armP, ah = AP[AP.length - 1]; g += (o.under || "") + leg(AP, BLOUSE, 22) + circle(ah[0], ah[1], 11, SKINB, false, 2) + (o.inHand || ""); }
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
  g += '<path d="M-150 ' + f(-40 - br) + ' C-176 ' + f(-40 - br) + ' -176 40 -150 40 L50 40 C80 40 84 ' + f(-40 - br) + ' 50 ' + f(-40 - br) + ' Z" fill="' + (o.col || BLK) + '" stroke="' + INK + '" stroke-width="2.4"/>';
  g += '<path d="M-150 ' + f(-40 - br) + ' C-176 ' + f(-40 - br) + ' -176 40 -150 40 L50 40 C80 40 84 ' + f(-40 - br) + ' 50 ' + f(-40 - br) + ' Z" fill="url(#hatch)"/>';
  g += '<path d="M-110 ' + f(-38 - br) + ' L-40 38 M-40 ' + f(-40 - br) + ' L30 38 M20 ' + f(-40 - br) + ' L60 10" stroke="' + (o.col2 || BLKD) + '" stroke-width="3" fill="none"/>';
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

// ══ مكتبة فيديو البانيو ══════════════════════════════════════
// الحمّام من الجنب (رسمة مشتركة): الحيطة بالبلاط، البانيو مقطوع (قطاع) والمية جواه، والصالة على الشمال (x < -40).
var TILE = "#dfe9e6", TILED = "#c3d4cf", TUBC = "#f7f5ef", TUBIN = "#e7eef0", WATER = "#8fc8e3", WATERD = "#5f9fc2", HALL = "#efe2c8", HOT = "#d8483f", COLD = "#4f8fc4", TOWEL = "#f2f0e6", TOWELD = "#c9c2ae";
var FLOOR = 900, TX0 = 270, TX1 = 630, TRIM = 720, IN0 = 288, IN1 = 612, INB = 884;
function waterSurf(x0, x1, y, t, a) { var d = "M" + f(x0) + " " + f(y); for (var x = x0; x <= x1; x += 12) d += " L" + f(x) + " " + f(y + Math.sin(x * 0.05 + t * 3) * a + Math.sin(x * 0.11 - t * 2) * a * 0.5); return d; }
function bathroom(t, o) {
  o = o || {}; var s = paper();
  // الصالة على الشمال
  s += R(-700, 160, 660, 740, HALL, 0) + R(-700, 160, 660, 740, "url(#hatch)", 0) + R(-700, FLOOR, 2100, 600, "#d9c29a", 0) + line(-700, FLOOR, 1400, FLOOR, INK, 3);
  s += R(-640, 420, 150, 480, "#b98a5a", 2.4, 4) + circle(-512, 670, 8, "#f2c14e", false, 2) + R(-626, 440, 122, 200, "url(#hatch)", 0);   // باب الشقة
  s += R(-260, 720, 140, 16, "#b98a5a", 2.2, 3) + R(-250, 736, 12, 164, "#a37845", 1.8) + R(-142, 736, 12, 164, "#a37845", 1.8);   // ترابيزة صغيرة
  // الحمّام: بلاط
  s += R(0, 160, 760, 740, TILE, 0);
  var g = ""; for (var yy = 180; yy < FLOOR; yy += 60) g += line(0, yy, 760, yy, TILED, 2); for (var xx = 0; xx < 760; xx += 60) g += line(xx, 160, xx, FLOOR, TILED, 2); s += g;
  s += R(-40, 160, 40, 740, PUTTY, 2.4) + R(-40, 160, 40, 740, "url(#hatch)", 0);   // الحيطة بين الأوضتين
  // رف وعليه الموبايل
  s += R(30, 450, 130, 14, "#b98a5a", 2.2, 3);
  var ringK = o.ring ? 1 : 0, sh = ringK * Math.sin(t * 40) * 2;
  if (!o.noPhone) { s += G(95 + sh, 412, 1, R(-16, -30, 32, 58, "#2f3640", 2.2, 6) + R(-12, -24, 24, 42, o.ring ? "#9fd8f0" : "#58606b", 0, 3), sh * 2);
    if (o.ring) for (var i = 0; i < 3; i++) { var p = (t * 1.4 + i / 3) % 1; s += op(1 - p, '<path d="M' + f(125 + p * 30) + ' ' + f(380 - p * 10) + ' q' + f(12 + p * 14) + ' ' + f(30) + ' 0 ' + f(60 + p * 20) + '" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-linecap="round"/>'); } }
  // الحنفية
  s += R(650, 560, 70, 14, "#b8bcc0", 2.2, 5) + '<path d="M660 567 C620 567 600 580 600 620" stroke="' + INK + '" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M660 567 C620 567 600 580 600 620" stroke="#c9cdd2" stroke-width="12" fill="none" stroke-linecap="round"/>';
  s += circle(690, 520, 15, HOT, false, 2.2) + circle(730, 520, 15, COLD, false, 2.2);
  if (o.hot) s += '<circle cx="690" cy="520" r="' + f(40 + 6 * Math.sin(t * 6)) + '" fill="url(#glowO)" opacity="' + f(0.8 * o.hot) + '"/>';
  return s;
}
// البانيو (قطاع): level = مستوى المية (y)، inner = اللي جوه البانيو (بيترسم قبل المية)، front = اللي قدام المية
function tub(t, o) {
  o = o || {}; var lv = o.level == null ? 820 : o.level, a = o.calm ? 1.2 : 3.2, s = "";
  s += '<path d="M' + TX0 + ' ' + TRIM + ' L' + TX0 + ' 860 Q' + TX0 + ' 902 312 902 L588 902 Q' + TX1 + ' 902 ' + TX1 + ' 860 L' + TX1 + ' ' + TRIM + ' Z" fill="' + TUBC + '" stroke="' + INK + '" stroke-width="2.6"/>';
  s += '<path d="M' + TX0 + ' ' + TRIM + ' L' + TX0 + ' 860 Q' + TX0 + ' 902 312 902 L588 902 Q' + TX1 + ' 902 ' + TX1 + ' 860 L' + TX1 + ' ' + TRIM + ' Z" fill="url(#hatch)"/>';
  s += '<path d="M' + IN0 + ' ' + TRIM + ' L' + IN0 + ' 860 Q' + IN0 + ' ' + INB + ' 314 ' + INB + ' L586 ' + INB + ' Q' + IN1 + ' ' + INB + ' ' + IN1 + ' 860 L' + IN1 + ' ' + TRIM + ' Z" fill="' + TUBIN + '" stroke="' + INK + '" stroke-width="2"/>';
  if (o.tap) { var st = o.tapCol || WATER; s += '<path d="M600 630 L600 ' + f(lv) + '" stroke="' + st + '" stroke-width="10" stroke-dasharray="14 6" stroke-dashoffset="' + f(-t * 120) + '" opacity=".85"/>'; }
  s += o.inner || "";
  if (lv < INB - 2) {
    var id = "tw" + (++CLIPN);
    s += '<clipPath id="' + id + '"><path d="M' + IN0 + ' 600 L' + IN0 + ' 860 Q' + IN0 + ' ' + INB + ' 314 ' + INB + ' L586 ' + INB + ' Q' + IN1 + ' ' + INB + ' ' + IN1 + ' 860 L' + IN1 + ' 600 Z"/></clipPath>';
    s += '<g clip-path="url(#' + id + ')"><path d="' + waterSurf(IN0 - 10, IN1 + 10, lv, t, a) + ' L' + (IN1 + 10) + ' 900 L' + (IN0 - 10) + ' 900 Z" fill="' + (o.water || WATER) + '" opacity=".6"/>' + '<path d="' + waterSurf(IN0 - 10, IN1 + 10, lv, t, a) + '" stroke="' + WATERD + '" stroke-width="3" fill="none"/>' + (o.inWater || "") + '</g>';
  }
  s += R(TX0 - 14, TRIM - 10, 34, 16, TUBC, 2.4, 6) + R(TX1 - 20, TRIM - 10, 34, 16, TUBC, 2.4, 6);
  s += R(300, 900, 26, 10, "#b8bcc0", 2, 3) + R(574, 900, 26, 10, "#b8bcc0", 2, 3);
  return s + (o.front || "");
}
// البيبي قاعد من الجنب (وشه لليمين). الأصل تحت مقعدته. o: fall (0..1 بيقع على ضهره)، xray، heavy، neck، lungW، sleep، cry، smile، worry
function babySide(x, y, s, t, o) {
  o = o || {}; var ang = -84 * ease(o.fall || 0), sw = Math.sin(t * 3) * 3 * (1 - (o.fall || 0)), g = "", up = "";
  g += tube([[0, -16], [66, -30 + sw * 0.5], [126, -16]], 28, SKINB) + E(138, -20, 14, 10, SKINB, 2);
  up += tube([[-6, -104], [14, -66], [36 + sw, -48]], 20, SKINS);
  up += E(0, -66, 40, 56, SKINB, 2.4) + '<path d="M-24 -40 q8 10 20 6" stroke="' + SKINS + '" stroke-width="2" fill="none"/>' + circle(18, -56, 3, SKINS, false, 0);
  if (o.xray) {
    var w = clamp(o.lungW || 0);
    [[-8, -86], [14, -86]].forEach(function (c) { up += E(c[0], c[1], 13, 22, "#f3c2c0", 1.8, ' opacity=".9"'); if (w > 0) up += E(c[0], c[1] + 22 * (1 - w), 12, 21 * w, WATER, 0, ' opacity=".95"'); });
    up += tube([[3, -118], [3, -102], [-6, -96]], 4, "#f3c2c0") + tube([[3, -102], [14, -96]], 4, "#f3c2c0");
  }
  up += R(-10, -132, 22, 26, SKINB, 2);
  if (o.neck) up += '<rect x="-16" y="-134" width="34" height="30" rx="8" fill="none" stroke="' + RED + '" stroke-width="' + f(3 + 2 * Math.sin(t * 8)) + '"/>' + tube([[-10, -128], [-12, -110]], 5, MUSC) + tube([[12, -128], [14, -110]], 5, MUSC);
  if (o.heavy) up += '<circle cx="6" cy="-164" r="' + f(70 + 5 * Math.sin(t * 5)) + '" fill="url(#glowO)" opacity="' + f(0.8 * o.heavy) + '"/>';
  up += G(6, -164, 1, babyHead({ sleep: o.sleep, cry: o.cry, smile: o.smile, worry: o.worry }, t));
  up += tube([[8, -104], [30, -68], [56 + sw, -56]], 20, SKINB) + circle(60 + sw, -56, 10, SKINB, false, 2);
  g += '<g transform="rotate(' + f(ang) + ' 0 -16)">' + up + '</g>';
  return G(x, y, s, g);
}
var BX0 = 430, BS0 = 0.75;
function baby(t, o) { return babySide(BX0, INB, BS0, t, o); }
// إيد الأم على ضهر البيبي (مسار الدراع جوه رسمة الأم: الأم عند 170,900 وحجمها 1.05)
var MX = 170, MS = 1.05;
function ml(wx, wy) { return [(wx - MX) / MS, (wy - FLOOR) / MS]; }
function stopwatch(x, y, r, sec, t, k, col) {
  k = pop(k == null ? 1 : k); if (k <= 0) return ""; col = col || ORANGE;
  var a = (sec % 60) / 60 * 360, m = Math.floor(sec / 60), ss = Math.floor(sec % 60), txt = ar(m) + ":" + ar(ss < 10 ? "0" + ss : ss);
  var g = R(-10, -r - 22, 20, 16, GREY, 2, 3) + circle(0, 0, r, BONE, false, 3) + '<path d="M0 0 L0 ' + f(-r) + ' A' + r + ' ' + r + ' 0 ' + (a > 180 ? 1 : 0) + ' 1 ' + f(Math.sin(a * Math.PI / 180) * r) + ' ' + f(-Math.cos(a * Math.PI / 180) * r) + ' Z" fill="' + col + '" opacity=".3"/>';
  for (var i = 0; i < 12; i++) { var b = i * 30 * Math.PI / 180; g += line(Math.sin(b) * r * 0.82, -Math.cos(b) * r * 0.82, Math.sin(b) * r * 0.94, -Math.cos(b) * r * 0.94, INK, 2.4); }
  g += line(0, 0, Math.sin(a * Math.PI / 180) * r * 0.78, -Math.cos(a * Math.PI / 180) * r * 0.78, col, 5) + circle(0, 0, 6, INK, false, 0);
  return G(x, y, k, g) + nb(txt, x, y + r + 40, k, 22);
}
function speaker(x, y, s, muted, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var g = shape("M-30 -14 L-12 -14 L10 -34 L10 34 L-12 14 L-30 14 Z", BONE, false, 3); if (muted) g += '<path d="M24 -18 L56 18 M56 -18 L24 18" stroke="' + ORANGE + '" stroke-width="7" stroke-linecap="round"/>'; else g += '<path d="M22 -16 q14 16 0 32 M34 -28 q24 28 0 56" stroke="' + INK + '" stroke-width="4" fill="none" stroke-linecap="round"/>'; return G(x, y, k * (s || 1), g); }
function bubblesUp(x, y, t, n, k, h) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < n; i++) { var p = (t * 0.7 + hsh(i) ) % 1; s += op(k * (1 - p), circle(x + Math.sin(t * 3 + i) * 8 + (hsh(i + 5) - 0.5) * 30, y - p * (h || 80), 4 + hsh(i + 2) * 5, "#e8f6fc", false, 1.6)); } return s; }
function brain(x, y, s, t, light) {
  var g = shape("M-130 20 C-150 -50 -100 -110 -20 -112 C40 -126 120 -100 136 -40 C150 10 120 60 60 66 C20 90 -60 84 -100 60 C-120 50 -128 36 -130 20 Z", "#f0b8b8", true, 2.6);
  g += '<path d="M-100 -40 q30 -20 50 4 q20 -30 50 -6 q24 -24 56 6 M-110 10 q30 -16 56 4 q30 -24 60 0 q24 -18 60 8 M-60 50 q20 -16 46 2 q24 -16 50 0" stroke="#b87a7a" stroke-width="3" fill="none"/>';
  g += E(70, 80, 46, 26, "#e9a9a9", 2.4) + '<path d="M40 70 q14 -6 30 0 q14 -6 30 2" stroke="#b87a7a" stroke-width="2.4" fill="none"/>' + R(10, 66, 26, 70, "#e9a9a9", 2.4, 10);
  for (var i = 0; i < 14; i++) { var px = -110 + hsh(i) * 230, py = -90 + hsh(i + 9) * 150; if (py > 50 && px > 20) continue; var on = clamp(light * 1.3 - hsh(i + 3) * 0.5) * (0.6 + 0.4 * Math.sin(t * 6 + i)); g += op(on, '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="16" fill="url(#glowO)"/>' + circle(px, py, 5, "#f2c14e", false, 1.4)); }
  return G(x, y, s, g);
}
function skinBlock(x, y, w, layers, heat, t, title) {
  var s = "", yy = y, cols = ["#f3d3bd", "#e8a98f", "#f4e3a4"], tot = layers.reduce(function (a, b) { return a + b; }, 0);
  layers.forEach(function (h, i) { s += R(x, yy, w, h, cols[i], 2.2, 0) + (i == 1 ? R(x, yy, w, h, "url(#hatch)", 0, 0) : ""); yy += h; });
  var hd = Math.min(tot, heat); if (hd > 0) s += '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(hd) + '" fill="' + RED + '" opacity="' + f(0.45 + 0.1 * Math.sin(t * 8)) + '"/>';
  for (var i = 0; i < 5; i++) { var p = (t * 0.9 + i / 5) % 1; s += op(Math.sin(p * Math.PI) * (heat > 0 ? 1 : 0), '<path d="M' + f(x + 20 + i * (w - 40) / 4) + ' ' + f(y - 10 - p * 40) + ' q8 -10 0 -20" stroke="' + RED + '" stroke-width="3" fill="none"/>'); }
  return s + T(title, x + w / 2, y + tot + 50, 30, INK, 800);
}
function stool(x, y) { return R(x - 60, y - 110, 120, 16, "#b98a5a", 2.4, 4) + R(x - 50, y - 94, 12, 94, "#a37845", 2) + R(x + 38, y - 94, 12, 94, "#a37845", 2); }
function towelStack(x, y, s) { return G(x, y, s, R(-50, -24, 100, 24, TOWEL, 2.2, 8) + R(-50, -24, 100, 24, "url(#hatch)", 0, 8) + line(-50, -8, 50, -8, TOWELD, 3) + R(-46, -46, 92, 22, "#e6b8c3", 2.2, 8) + line(-46, -32, 46, -32, "#c98d9b", 3)); }
function onesie(x, y, s) { return G(x, y, s, shape("M-30 -50 L-12 -56 Q0 -46 12 -56 L30 -50 L48 -30 L36 -18 L26 -28 L26 20 Q14 40 0 30 Q-14 40 -26 20 L-26 -28 L-36 -18 L-48 -30 Z", ONES, true, 2.2)); }
function soap(x, y, s) { return G(x, y, s, R(-20, -60, 40, 60, "#f2c14e", 2.2, 8) + R(-8, -76, 16, 18, "#e0a82e", 2, 3) + R(-4, -84, 26, 8, "#e0a82e", 2, 3) + circle(-6, -30, 6, "#fff", false, 0)); }
function seat(x, y, s) { return G(x, y, s, R(-70, -10, 140, 12, "#7fc3c9", 2.2, 5) + R(-60, -86, 12, 80, "#7fc3c9", 2.2, 5) + R(48, -86, 12, 80, "#7fc3c9", 2.2, 5) + E(0, -96, 80, 18, "none", 6).replace('stroke="' + INK + '"', 'stroke="#5aa5ad"') + circle(-60, 4, 10, "#f08a5d", false, 2) + circle(60, 4, 10, "#f08a5d", false, 2)); }
function movieCam(x, y, s, t) { var g = line(-30, 0, -60, 120, INK, 4) + line(0, 0, 0, 124, INK, 4) + line(30, 0, 60, 120, INK, 4) + R(-50, -60, 100, 60, "#5b5f66", 2.4, 6) + R(50, -46, 30, 30, "#3e4248", 2.2, 3) + circle(84, -31, 12, "#9fd8f0", false, 2);
  [[-26, -84], [26, -84]].forEach(function (c) { g += circle(c[0], c[1], 24, "#3e4248", false, 2.4) + G(c[0], c[1], 1, line(-18, 0, 18, 0, "#c9cdd2", 3) + line(0, -18, 0, 18, "#c9cdd2", 3), t * 200); }); return G(x, y, s, g); }
function sea(t, y0) { var s = ""; for (var i = 0; i < 3; i++) s += '<path d="' + waterSurf(-200, 900, y0 + i * 30, t + i, 6) + ' L900 ' + (y0 + 200) + ' L-200 ' + (y0 + 200) + ' Z" fill="' + (i ? WATER : "#a9d6ea") + '" opacity="' + (0.7 - i * 0.12) + '" stroke="' + WATERD + '" stroke-width="2"/>'; return s; }

function armW(P, inHand) { var h = P[P.length - 1]; return G(MX, FLOOR, MS, tube(P, 22, BLOUSE) + circle(h[0], h[1], 11, SKINB, false, 2) + (inHand || "")); }
var BACK = function (t) { var w = Math.sin(t * 2) * 4; return [[8, -234], [124, -190], [217 + w, -92]]; };
// المشهد الأساسي: الأم بتحمّي البيبي
function bathScene(t, o) {
  o = o || {}; var s = bathroom(t, o);
  if (!o.noMama) s += mama(MX, FLOOR, MS, t, { smile: o.smile == null ? 1 : o.smile, noArm: 1 });
  s += tub(t, { level: o.level, calm: o.calm, tap: o.tap, tapCol: o.tapCol, inner: o.noBaby ? (o.inner || "") : baby(t, o.baby || { smile: 1 }), inWater: o.inWater, front: o.front });
  if (!o.noMama) s += armW(o.arm || BACK(t));
  return s;
}
// المشهد بعد ما الأم سابته: البيبي لوحده
function aloneScene(t, fall, o) {
  o = o || {}; var s = bathroom(t, { noPhone: o.noPhone });
  s += tub(t, { calm: true, inner: baby(t, Object.assign({ fall: fall, sleep: fall > 0.5, worry: fall > 0.1 && fall < 0.5 }, o.baby || {})), inWater: bubblesUp(300, 830, t, 5, o.bub == null ? fall : o.bub, 60) });
  return s;
}
function hallMama(x, t, o) { o = o || {}; var ph = G(24, -478, 1, R(-9, -18, 18, 36, "#2f3640", 2, 4)); return mama(x, FLOOR, MS, t, { stand: 1, smile: o.smile == null ? 1 : o.smile, armP: [[8, -434], [56, -380], [26, -470]], inHand: ph }); }

// ══ المشاهد ══════════════════════════════════════════════
// 0: الأم بتحمّي البيبي، والموبايل بيرن
shot(0, camMove([300, 660, 1.15], [320, 680, 1.25]), function (u, d, t) {
  var s = bathScene(t, { ring: u > 0.6 });
  return s + tag("ولا حتى ثانية!", 380, 470, (u - 2.0) / 0.4, ORANGE, 36) + stopwatch(540, 590, 40, u * 2 % 60, t, (u - 2.2) / 0.4);
});
// 1: المية مش واصلة لركبتك
shot(1, camMove([300, 690, 1.12], [320, 710, 1.22]), function (u, d, t) {
  var s = bathroom(t) + mama(MX - 30, FLOOR, MS, t, { stand: 1, hand: [60, -230] }) + tub(t, { inner: baby(t, { smile: 1 }) });
  var k1 = ease((u - 0.5) / 0.6), k2 = ease((u - 1.3) / 0.6);
  s += op(k1, line(60, 760, 660, 760, ORANGE, 4, ' stroke-dasharray="14 8"')) + tag("ركبتك", 200, 730, (u - 0.6) / 0.4, ORANGE, 24);
  s += op(k2, line(250, 820, 660, 820, BLUE, 4, ' stroke-dasharray="14 8"')) + tag("المية", 470, 860, (u - 1.4) / 0.4, BLUE, 24);
  return s + qMark(470, 580, (u - 1.9) / 0.4, t, 0.8);
});
// 2: خمسة سنتي مية بس
shot(2, camMove([450, 800, 1.5], [470, 820, 1.85]), function (u, d, t) {
  var lv = lerp(884, 820, ease((u - 0.3) / 1.4)), s = bathroom(t) + tub(t, { level: lv, tap: u < 1.8, inner: baby(t, { smile: 1 }) });
  var k = ease((u - 1.0) / 0.5), r = "";
  r += R(586, 724, 20, 160, BONE, 2.2, 3); for (var i = 0; i <= 12; i++) r += line(586, INB - i * 12.8, 586 + (i % 5 ? 8 : 14), INB - i * 12.8, INK, 1.6);
  s += op(k, r + '<rect x="587" y="' + f(lv) + '" width="18" height="' + f(INB - lv) + '" fill="' + ORANGE + '" opacity=".5"/>');
  return s + nb("٥ سم", 520, 700, (u - 1.8) / 0.4, 24) + op(clamp((u - 1.8) / 0.4), arrow(560, 712, 590, 760, ORANGE, 4, 1));
});
// 3: راسه تقيلة
shot(3, camMove([420, 780, 1.6], [420, 760, 1.9]), function (u, d, t) {
  var hv = clamp((u - 0.8) / 0.6), s = bathroom(t) + tub(t, { inner: baby(t, { xray: 1, heavy: hv, smile: 1 }) });
  var hx = BX0 + 6 * BS0, hy = INB - 164 * BS0;
  s += op(hv, arrow(hx, hy + 30, hx, hy + 30 + 50 * ease((u - 1.0) / 0.5), ORANGE, 6, 1));
  return s + tag("راسه تقيلة", 430, 600, (u - 1.4) / 0.4, ORANGE, 24);
});
// 4: ربع طوله، والكبير تُمن (بالشخصيات: البيبي والأم استايل ٢)
shot(4, camMove([310, 640, 1.15], [310, 650, 1.22]), function (u, d, t) {
  var s = paper() + R(-300, 940, 1240, 400, "#e6d6b6", 0) + line(-300, 940, 940, 940, INK, 3);
  // البيبي (من قدام): من 656 لـ940، يعني ٤ وحدات كل وحدة ٧١
  var bs = 0.6, by = 940 - 262 * bs, bTop = by - 184 * bs, bU = (940 - bTop) / 4, bx = 180;
  s += '<circle cx="' + bx + '" cy="' + f(by - 128 * bs) + '" r="' + f(70 * (1 + 0.06 * Math.sin(t * 5))) + '" fill="url(#glowO)" opacity="' + f(0.8 * clamp((u - 1.0) / 0.4)) + '"/>';
  s += babyTop(bx, by, bs, t, { eyes: "open", armR: 0.6, armL: 0.6, kick: 1 });
  // الأم واقفة: من 275 لـ940، يعني ٨ وحدات
  var ms = 1.2, mx = 420, mTop = 940 - 554 * ms, mU = (940 - mTop) / 8;
  s += op(ease(u / 0.6), mama(mx, 940, ms, t, { stand: 1, smile: 1, hand: [60, -230] }));
  s += op(clamp((u - 2.6) / 0.4), '<circle cx="' + f(mx + 6 * ms) + '" cy="' + f(940 - 518 * ms) + '" r="' + f(56 * (1 + 0.06 * Math.sin(t * 5))) + '" fill="url(#glowO)" opacity=".7"/>');
  // مساطر الوحدات: أول بلوك (الراس) برتقالي
  [[bx - 105, bTop, bU, 4, u - 0.6], [mx + 115, mTop, mU, 8, u - 2.4]].forEach(function (q) { for (var i = 0; i < q[3]; i++) { var kk = clamp((q[4] - i * 0.12) / 0.3); s += op(kk, R(q[0] - 12, q[1] + i * q[2] + 3, 24, q[2] - 6, i == 0 ? ORANGE : BONE, 2, 4)); } });
  s += op(clamp((u - 1.0) / 0.4), line(bx - 90, bTop + bU, bx + 60, bTop + bU, ORANGE, 3, ' stroke-dasharray="8 6"'));
  s += op(clamp((u - 2.8) / 0.4), line(mx - 50, mTop + mU, mx + 100, mTop + mU, ORANGE, 3, ' stroke-dasharray="8 6"'));
  return s + nb("١ / ٤", bx, bTop - 60, (u - 1.2) / 0.4, 26) + nb("١ / ٨", mx - 40, mTop - 50, (u - 3.2) / 0.4, 26);
});
// 5: رقبته ضعيفة، ووشه نزل في المية
shot(5, camMove([420, 790, 1.6], [400, 810, 1.85]), function (u, d, t) {
  var fl = ease((u - 1.6) / 1.0), s = aloneScene(t, fl, { baby: { neck: clamp((u - 0.4) / 0.4), cry: fl > 0 && fl < 0.6 }, bub: fl });
  s += label(BX0, INB - 120 * BS0, 520, 650, "عضلات ضعيفة", RED, ease((u - 0.6) / 0.5), 20);
  s += op(clamp((u - 2.8) / 0.4), arrow(330, 850, 330, 760, ORANGE, 5, 1)) + crossMark(330, 790, 0.7, (u - 3.2) / 0.3);
  return s;
});
// 6: الغرق ساكت
shot(6, camMove([400, 720, 1.35], [410, 740, 1.45]), function (u, d, t) {
  var s = aloneScene(t, 1, { bub: 0.5 });
  return s + speaker(450, 600, 1.4, true, (u - 0.6) / 0.4) + tag("ساكت", 450, 500, (u - 1.0) / 0.4, ORANGE, 34);
});
// 7: مفيش صريخ ولا ترفيص ولا رش مية
shot(7, camMove([400, 720, 1.4], [400, 720, 1.3]), function (u, d, t) {
  var s = aloneScene(t, 1, { bub: 0.4 });
  ["صريخ", "ترفيص", "رش مية"].forEach(function (w, i) { var x = 260 + i * 140, y = 470 + (i % 2) * 80; s += bubble(w, x, y, (u - 0.2 - i * 0.6) / 0.35, 28, 0) + crossMark(x + 50, y - 34, 0.45, (u - 0.5 - i * 0.6) / 0.3); });
  return s;
});
// 8: المية بتدخل بدل الهوا
shot(8, camMove([390, 820, 1.8], [380, 830, 2.1]), function (u, d, t) {
  var w = clamp((u - 0.8) / 2.0), s = aloneScene(t, 1, { baby: { xray: 1, lungW: w }, bub: 1 });
  s += arrows(t, 270, 760, 300, 830, 3, WATERD, 18);
  s += tag("المية", 330, 700, (u - 0.4) / 0.4, BLUE, 18) + T("هوا", 450, 724, 22, INK, 800) + crossMark(488, 700, 0.3, (u - 1.2) / 0.3);
  return s;
});
// 9: الأم في الأوضة اللي جنبه ومش سامعة حاجة
shot(9, function (u, d) { var k = ease(u / (d * 0.45)); return [lerp(400, -40, k), lerp(720, 640, k), lerp(1.3, 0.66, k)]; }, function (u, d, t) {
  var s = aloneScene(t, 1, { noPhone: 1, bub: 0.4 }) + hallMama(-300, t);
  s += bubble("ألو… أيوه!", -250, 360, (u - 0.8) / 0.4, 40, -40);
  return s + speaker(400, 480, 1.4, true, (u - 2.2) / 0.4);
});
// 10: دقيقتين
shot(10, camMove([430, 760, 1.5], [420, 780, 1.6]), function (u, d, t) {
  var sec = lerp(0, 120, ease((u - 0.2) / 1.6)), s = aloneScene(t, 1, { bub: lerp(1, 0.1, sec / 120) });
  return s + stopwatch(430, 560, 54, sec, t, 1) + tag("دقيقتين", 430, 440, (u - 1.6) / 0.4, ORANGE, 24);
});
// 11: أربع دقايق، والمخ بيتأذى
shot(11, camMove([320, 620, 1.15], [320, 630, 1.22]), function (u, d, t) {
  var sec = lerp(120, 240, ease(u / 2.2)), s = paper();
  s += brain(320, 640, 1.5, t, lerp(1, 0.1, ease((u - 1.4) / 2.0)));
  s += stopwatch(500, 330, 50, sec, t, 1);
  s += op(clamp(1 - (u - 1.0) / 1.0), '<g>' + dots(t, 160, 380, 140, 120, 8, BLUE, 30) + '</g>') + T("O₂", 210, 340, 40, BLUE, 900) + crossMark(250, 300, 0.4, (u - 1.2) / 0.3);
  return s + tag("المخ", 320, 930, (u - 2.2) / 0.4, ORANGE, 32);
});
// 12: نفس المدة اللي بتردي فيها على التليفون أو تفتحي الباب
shot(12, camMove([-280, 640, 1.0], [-400, 660, 1.08]), function (u, d, t) {
  var s = bathroom(t, { noPhone: 1 }) + tub(t, { calm: true }) + hallMama(-300, t);
  var bell = clamp((u - 1.8) / 0.3) * (Math.sin(t * 30) * 0.5 + 0.5);
  s += op(clamp((u - 1.8) / 0.3), G(-560, 420, 1, shape("M-22 14 C-22 -10 -16 -26 0 -26 C16 -26 22 -10 22 14 L28 20 L-28 20 Z", "#f2c14e", false, 2.4) + circle(0, 26, 6, INK, false, 0), bell * 14));
  return s + stopwatch(-160, 360, 46, lerp(0, 240, ease(u / d)), t, (u - 0.3) / 0.4) + tag("التليفون", -300, 260, (u - 0.8) / 0.4, ORANGE, 26) + tag("الباب", -560, 330, (u - 2.2) / 0.4, ORANGE, 26);
});
// 13: المية السخنة
shot(13, camMove([520, 700, 1.3], [600, 640, 1.8]), function (u, d, t) {
  var h = clamp((u - 0.6) / 0.6), s = bathScene(t, { hot: h, tap: true, tapCol: "#e9a49c", smile: 0 });
  return s + heatWaves(600, 660, t, h) + tag("سخنة", 650, 440, (u - 1.4) / 0.4, ORANGE, 24);
});
// 14: جلده أرق، و٦٠ درجة بتحرق في ٣ ثواني
shot(14, camMove([320, 620, 1.05], [320, 630, 1.1]), function (u, d, t) {
  var s = paper(), sec = clamp((u - 3.0) / 3.0) * 3, heat = clamp((u - 3.0) / 3.0);
  s += skinBlock(80, 470, 200, [26, 90, 60], heat * 120, t, "جلدك") + skinBlock(360, 470, 200, [12, 46, 40], heat * 160, t, "جلد الطفل");
  s += label(560, 476, 610, 380, "أرق", BLUE, ease((u - 1.0) / 0.5), 22);
  s += thermo(320, 920, 0.6, clamp((u - 2.4) / 0.8), t) + nb("٦٠°", 410, 880, (u - 2.8) / 0.4, 24);
  return s + nb(ar(Math.min(3, Math.floor(sec + 0.0001) + (sec > 0 ? 1 : 0))) + " / ٣ ثواني", 320, 300, (u - 3.0) / 0.4, 28);
});
// 15: طب أعمل إيه؟
shot(15, camMove([300, 680, 1.25], [300, 680, 1.32]), function (u, d, t) {
  var s = bathroom(t) + mama(MX - 20, FLOOR, MS, t, { stand: 1, hand: [60, -230], smile: 0 }) + tub(t, { level: INB });
  return s + qMark(330, 420, u / 0.3, t, 1.0);
});
// 16: جهّز الفوطة والهدوم والصابون قبلها
shot(16, camMove([260, 760, 1.5], [200, 780, 1.75]), function (u, d, t) {
  var s = bathroom(t, { noPhone: 1 }) + tub(t, { level: 840, calm: true }) + stool(140, FLOOR);
  s += pbub(100, FLOOR - 110, (u - 0.2) / 0.35, towelStack(0, 0, 0.9)) + pbub(180, FLOOR - 110, (u - 0.8) / 0.35, onesie(0, -26, 0.7)) + pbub(140, FLOOR - 150, (u - 1.3) / 0.35, soap(0, 0, 0.6));
  return s + check(140, 640, (u - 2.4) / 0.3) + tag("قبل", 140, 570, (u - 2.6) / 0.4, OLIVE, 28);
});
// 17: جرّب المية بكوعك
shot(17, camMove([320, 740, 1.3], [340, 760, 1.45]), function (u, d, t) {
  var dip = ease((u - 0.2) / 0.8), el = ml(lerp(300, 340, dip), lerp(740, 840, dip)), hd = ml(lerp(300, 290, dip), lerp(660, 700, dip));
  var s = bathroom(t, { noPhone: 1 }) + mama(MX, FLOOR, MS, t, { noArm: 1 }) + tub(t, { level: 820 }) + armW([[8, -234], el, hd]);
  s += thermo(560, 800, 0.45, 0.35, t) + nb("٣٧°", 490, 660, (u - 1.6) / 0.4, 22);
  return s + label(lerp(300, 340, dip), lerp(740, 836, dip), 470, 700, "الكوع", OLIVE, ease((u - 0.8) / 0.5), 20);
});
// 18: إيدك عليه أو على بُعد دراع
shot(18, camMove([290, 700, 1.3], [300, 700, 1.2]), function (u, d, t) {
  var s = bathScene(t), k = ease((u - 0.4) / 0.8), sx = MX + 8 * MS, sy = FLOOR - 234 * MS, r = 250 + 4 * Math.sin(t * 5);
  s += op(k, '<circle cx="' + f(sx) + '" cy="' + f(sy) + '" r="' + f(r) + '" fill="' + OLIVE + '" opacity=".12" stroke="' + OLIVE + '" stroke-width="4" stroke-dasharray="14 10"/>');
  return s + tag("بُعد دراع", 330, 470, (u - 0.7) / 0.4, OLIVE, 26) + check(470, 560, (u - 1.1) / 0.3);
});
// 19: لو لازم تقوم، لفّه في الفوطة وخده معاك
shot(19, camMove([300, 680, 1.25], [170, 660, 1.15]), function (u, d, t) {
  var x = lerp(200, 20, ease((u - 1.2) / 1.2));
  var s = bathroom(t, { ring: u < 1.0, noPhone: u > 1.2 }) + tub(t, { level: 820, calm: true });
  // البيبي ملفوف في الفوطة على صدرها: راسه على اليمين وفوق شوية، ودراعها اللي قدام شايله من تحت
  var bund = G(40, -372, 0.62, bundleSide(0, 0, 1, t, { col: TOWEL, col2: TOWELD, rot: -75 }), -12);
  s += mama(x, FLOOR, MS, t, { stand: 1, smile: 1, under: bund, armP: [[8, -434], [20, -330], [100, -348]] });
  return s + tag("خده معاك", x + 90, 250, (u - 1.4) / 0.4, OLIVE, 28) + check(x + 230, 380, (u - 1.8) / 0.3);
});
// ══ الأخ الكبير: نفس ولد فيديو المقارنة (تيشيرت أزرق) ══
var KIDSH0 = "#4f9a6a", BRO = "#5a9bd5", KIDPA = "#5c7590", HAIRC = "#2f2a26", SNEAK = "#e07a2e", SHORTS = "#c9a26a";
function kid(x, y, s, t, o) {
  o = o || {}; var KIDSH = o.shirt || KIDSH0, g = "", sh = (o.shake || 0) * Math.sin(t * 38) * 2.2, br = Math.sin(t * 2.4) * 1.2;
  var lg = function (a, col) { return '<path d="M0 -130 L' + f(a) + ' -10" stroke="' + INK + '" stroke-width="25" stroke-linecap="round"/><path d="M0 -130 L' + f(a) + ' -10" stroke="' + col + '" stroke-width="19" stroke-linecap="round"/>' + E(a - 10, -6, 22, 9, "#c84a3a", 2); };
  var main = !o.shirt;
  if (main) {   // الطفل الأساسي: شورت وشراب أبيض وكوتشي برتقالي
    var lg2 = function (a, col) { return '<path d="M0 -110 L' + f(a) + ' -16" stroke="' + INK + '" stroke-width="21" stroke-linecap="round"/><path d="M0 -110 L' + f(a) + ' -16" stroke="' + col + '" stroke-width="15" stroke-linecap="round"/>' + '<path d="M' + f(a * 0.82) + ' -34 L' + f(a) + ' -14" stroke="' + INK + '" stroke-width="20" stroke-linecap="round"/><path d="M' + f(a * 0.82) + ' -34 L' + f(a) + ' -14" stroke="#fff" stroke-width="14" stroke-linecap="round"/>' + shape("M" + f(a - 30) + " -2 C" + f(a - 30) + " -18 " + f(a + 6) + " -22 " + f(a + 14) + " -8 L" + f(a + 14) + " 0 Z", SNEAK, false, 2) + R(a - 32, -3, 48, 6, "#fff", 1.6, 2); };
    g += lg2(8, SKINS) + lg2(-6, SKINB);
    g += shape("M-30 -96 L-32 -146 L32 -146 L30 -96 L4 -96 L0 -112 L-4 -96 Z", SHORTS, true, 2.2);
  } else {
    g += lg(8, "#4c6480") + lg(-6, KIDPA);
    g += shape("M-26 -120 L-30 -142 L30 -142 L26 -120 Z", KIDPA, false, 2.2);
  }
  var bd = "";
  // دراع ورا
  bd += '<path d="M4 -236 L10 -160" stroke="' + INK + '" stroke-width="19" stroke-linecap="round"/><path d="M4 -236 L10 -160" stroke="' + (main ? SKINS : "#c88f2c") + '" stroke-width="14" stroke-linecap="round"/>' + (main ? '<path d="M4 -236 L6 -208" stroke="' + INK + '" stroke-width="21" stroke-linecap="round"/><path d="M4 -236 L6 -208" stroke="#3f7f57" stroke-width="15" stroke-linecap="round"/>' : "") + circle(10, -154, 8, SKINB, false, 1.6);
  bd += shape("M-30 -140 L-32 -236 Q0 -258 32 -236 L30 -140 Z", KIDSH, !main, 2.4);
  if (main) bd += clipD("M-30 -140 L-32 -236 Q0 -258 32 -236 L30 -140 Z", line(-40, -218, 40, -218, "#f4efe0", 7) + line(-40, -192, 40, -192, "#f4efe0", 7) + line(-40, -166, 40, -166, "#f4efe0", 7)) + shape("M-30 -140 L-32 -236 Q0 -258 32 -236 L30 -140 Z", "none", false, 2.4);
  bd += R(-8, -262, 16, 16, SKINB, 2) + circle(0, -300, 46, SKINB, false, 2.4);
  if (main) { var cu = ""; for (var ci = 0; ci < 9; ci++) { var ca = -2.55 + ci * 0.36; cu += circle(Math.cos(ca) * 40, -300 + Math.sin(ca) * 40, 15, "#4a2c1c", false, 1.8); } bd += cu + circle(26, -316, 16, "#4a2c1c", false, 1.8) + circle(36, -290, 13, "#4a2c1c", false, 1.8); }
  else bd += '<path d="M44 -304 C52 -350 0 -366 -34 -340 C-44 -332 -46 -322 -40 -322 C-20 -334 0 -334 12 -320 C20 -312 30 -298 44 -304 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.8"/>';
  bd += circle(14, -300, 9, SKINB, false, 1.6) + '<path d="M-45 -296 q-10 6 0 12" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>';
  if (o.closed || o.ears) bd += '<path d="M-30 -306 q-7 5 -14 0" stroke="' + INK + '" stroke-width="2.8" fill="none" stroke-linecap="round"/>';
  else if (o.scared) bd += circle(-24, -306, 6.5, "#fff", false, 1.8) + circle(-27, -306, 3.2, INK, false, 0);
  else bd += circle(-26, -306, 4, INK, false, 0);
  bd += o.scared || o.ears ? line(-18, -324, -34, -318, INK, 2.6) : line(-18, -322, -34, -322, INK, 2.4);
  bd += circle(-12, -284, 8, "#f0a58e", false, 0);
  if (o.smile) bd += '<path d="M-36 -276 q8 8 16 0" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  else if (o.scared || o.cry) bd += E(-30, -272, 5, 6.5, "#8a3b3b", 1.6);
  else bd += line(-36, -276, -24, -276, INK, 2.2);
  if (o.cry) { var p = wrap(t * 1.3, 0, 1); bd += op(1 - p, dropS(-26, -290 + p * 40, 0.22, "#bfe0ef")); }
  // الدراع اللي قدام
  var hand = o.hand ? o.hand : o.ears ? [10, -300] : (o.hug ? [-50, -200] : [-6, -156]);
  bd += '<path d="M-4 -236 Q' + f(o.ears ? -26 : -8) + ' ' + f(o.ears ? -250 : -200) + ' ' + f(hand[0]) + ' ' + f(hand[1]) + '" stroke="' + INK + '" stroke-width="19" stroke-linecap="round" fill="none"/><path d="M-4 -236 Q' + f(o.ears ? -26 : -8) + ' ' + f(o.ears ? -250 : -200) + ' ' + f(hand[0]) + ' ' + f(hand[1]) + '" stroke="' + (main ? SKINB : KIDSH) + '" stroke-width="14" stroke-linecap="round" fill="none"/>' + (main ? '<path d="M-4 -236 L-6 -206" stroke="' + INK + '" stroke-width="21" stroke-linecap="round"/><path d="M-4 -236 L-6 -206" stroke="' + KIDSH + '" stroke-width="15" stroke-linecap="round"/>' : "") + circle(hand[0], hand[1], 11, SKINB, false, 1.8);
  g += '<g transform="translate(0 ' + f(br) + ')">' + bd + '</g>';
  return '<g transform="translate(' + f(x + sh) + ' ' + f(y) + ') scale(' + f(o.flip ? -s : s) + ' ' + f(s) + ')">' + g + '</g>';
}
function tablet(x, y, s, t) { return G(x, y, s, R(-34, -24, 68, 48, "#2f3640", 2.4, 6) + R(-28, -18, 56, 36, "#9fd8f0", 0, 3) + circle(-10 + 10 * Math.sin(t * 3), -2, 6, ORANGE, false, 1.4) + R(6, 4, 14, 6, OLIVE, 0, 2)); }
// 20: الكرسي مش حماية، والأخ الكبير مش مراقب
shot(20, camMove([330, 720, 1.25], [330, 730, 1.32]), function (u, d, t) {
  var s = bathroom(t, { noPhone: 1 }) + tub(t, { inner: baby(t, { smile: 1 }), front: seat(BX0 + 10, INB, 0.75) });
  s += kid(150, FLOOR, 1.0, t, { shirt: BRO, smile: 1, flip: 1, hand: [-58, -214] }) + tablet(212, FLOOR - 220, 0.9, t);
  s += crossMark(BX0 + 60, 850, 0.8, (u - 1.0) / 0.3) + tag("مش حماية", 470, 640, (u - 1.1) / 0.4, ORANGE, 24);
  return s + crossMark(150, 720, 1.0, (u - 2.4) / 0.3) + tag("مش مراقب", 215, 500, (u - 2.5) / 0.4, ORANGE, 24);
});
// 21: فضّي البانيو على طول
shot(21, camMove([450, 800, 1.5], [450, 820, 1.7]), function (u, d, t) {
  var dr = ease((u - 0.8) / 2.0), lv = lerp(820, INB, dr), s = bathroom(t, { noPhone: 1 });
  var sp = ""; for (var i = 0; i < 3; i++) sp += '<ellipse cx="560" cy="' + f(INB - 6 - i * 10) + '" rx="' + f(30 - i * 8) + '" ry="5" fill="none" stroke="' + WATERD + '" stroke-width="3" stroke-dasharray="10 6" stroke-dashoffset="' + f(t * 60 * (i + 1)) + '"/>';
  var pl = ease((u - 0.3) / 0.5);
  s += tub(t, { level: lv, inWater: op(1 - dr, sp) }) + '<path d="M560 ' + f(INB - pl * 120) + ' C 600 ' + f(INB - pl * 160) + ' 620 760 ' + TX1 + ' 712" stroke="#9aa0a6" stroke-width="3" fill="none" stroke-dasharray="4 3"/>' + R(548, INB - 8 - pl * 120, 24, 10, "#3e4248", 2, 3);
  return s + tag("فضّي", 450, 650, (u - 1.0) / 0.4, ORANGE, 26) + op(clamp((u - 1.0) / 0.4), arrow(450, 690, 450, 760 + 20 * Math.sin(t * 4), ORANGE, 5, 1));
});
// ══ فرانك بيا: نفس راجل فيديو الدش الساقع (من الجنب، باصص يمين)، بتيشيرت منقذ أحمر وبنطلون كحلي ══
var SKINM = "#e3b58e", SKIND = "#d9a47c", HAIRG = "#3b3a38", LGC = "#d8483f", LGD = "#b0352e", LGS = "#c23f37", GTR = "#3d4a5c", GTRD = "#323d4c", SHOEB = "#4a3426", TEAL = "#3f8f8a", COFFEE = "#5a3a22";
// o: towel (بالفوطة)، gasp (بيشهق)، smile، shiver (بيترعش)، pale (جلده باهت)، wet (نقط مية)
function guyHead(o) {
  var sk = o.pale ? "#ead2bd" : SKINM, s = "";
  s += R(288, 455, 40, 50, sk, 4);
  s += '<path d="M248,400 Q248,330 312,330 Q372,330 376,388 L388,410 L376,416 Q380,450 360,468 Q330,482 296,472 Q250,455 248,400 Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>';
  s += '<path d="M244,398 Q236,318 312,318 Q378,318 380,372 Q372,356 350,352 Q318,348 300,360 Q284,372 284,398 Q276,414 262,422 Q248,416 244,398 Z" fill="' + HAIRG + '" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>';
  s += '<path d="M262,350 Q280,336 300,334 M320,330 Q345,330 362,342 M252,380 Q256,362 270,352" stroke="#b8b4ac" stroke-width="3" fill="none" stroke-linecap="round"/>';
  s += E(292, 408, 11, 15, o.pale ? "#e0c2a8" : SKIND, 4);
  if (o.gasp) { s += circle(352, 393, 9, "#fff", false, 3) + circle(354, 393, 4, INK, false, 0) + '<path d="M336 368 L366 360" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>'; }
  else s += circle(352, 393, 5, INK, false, 0) + '<path d="M338,376 L366,372" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>';
  s += '<path d="M338,436 Q360,426 384,438 Q364,450 338,442 Z" fill="' + HAIRG + '" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>';
  if (o.gasp) s += E(360, 462, 11, 14, "#7a2b2b", 3);
  else if (o.smile) s += '<path d="M344 452 Q358 466 370 450" stroke="' + INK + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  else if (o.chatter) s += '<path d="M344 456 l5 -5 l5 5 l5 -5 l5 5" stroke="' + INK + '" stroke-width="3" fill="none"/>';
  else s += '<path d="M348,456 L366,455" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
  s += '<path d="M300,462 Q330,476 360,466" stroke="#8a7a6a" stroke-width="2" stroke-dasharray="2 6" fill="none"/>';
  return s;
}
function guy(x, y, sc, t, o) {
  o = o || {}; var sh = o.shiver ? Math.sin(t * 46) * 3 * o.shiver : 0, b = Math.sin(t * 2) * 2, s = "";
  var sk = o.pale ? "#ead2bd" : SKINM, skd = o.pale ? "#e0c2a8" : SKIND;
  if (o.towel) {
    s += R(258, 980, 46, 130, skd, 4) + R(304, 980, 50, 130, sk, 4);
    s += '<path d="M245,1105 L312,1105 Q322,1128 306,1135 L245,1135 Z" fill="' + TEAL + '" stroke="' + INK + '" stroke-width="4"/><path d="M298,1105 L376,1105 Q394,1128 376,1136 L298,1136 Z" fill="#4aa39d" stroke="' + INK + '" stroke-width="4"/>';
    s += '<path d="M232,505 Q300,484 368,505 L378,760 L228,760 Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="4"/>';
    s += '<path d="M300,560 Q320,575 345,562 M300,600 Q330,610 350,598" stroke="#8a6a50" stroke-width="2" fill="none"/>';
    if (o.bumps) for (var i = 0; i < 26; i++) s += circle(244 + hash(i) * 120, 520 + hash(i + 5) * 220, 3, skd, false, 1);
    s += '<path d="M215,745 L392,745 L404,1000 L206,1000 Z" fill="#fbfaf6" stroke="' + INK + '" stroke-width="4"/>';
    s += '<rect x="210" y="775" width="188" height="14" fill="' + TEAL + '"/><rect x="208" y="960" width="194" height="14" fill="' + TEAL + '"/>';
    s += '<path d="M360,748 L372,860 L392,850" fill="none" stroke="' + INK + '" stroke-width="3"/>';
    s += '<path d="M304,515 Q348,508 352,548 L348,700 Q346,735 325,740 Q304,735 305,700 Z" fill="' + skd + '" stroke="' + INK + '" stroke-width="4"/>';
  } else {
    s += R(250, 770, 55, 340, GTRD, 4) + R(300, 770, 60, 340, GTR, 4);
    s += '<path d="M240,1105 L310,1105 Q322,1128 305,1135 L240,1135 Z" fill="#3d2a1e" stroke="' + INK + '" stroke-width="4"/><path d="M295,1105 L378,1105 Q398,1128 378,1136 L295,1136 Z" fill="' + SHOEB + '" stroke="' + INK + '" stroke-width="4"/>';
    s += '<path d="M228,505 Q300,482 372,505 L388,782 L222,782 Z" fill="' + LGC + '" stroke="' + INK + '" stroke-width="4"/>';
    s += R(222, 760, 166, 24, LGD, 4);
    if (o.cup) s += '<path d="M302,512 Q348,505 352,545 L372,640 L340,660 L320,560 Z" fill="' + LGS + '" stroke="' + INK + '" stroke-width="4"/>' + G(392, 610, 1.6, R(-20, -26, 40, 46, "#f4efe0", 2.4, 4) + '<path d="M20 -16 q16 0 16 14 q0 14 -16 14" fill="none" stroke="' + INK + '" stroke-width="2.4"/>' + R(-16, -22, 32, 8, COFFEE, 0));
    else s += '<path d="M302,512 Q348,505 352,545 L347,712 L305,712 Z" fill="' + LGS + '" stroke="' + INK + '" stroke-width="4"/>' + R(303, 706, 46, 20, LGD, 4) + E(327, 750, 21, 25, sk, 4);
  }
  s += guyHead(o);
  if (!o.towel) s += '<path d="M276,500 Q308,518 340,500" stroke="#5e1a22" stroke-width="6" fill="none"/>';
  if (o.wet) for (var j = 0; j < 5; j++) { var p = (t * 0.8 + j / 5) % 1; s += op(1 - p, dropS(250 + j * 30, 420 + j * 60 + p * 90, 0.35, WATER)); }
  return '<g transform="translate(' + f(x + sh) + ' ' + f(y) + ') scale(' + f(sc * 0.52) + ') translate(-310 ' + f(-1135 + b) + ')">' + s + '</g>';
}
function swimmer(x, y, t) { var b = Math.sin(t * 2.4) * 6; return circle(x, y + b, 20, SKIN, false, 2.4) + '<path d="M' + (x - 18) + ' ' + f(y - 6 + b) + ' C' + (x - 14) + ' ' + f(y - 26 + b) + ' ' + (x + 16) + ' ' + f(y - 26 + b) + ' ' + (x + 18) + ' ' + f(y - 6 + b) + '" fill="' + HAIRG + '" stroke="' + INK + '" stroke-width="1.8"/>' + '<path d="' + waterSurf(x - 50, x + 50, y + 8, t, 3) + '" stroke="' + WATERD + '" stroke-width="3" fill="none"/>'; }
// 22: فرانك بيا صوّر حالات غرق على الشط
shot(22, camMove([330, 680, 1.15], [340, 680, 1.22]), function (u, d, t) {
  var s = beach(t);
  s += R(110, 580, 140, 14, "#b98a5a", 2.4, 3) + line(120, 594, 90, 900, "#a37845", 8) + line(240, 594, 270, 900, "#a37845", 8) + line(110, 700, 260, 700, "#a37845", 5) + R(140, 540, 80, 40, "#d8483f", 2.2, 3);
  s += swimmer(470, 735, t) + swimmer(590, 760, t + 1.3);
  s += guy(160, 594, 0.62, t, { smile: 1 }) + movieCam(250, 532, 0.55, t);
  s += kid(340, 1000, 0.75, t, { flip: 1, smile: 1, hand: [-40, -180] }) + G(390, 990, 0.8, shape("M-22 -40 L22 -40 L16 0 L-16 0 Z", "#f2c14e", false, 2.2) + '<path d="M-20 -40 Q0 -70 20 -40" stroke="' + INK + '" stroke-width="2.2" fill="none"/>');
  return s + tag("فرانك بيا", 430, 300, (u - 0.8) / 0.4, BLUE, 30) + nb("السبعينات", 430, 400, (u - 1.6) / 0.4, 22);
});
// 23: بيغرق في صمت: في البحر، الراس على سطح المية والبوق عند المية، والدراعات تحت المية بتضغط على الجنب (مفيش تلويح)
function beach(t) { return paper() + sunS(520, 260, 40, t) + R(-400, 820, 1500, 600, "#ead7a8", 0) + R(-400, 820, 1500, 600, "url(#hatch)", 0) + sea(t, 700); }
function drowner(x, y, t) {
  var b = Math.sin(t * 2.2) * 7, p = Math.sin(t * 3) * 10, g = "";
  g += tube([[-14, 120], [-18, 220]], 26, GTR) + tube([[14, 120], [20, 220]], 26, GTR);
  [-1, 1].forEach(function (sd) { g += tube([[sd * 30, 44], [sd * 80, 70 + p * 0.4], [sd * 120, 60 + p]], 20, SKINM) + circle(sd * 122, 60 + p, 10, SKINM, false, 2); });
  g += shape("M-34 34 Q0 22 34 34 L38 130 L-38 130 Z", LGC, true, 2.4) + R(-9, 6, 18, 30, SKINM, 2);
  g += G(0, -20, 1, circle(0, 0, 30, SKINM, false, 2.4) + '<path d="M-30 -4 C-30 -40 30 -40 30 -4 C20 -22 -20 -22 -30 -4 Z" fill="' + HAIRG + '" stroke="' + INK + '" stroke-width="1.8"/>' + '<path d="M-14 -2 q6 4 12 0 M4 -2 q6 4 12 0" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' + E(2, 18, 7, 5, "#7a3a30", 1.6), -18);
  return G(x, y + b, 1, g);
}
shot(23, camMove([400, 700, 1.12], [420, 710, 1.25]), function (u, d, t) {
  var x = 420, y = 700, b = Math.sin(t * 2.2) * 7, s = paper() + sunS(560, 220, 40, t) + R(-400, 690, 1500, 800, "#a9d6ea", 0) + sea(t, 690) + R(-400, 860, 1500, 700, WATER, 0, 0);
  s += swimmer(230, 740, t + 0.7) + drowner(x, y, t);
  var id = "dw" + (++CLIPN);
  s += '<path d="' + waterSurf(-200, 900, y - 6 + b * 0.3, t, 4) + ' L900 1300 L-200 1300 Z" fill="' + WATER + '" opacity=".55"/>' + '<path d="' + waterSurf(-200, 900, y - 6 + b * 0.3, t, 4) + '" stroke="' + WATERD + '" stroke-width="3" fill="none"/>';
  s += label(x - 100, y + 66, 260, 1010, "الدراعات تحت المية", BLUE, ease((u - 1.4) / 0.5), 20);
  s += speaker(560, 560, 1.2, true, (u - 0.6) / 0.4);
  return s + tag("في صمت", 400, 460, (u - 2.6) / 0.4, ORANGE, 34);
});
