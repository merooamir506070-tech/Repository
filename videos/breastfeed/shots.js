// الرضاعة: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص هو (320, 522).
// السطور 5–7 و14–15 على رسمة واحدة: قطاع في راس البيبي وهو راضع (mouthSec).
// السطور 8–13 على رسمة واحدة: قطاع في الأم من الجنب: المخ فوق والصدر تحت (momSec).
var STILL = {};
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
function flow(P, t, n, col, sp, r, maxp, stroke) { var s = ""; for (var i = 0; i < n; i++) { var p = ((t * (sp || 0.35) + i / n) % 1) * (maxp == null ? 1 : maxp), q = along(P, p); s += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + (r || 5) + '" fill="' + (col || MILK) + '" stroke="' + (stroke || INK) + '" stroke-width="1.2"/>'; } return s; }
function wrap(v, a, b) { var w = b - a; return a + (((v - a) % w) + w) % w; }
function pbub(x, y, k, inner) { k = pop(k); return k <= 0 ? "" : G(x, y, k, inner); }
function clipD(d, inner) { var id = "cd" + (++CLIPN); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function nb(text, x, y, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = (sz || 22) * 1.45; var w = text.length * sz * 0.56 + 28; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')"><rect x="' + f(-w / 2) + '" y="' + f(-sz * 0.95) + '" width="' + f(w) + '" height="' + f(sz * 1.6) + '" rx="5" fill="' + INK + '"/><text x="0" y="' + f(sz * 0.32) + '" text-anchor="middle" style="font:800 ' + sz + 'px Noto Sans Arabic;fill:#fff;direction:rtl">' + text + '</text></g>'; }
function qMark(x, y, k, t) { return pbub(x, y, k, G(0, 0, 1, circle(0, 0, 58, BONE, false, 3) + T("؟", 0, 32, 96, ORANGE, 900), Math.sin((t || 0) * 3) * 8)); }
function check(x, y, k) { return pbub(x, y, k, circle(0, 0, 46, OLIVE, false, 3) + '<path d="M-20 2 L-6 16 L22 -14" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); }
function counter(u, d0, d1, a, b) { return Math.round(lerp(a, b, ease((u - d0) / (d1 - d0)))); }
function dropS(x, y, s, col) { return G(x, y, s || 1, shape("M0 -34 C14 -12 22 0 22 12 A22 22 0 0 1 -22 12 C-22 0 -14 -12 0 -34 Z", col || MILK, false, 2.4) + '<path d="M-10 8 a10 10 0 0 0 8 12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'); }
function heart(x, y, s, col) { return G(x, y, s, shape("M0 18 C-30 -4 -26 -26 -12 -26 C-4 -26 0 -18 0 -14 C0 -18 4 -26 12 -26 C26 -26 30 -4 0 18 Z", col || ORANGE, false, 2.4)); }

// ── الألوان ──
var BSK = "#f6d2b8", BSKS = "#e5ad8e", MSK = "#f2c7a6", MSKS = "#dca383", HAIR = "#3b2c24", BLANK = "#a9c3cf", DRESS = "#d8a93a", SLEEVE = "#4f7aa0", GOWN = "#dfe9ec",
    MILK = "#fbf8ee", MILKT = "#e6eff1", CREAM = "#f3dc9a", AREO = "#c98b70", CAVE = "#a8524f", TONG = "#d8726b", PAL = "#e59a8f", AIRC = "#f1dcd4", FATB = "#f6e6bf",
    ALV = "#f4c8bd", DUCT = "#ecb6a6", NERVE = "#e2a922", PRL = "#8a6bb0", OXY = "#d9668c", VEIN = "#b8483e", AIRB = "#7fb0d0", WALL = "#e9dcc2", FLOOR = "#cdb48e";

// ══ البيبي من قدام (ملفوف في بطانية) ══
// o.turn: لفة الراس (-1 شمال لـ1 يمين)، o.mouth: فتحة البق 0..1، o.cry: بيعيط
function babyFront(x, y, s, t, o) {
  o = o || {}; var tr = o.turn || 0, m = clamp(o.mouth || 0), br = Math.sin(t * 2.4) * 2, g = "";
  // البطانية
  g += shape("M-118 70 C-128 160 -100 250 -60 280 L60 280 C100 250 128 160 118 70 C80 40 -80 40 -118 70 Z", BLANK, true, 2.6);
  g += '<path d="M-118 74 C-60 120 60 120 118 74" stroke="' + INK + '" stroke-width="2.2" fill="none"/><path d="M-40 140 C-20 200 30 230 70 250" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".6"/>';
  // الراس
  var h = '<g transform="rotate(' + f(tr * 12) + ' 0 60)">';
  h += E(-84, -20, 13, 20, BSK, 2.2) + E(84, -20, 13, 20, BSK, 2.2);
  h += circle(0, -30 + br * 0.3, 86, BSK, false, 2.6);
  h += '<path d="M-20 -114 q10 -22 26 -8 q8 -18 22 -2" stroke="' + HAIR + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  var dx = tr * 22;
  if (o.cry) h += '<path d="M' + f(-44 + dx) + ' -44 l18 6 l-18 6 M' + f(44 + dx) + ' -44 l-18 6 l18 6" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
  else h += '<path d="M' + f(-46 + dx) + ' -40 q12 9 24 0 M' + f(22 + dx) + ' -40 q12 9 24 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
  h += circle(-48 + dx, -4, 13, "#f0a58e", false, 0) + circle(48 + dx, -4, 13, "#f0a58e", false, 0);
  h += '<path d="M' + f(-4 + dx) + ' -18 q4 6 8 0" stroke="' + BSKS + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  if (m > 0.05) h += E(dx, 16 + m * 6, 9 + m * 14, 3 + m * 17, "#8a3b3b", 2.4) + (m > 0.4 ? E(dx, 26 + m * 10, 6 + m * 8, 3 + m * 4, TONG, 0) : "");
  else h += '<path d="M' + f(-9 + dx) + ' 16 q9 6 18 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  if (o.cry) { var p = wrap(t * 1.2, 0, 1); h += op(1 - p, dropS(-44 + dx, -20 + p * 40, 0.25, "#bfe0ef") + dropS(44 + dx, -20 + p * 40, 0.25, "#bfe0ef")); }
  g += h + '</g>';
  return G(x, y, s, g);
}
// صباع داخل من اليمين (طرفه عند x,y)
function finger(x, y, s, dir) { dir = dir || 1; return G(x, y, s, '<g transform="scale(' + dir + ' 1)">' + shape("M0 -16 C-14 -16 -18 0 -14 10 C-10 18 0 18 10 16 L240 22 L240 -22 Z", MSK, false, 2.4) + '<path d="M-8 -10 C-4 -14 8 -14 12 -8 L10 6 C4 8 -4 8 -8 4 Z" fill="#f7e2d4" stroke="' + INK + '" stroke-width="1.6"/><path d="M70 -14 q6 14 0 30 M110 -18 q6 16 0 36" stroke="' + MSKS + '" stroke-width="2" fill="none"/></g>'); }
// موجات لمسة
function touchFx(x, y, t, k) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 2; i++) { var p = wrap(t * 1.6 + i / 2, 0, 1); s += op((1 - p) * k, '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(10 + p * 34) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>'); } return s; }

// ══ البيبي من الجنب (وشه لليمين) ══
function babySide(x, y, s, t, o) {
  o = o || {}; var m = clamp(o.mouth || 0), g = "", sk = Math.sin(t * 7) * (o.suck || 0);
  g += shape("M-30 40 C-120 20 -210 60 -200 140 C-190 200 -60 210 10 150 C30 120 20 70 -30 40 Z", BLANK, true, 2.6);
  g += circle(0, 0, 70, BSK, false, 2.6);
  g += '<path d="M-40 -58 q8 -18 22 -6 q6 -16 20 -4" stroke="' + HAIR + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  g += E(-10, 6, 11, 16, BSK, 2) + '<path d="M-12 0 q5 6 0 12" stroke="' + BSKS + '" stroke-width="2" fill="none"/>';
  g += '<path d="M30 -14 q10 7 20 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M28 -28 q10 -5 22 0" stroke="' + INK + '" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".6"/>';
  g += circle(34, 18, 12, "#f0a58e", false, 0);
  g += '<path d="M66 -2 q10 6 2 14" fill="' + BSK + '" stroke="' + INK + '" stroke-width="2.2"/>';
  if (m > 0.05) g += '<path d="M70 ' + f(24 - m * 4) + ' L52 ' + f(28) + ' L68 ' + f(32 + m * 20) + ' Z" fill="#8a3b3b" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  else g += '<path d="M56 28 q8 2 12 -2" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  g += '<path d="M40 ' + f(50 + sk) + ' q16 4 26 -4" stroke="' + BSKS + '" stroke-width="2" fill="none"/>';   // الدقن بتتحرك مع المص
  return G(x, y, s, g);
}
// صدر الأم من الجنب (داخل من اليمين) والحلمة عند (nx, ny)
function breastSide(nx, ny, t, o) {
  o = o || {}; var s = "";
  s += '<path d="M700 ' + f(ny - 260) + ' C620 ' + f(ny - 250) + ' ' + f(nx + 40) + ' ' + f(ny - 160) + ' ' + f(nx + 6) + ' ' + f(ny - 30) + ' C' + f(nx - 6) + ' ' + f(ny + 60) + ' ' + f(nx + 60) + ' ' + f(ny + 170) + ' 700 ' + f(ny + 190) + ' Z" fill="' + MSK + '" stroke="' + INK + '" stroke-width="2.6"/>';
  s += clipD('M700 ' + f(ny - 260) + ' C620 ' + f(ny - 250) + ' ' + f(nx + 40) + ' ' + f(ny - 160) + ' ' + f(nx + 6) + ' ' + f(ny - 30) + ' C' + f(nx - 6) + ' ' + f(ny + 60) + ' ' + f(nx + 60) + ' ' + f(ny + 170) + ' 700 ' + f(ny + 190) + ' Z', E(nx - 10, ny, 46, 58, AREO, 0));
  s += '<path d="M' + f(nx + 4) + ' ' + f(ny - 12) + ' C' + f(nx - 18) + ' ' + f(ny - 14) + ' ' + f(nx - 20) + ' ' + f(ny + 14) + ' ' + f(nx + 4) + ' ' + f(ny + 12) + ' Z" fill="' + AREO + '" stroke="' + INK + '" stroke-width="2.2"/>';
  // الفستان والدراع اللي شايل البيبي
  s += '<path d="M700 ' + f(ny - 420) + ' L700 ' + f(ny - 230) + ' C640 ' + f(ny - 220) + ' ' + f(nx + 70) + ' ' + f(ny - 190) + ' ' + f(nx + 30) + ' ' + f(ny - 120) + ' L' + f(nx + 10) + ' ' + f(ny - 420) + ' Z" fill="' + DRESS + '" stroke="' + INK + '" stroke-width="2.6"/>';
  s += '<path d="M700 ' + f(ny - 420) + ' L700 ' + f(ny - 230) + ' C640 ' + f(ny - 220) + ' ' + f(nx + 70) + ' ' + f(ny - 190) + ' ' + f(nx + 30) + ' ' + f(ny - 120) + ' L' + f(nx + 10) + ' ' + f(ny - 420) + ' Z" fill="url(#hatch)" opacity=".5"/>';
  return s;
}

// ══ قطاع في راس البيبي وهو راضع (السطور 5–7 و14–15) ══
var HEADD = "M110 470 C100 260 220 130 340 130 C455 130 515 200 522 300 L552 372 C556 382 548 392 530 394 L534 440 Q546 448 542 462 L542 490 Q548 506 534 514 L522 560 C512 600 470 612 432 612 C416 626 406 642 404 662 L404 1100 L170 1100 L170 700 C140 640 112 560 110 470 Z";
var AIRP = [[548, 386], [480, 402], [400, 414], [330, 428], [292, 462], [284, 520], [300, 580], [318, 640], [322, 760], [322, 1080]];
var MILKP = [[372, 466], [336, 492], [304, 520], [284, 560], [262, 620], [252, 720], [250, 1080]];
function mouthSec(t, o) {
  o = o || {}; var td = o.td == null ? (0.5 + 0.5 * Math.sin(t * 6)) : o.td, s = "";
  s += shape(HEADD, BSK, false, 2.6);
  s += '<path d="M200 180 C260 140 400 140 460 190" stroke="' + HAIR + '" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>';
  s += '<path d="M470 300 q14 8 26 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>' + E(250, 360, 16, 26, BSK, 2.2);
  // المريء (ورا) ومجرى النفس/القصبة (قدام)
  s += tube([[262, 600], [254, 700], [250, 1100]], 30, "#e3a294");
  s += tube([[300, 470], [290, 520], [290, 580]], 46, AIRC);
  s += tube([[318, 610], [322, 760], [322, 1100]], 38, AIRC);
  for (var r = 0; r < 9; r++) s += '<path d="M303 ' + (680 + r * 44) + ' q19 8 38 0" stroke="' + BONE + '" stroke-width="6" fill="none"/><path d="M303 ' + (680 + r * 44) + ' q19 8 38 0" stroke="' + INK + '" stroke-width="1.2" fill="none" opacity=".6"/>';
  // الحنجرة عالية + لسان المزمار
  s += shape("M296 590 L340 590 L346 650 L298 650 Z", "#cfa58f", true, 2.2);
  s += shape("M300 588 C292 560 290 530 300 512 L308 514 C302 536 306 562 312 588 Z", "#e7b9a3", false, 2);
  // مجرى النفس من الأنف
  s += tube([[548, 386], [480, 402], [400, 414], [330, 428], [300, 460]], 22, AIRC);
  // تجويف البق
  s += shape("M540 464 L540 488 L470 500 L330 528 L300 520 L304 470 L360 452 L470 456 Z", CAVE, false, 2);
  // سقف الحلق الصلب والطري
  s += shape("M534 452 L360 440 L356 454 L532 462 Z", BONE, true, 2.2);
  s += shape("M360 440 C330 444 306 462 298 500 L308 504 C318 472 336 458 360 454 Z", PAL, false, 2.2);
  // اللسان (الوسط بينزل)
  var tt = 498 + td * 26;
  s += '<path d="M526 504 C480 ' + f(tt - 4) + ' 400 ' + f(tt + 4) + ' 332 532 C300 548 292 578 300 604 L362 644 C432 632 492 604 526 560 Z" fill="' + TONG + '" stroke="' + INK + '" stroke-width="2.4"/>';
  s += '<path d="M526 504 C480 ' + f(tt - 4) + ' 400 ' + f(tt + 4) + ' 332 532 C300 548 292 578 300 604 L362 644 C432 632 492 604 526 560 Z" fill="url(#hatch)"/>';
  // الفراغ
  if (o.vac) s += op(o.vac * td, '<path d="M520 484 L380 474 C400 ' + f(tt - 6) + ' 480 ' + f(tt - 10) + ' 520 ' + f(Math.max(486, tt - 8)) + ' Z" fill="' + AIRB + '" opacity=".75"/>');
  // صدر الأم برّه والحلمة ممطوطة لآخر البق
  s += circle(790, 470, 250, MSK, false, 2.6);
  s += '<path d="M700 432 L470 448 C420 450 378 452 366 464 C378 478 420 480 470 482 L700 498 Z" fill="' + MSK + '" stroke="' + INK + '" stroke-width="2.4"/>';
  s += '<path d="M560 440 L520 444 L520 486 L560 490 Z" fill="' + AREO + '" opacity=".8"/>';
  // شفايف مقلوبة لبرّه حوالين الصدر
  s += shape("M536 446 C548 432 566 430 572 440 C560 444 548 448 540 452 Z", "#e59a8f", false, 2);
  s += shape("M536 492 C548 506 566 510 572 500 C560 496 548 490 540 486 Z", "#e59a8f", false, 2);
  // قنوات جوه الحلمة
  s += '<path d="M690 452 L480 460 M690 466 L480 466 M690 480 L480 472" stroke="' + DUCT + '" stroke-width="3" opacity=".9"/>';
  // اللبن
  if (o.milk) {
    s += flow([[690, 466], [480, 466], [372, 466]], t, 6, MILK, 0.8, 4, 1);
    s += flow(MILKP, t, 9, MILK, 0.35 + 0.15 * (o.swallow || 0), 5.5, 1);
  }
  if (o.air) for (var i = 0; i < 4; i++) { var p = wrap(t * 0.45 + i / 4, 0, 1), a = along(AIRP, p), b = along(AIRP, Math.min(1, p + 0.05)); s += op(o.air, arrow(a[0], a[1], b[0], b[1], AIRB, 4, 1)); }
  return s;
}

// ══ قطاع في الأم من الجنب: المخ فوق والصدر تحت (السطور 8–13) ══
var NIP = [600, 668];
var LOBES = (function () { var L = []; for (var i = 0; i < 9; i++) { var a = (180 - 64 + i * 16) * Math.PI / 180, r = 168 + (i % 2) * 52; L.push([NIP[0] + Math.cos(a) * r, NIP[1] - Math.sin(a) * r * 0.95, 0.8 + 0.2 * hash(i + 4), i]); } return L; })();
function lobeDuct(Lb) { var mx = lerp(Lb[0], NIP[0], 0.55), my = lerp(Lb[1], NIP[1], 0.55) + (Lb[1] - NIP[1]) * 0.12; return [[Lb[0], Lb[1]], [mx, my], [NIP[0] - 30, NIP[1] + (Lb[3] - 4) * 3.2], [NIP[0] - 2, NIP[1] + (Lb[3] - 4) * 2.4]]; }
var NERVEP = [[600, 668], [500, 560], [400, 480], [350, 400], [330, 330], [318, 250]];
var BLOODP = [[332, 248], [372, 330], [400, 410], [430, 480], [450, 560], [430, 660]];
var MOMD = "M140 1100 L140 520 C140 450 170 400 250 380 L262 330 L346 330 L352 372 C380 400 392 440 400 470 C470 480 600 560 610 660 C616 760 520 830 400 842 C400 900 410 980 420 1100 Z";
function grape(x, y, s, fill, sq, t) {
  var g = "", P = [[0, 0], [-20, -10], [20, -10], [-24, 14], [22, 14], [0, -26], [0, 24], [-8, 38], [12, 34]];
  for (var i = 0; i < P.length; i++) g += circle(P[i][0] * (1 - sq * 0.12), P[i][1] * (1 - sq * 0.12), 12 * (1 - sq * 0.1), ALV, false, 1.8) + circle(P[i][0] * (1 - sq * 0.12), P[i][1] * (1 - sq * 0.12), 7 * fill * (1 - sq * 0.2), MILK, false, 0);
  return G(x, y, s, g);
}
function momSec(t, o) {
  o = o || {}; var s = "", fill = o.fill == null ? 0.7 : o.fill, sq = o.sq || 0;
  // الجسم
  s += shape(MOMD, MSK, false, 2.6);
  // الراس من الجنب (وشها لليمين) والمخ
  s += circle(190, 150, 34, HAIR, false, 2) + circle(300, 200, 100, MSK, false, 2.6);
  s += '<path d="M200 186 C196 90 290 70 360 112 C330 110 300 116 278 140 C250 150 226 170 214 214 Z" fill="' + HAIR + '" stroke="' + INK + '" stroke-width="2"/>';
  s += '<path d="M396 186 L414 222 L394 228" fill="' + MSK + '" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  s += '<path d="M362 196 q10 6 20 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>' + '<path d="M376 256 q10 4 16 -2" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  s += E(262, 214, 14, 22, MSK, 2.2) + circle(262, 246, 4, ORANGE, false, 1);
  var bk = o.brain || 0;
  if (bk > 0) {
    s += op(bk, E(300, 176, 74, 52, "#f1b9b5", 2.2) + '<path d="M250 160 q14 -16 28 0 q14 -16 28 0 q14 -16 28 0 M246 190 q16 -12 30 2 q14 -14 30 0 q16 -12 30 2" stroke="#c97f7f" stroke-width="2.2" fill="none"/>');
    s += op(bk, circle(322, 240, 9 + Math.sin(t * 6) * 1.5 * (o.pit ? 1 : 0), o.pit ? "#f2d36b" : "#e7b0a8", false, 1.8) + line(318, 226, 320, 232, INK, 2));
    if (o.pit) s += '<circle cx="322" cy="240" r="' + f(26 + Math.sin(t * 5) * 4) + '" fill="url(#glowO)" opacity=".7"/>';
  }
  // قطاع الصدر: دهن + جدار الصدر
  s += clipD(MOMD, '<path d="M380 470 C470 480 600 560 610 660 C616 760 520 830 400 842 Z" fill="' + FATB + '"/><path d="M380 470 C470 480 600 560 610 660 C616 760 520 830 400 842 Z" fill="url(#hatch)" opacity=".4"/>' + R(340, 450, 40, 420, "#d9877b", 2, 6));
  for (var rb = 0; rb < 6; rb++) s += E(352, 488 + rb * 64, 14, 22, BONE, 1.6);
  // القنوات والأكياس
  var duct = o.duct == null ? 1 : o.duct;
  for (var i = 0; i < LOBES.length; i++) { var Lb = LOBES[i], P = lobeDuct(Lb); s += op(duct, tube(P, 6, DUCT)); }
  for (var j = 0; j < LOBES.length; j++) { var Q = LOBES[j], ok = o.lobeK == null ? 1 : pop(o.lobeK - j * 0.08); if (ok <= 0) continue; if (o.muscle) s += '<circle cx="' + f(Q[0]) + '" cy="' + f(Q[1]) + '" r="' + f(46 * Q[2] * (1 - sq * 0.14)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="' + f(3 + sq * 2) + '" stroke-dasharray="7 6" opacity="' + f(0.5 + 0.5 * o.muscle) + '"/>'; s += grape(Q[0], Q[1], Q[2] * ok, fill, sq, t); }
  // الحلمة
  s += '<path d="M604 650 C622 650 626 686 604 686 Z" fill="' + AREO + '" stroke="' + INK + '" stroke-width="2.2"/>';
  if (o.flow) { for (var k = 0; k < LOBES.length; k++) s += flow(lobeDuct(LOBES[k]), t + k * 0.3, 2, MILK, 0.5 * o.flow, 4.2, 1); var pd = wrap(t * 1.4, 0, 1); s += op(o.flow * (1 - pd), dropS(640 + pd * 30, 676 + pd * 60, 0.35, MILK)); }
  if (o.nerve) { s += op(o.nerve, '<path d="' + smooth(NERVEP) + '" stroke="' + NERVE + '" stroke-width="5" fill="none" stroke-dasharray="2 9" stroke-linecap="round"/>'); for (var n = 0; n < 3; n++) { var q = along(NERVEP, wrap(t * 0.7 + n / 3, 0, 1)); s += op(o.nerve, '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="14" fill="url(#glowO)"/>' + circle(q[0], q[1], 7, NERVE, false, 1.6)); } }
  if (o.horm) { s += op(o.horm, '<path d="' + smooth(BLOODP) + '" stroke="' + VEIN + '" stroke-width="8" fill="none" stroke-linecap="round" opacity=".55"/>') + op(o.horm, flow(BLOODP, t, 6, o.hcol || PRL, 0.45, 7, 1)); for (var h = 0; h < 8; h++) { var Lh = LOBES[h], ph = wrap(t * 0.6 + h / 8, 0, 1), from = BLOODP[BLOODP.length - 1]; s += op(o.horm * (1 - ph), circle(lerp(from[0], Lh[0], ph), lerp(from[1], Lh[1], ph), 6, o.hcol || PRL, false, 1.2)); } }
  return s;
}

// ══ حاجات تانية ══
function bassinet(x, y, t) { return R(x - 150, y + 60, 300, 26, "#b9bcc0", 2.4, 6) + line(x - 120, y + 86, x - 140, y + 300, INK, 6) + line(x + 120, y + 86, x + 140, y + 300, INK, 6) + circle(x - 140, y + 306, 10, "#3b3f46") + circle(x + 140, y + 306, 10, "#3b3f46"); }
function wallClock(x, y, r, t, sp) { var a = t * (sp || 6), b = t * (sp || 6) / 12, s = circle(x, y, r, BONE, false, 3); for (var i = 0; i < 12; i++) { var q = i / 12 * 6.283; s += line(x + Math.cos(q) * r * 0.8, y + Math.sin(q) * r * 0.8, x + Math.cos(q) * r * 0.92, y + Math.sin(q) * r * 0.92, INK, i % 3 ? 2 : 4); } return s + line(x, y, x + Math.sin(b) * r * 0.5, y - Math.cos(b) * r * 0.5, INK, 6) + line(x, y, x + Math.sin(a) * r * 0.78, y - Math.cos(a) * r * 0.78, ORANGE, 4) + circle(x, y, 6, INK, false, 0); }
function room() { return R(-300, -300, 1240, 1700, WALL, 0, 0) + '<rect x="-300" y="-300" width="1240" height="1700" fill="url(#grid)" opacity=".5"/>' + R(-300, 860, 1240, 600, FLOOR, 0, 0) + line(-300, 860, 940, 860, INK, 2.4); }
function glass(x, y, lv, col, t, fat) {
  var s = "", top = y + 180 - 300 * lv, body = "M" + f(x - 90) + " " + f(y - 120) + " L" + f(x - 70) + " " + f(y + 180) + " L" + f(x + 70) + " " + f(y + 180) + " L" + f(x + 90) + " " + f(y - 120) + " Z";
  s += clipD(body, R(x - 100, top + Math.sin(t * 3) * 3, 200, 400, col, 0, 0) + (fat ? dots(t, x - 80, top + 10, 160, y + 170 - top, Math.round(30 * fat), "#e8c25c", 10) : ""));
  return s + '<path d="' + body + '" fill="url(#glass)" opacity=".25" stroke="' + INK + '" stroke-width="3"/>' + '<path d="M' + f(x - 70) + ' ' + f(y - 100) + ' L' + f(x - 56) + ' ' + f(y + 150) + '" stroke="#fff" stroke-width="6" opacity=".6" stroke-linecap="round"/>';
}
function babyBody(x, y, s, t, o) {
  o = o || {}; var g = "", kick = Math.sin(t * 4) * 6;
  g += '<path d="M-40 120 L' + f(-70 - kick) + ' 220 M40 120 L' + f(70 + kick) + ' 220" stroke="' + INK + '" stroke-width="34" stroke-linecap="round"/><path d="M-40 120 L' + f(-70 - kick) + ' 220 M40 120 L' + f(70 + kick) + ' 220" stroke="' + BSK + '" stroke-width="29" stroke-linecap="round"/>';
  g += '<path d="M-60 -30 L' + f(-120) + ' ' + f(30 + kick) + ' M60 -30 L120 ' + f(30 - kick) + '" stroke="' + INK + '" stroke-width="30" stroke-linecap="round"/><path d="M-60 -30 L' + f(-120) + ' ' + f(30 + kick) + ' M60 -30 L120 ' + f(30 - kick) + '" stroke="' + BSK + '" stroke-width="25" stroke-linecap="round"/>';
  g += E(0, 40, 78, 105, BSK, 2.6);
  g += shape("M-74 80 C-60 150 60 150 74 80 C40 96 -40 96 -74 80 Z", "#fbfaf4", false, 2.4);
  g += circle(0, 52, 4, BSKS, false, 0);
  if (o.stom) { g += '<circle cx="18" cy="6" r="' + f(36 + Math.sin(t * 4) * 3) + '" fill="url(#glowO)" opacity="' + f(o.stom * 0.7) + '"/>' + op(o.stom, shape("M8 -8 C22 -16 34 -6 30 8 C26 20 12 22 6 14 C2 8 2 -2 8 -8 Z", "#e8857a", true, 2)); }
  g += circle(0, -110, 72, BSK, false, 2.6) + '<path d="M-20 -178 q10 -18 24 -4 q8 -16 22 -2" stroke="' + HAIR + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  g += '<path d="M-38 -118 q10 8 20 0 M18 -118 q10 8 20 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>' + circle(-40, -90, 10, "#f0a58e", false, 0) + circle(40, -90, 10, "#f0a58e", false, 0) + '<path d="M-8 -80 q8 6 16 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  return G(x, y, s, g);
}
function cherry(x, y, s) { return G(x, y, s, '<path d="M0 -20 C4 -50 20 -64 34 -70" stroke="#5b6b2c" stroke-width="4" fill="none"/>' + shape("M30 -72 C44 -84 60 -74 56 -62 C46 -60 36 -64 30 -72 Z", OLIVE, false, 1.8) + circle(0, 0, 24, "#b8353a", false, 2.4) + '<path d="M-10 -8 a10 10 0 0 1 8 -8" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/>'); }
function spoon(x, y, s, k) { return G(x, y, s, R(-140, -8, 140, 16, "#c9ccd0", 2.2, 8) + E(34, 0, 44, 28, "#c9ccd0", 2.4) + E(34, 0, 32 * k, 18 * k, MILK, k > 0 ? 1.4 : 0)); }
// الأم نايمة على ضهرها (راسها شمال)
function momLying(t) {
  var s = "", br = Math.sin(t * 1.6) * 3;
  s += R(-40, 700, 720, 60, "#9a6a3e", 2.6, 8) + R(-40, 660, 720, 50, "#f5f1e6", 2.4, 12);
  s += '<ellipse cx="90" cy="640" rx="90" ry="30" fill="#fff" stroke="' + INK + '" stroke-width="2.4"/>';
  s += '<path d="M170 662 C180 ' + f(590 - br) + ' 250 ' + f(560 - br) + ' 300 ' + f(590 - br) + ' C340 ' + f(560 - br) + ' 440 ' + f(530 - br) + ' 500 590 C560 600 660 610 700 640 L700 664 L170 664 Z" fill="' + GOWN + '" stroke="' + INK + '" stroke-width="2.6"/>';
  s += '<path d="M470 600 C540 590 640 600 700 620 L700 664 L470 664 Z" fill="' + BLANK + '" stroke="' + INK + '" stroke-width="2.4"/><path d="M470 600 C540 590 640 600 700 620 L700 664 L470 664 Z" fill="url(#hatch)" opacity=".5"/>';
  s += circle(60, 600, 22, HAIR, false, 1.8) + circle(120, 608, 42, MSK, false, 2.4);
  s += '<path d="M84 600 C80 560 140 548 160 590 C140 578 110 580 96 612 Z" fill="' + HAIR + '" stroke="' + INK + '" stroke-width="1.6"/>';
  s += '<path d="M132 590 q8 -4 14 2" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M150 626 q6 4 12 -2" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  return s;
}
// بيبي بيزحف على بطنه (وشه للشمال)
function babyCrawl(x, y, s, t, crawl) {
  var w = Math.sin(t * 6) * crawl, g = "";
  g += '<path d="M40 10 L' + f(80 + w * 14) + ' 30 M30 14 L' + f(70 - w * 14) + ' 36" stroke="' + INK + '" stroke-width="20" stroke-linecap="round"/><path d="M40 10 L' + f(80 + w * 14) + ' 30 M30 14 L' + f(70 - w * 14) + ' 36" stroke="' + BSK + '" stroke-width="15" stroke-linecap="round"/>';
  g += E(20, 0, 56, 30, BSK, 2.4) + shape("M50 -12 C70 -10 80 10 66 24 C56 26 46 20 44 10 Z", "#fbfaf4", false, 2);
  g += '<path d="M-14 6 L' + f(-44 - w * 16) + ' 30" stroke="' + INK + '" stroke-width="20" stroke-linecap="round"/><path d="M-14 6 L' + f(-44 - w * 16) + ' 30" stroke="' + BSK + '" stroke-width="15" stroke-linecap="round"/>';
  g += circle(-52, -18 + w * 2, 36, BSK, false, 2.4) + '<path d="M-60 -52 q8 -12 20 -2" stroke="' + HAIR + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
  g += '<path d="M-74 -22 q-6 6 0 10" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>' + circle(-62, -6, 7, "#f0a58e", false, 0) + '<path d="M-88 -16 q-6 4 -2 10" fill="' + BSK + '" stroke="' + INK + '" stroke-width="2"/>';
  return G(x, y, s, g);
}
function scent(x0, y0, x1, y1, t, k) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 3; i++) { var p = wrap(t * 0.5 + i / 3, 0, 1); s += op(k * Math.sin(p * Math.PI), waveRay(x0 + i * 14, y0, lerp(x0, x1, p) + i * 8, lerp(y0, y1, p), t, "#b58bc4", 6, 26, 1, 3.4)); } return s; }
function pillI(text, x, y, on) { return pill(text, x, y, on, 22); }

// ══ المشاهد ═════════════════════════════════════════════════════════
// 0: مولود عمره ساعات في سرير المستشفى… والساعة بتجري
shot(0, camMove([320, 540, 1.45], [320, 520, 1.65]), function (u, d, t) {
  var s = room() + R(380, 160, 190, 230, "#cfe0e6", 3, 4) + line(475, 160, 475, 390, INK, 3) + line(380, 275, 570, 275, INK, 3);
  s += wallClock(170, 330, 60, t, 5);
  s += bassinet(320, 560, t) + '<path d="M170 420 L190 620 L450 620 L470 420" fill="url(#glass)" opacity=".35" stroke="' + INK + '" stroke-width="2.6"/>';
  s += babyFront(320, 520, 0.62, t, { mouth: u > 2.6 ? 0.25 + 0.15 * Math.sin(t * 6) : 0 });
  s += tag("عمره ٣ ساعات", 320, 700, (u - 0.8) / 0.4, BLUE, 30);
  s += pbub(500, 470, (u - 2.4) / 0.4, dropS(0, 0, 1.1, MILK));
  return s;
});
// 1: طب إزاي؟
shot(1, camMove([320, 500, 1.65], [320, 470, 1.85]), function (u, d, t) {
  var s = room() + bassinet(320, 560, t) + babyFront(320, 520, 0.62, t, {});
  return s + qMark(320, 360, u / 0.3, t);
});
// 2: صباع يلمس خده، فيلف راسه ويفتح بقه
shot(2, camMove([320, 520, 1.0], [360, 500, 1.15]), function (u, d, t) {
  var s = paper(), k = ease((u - 0.3) / 0.9), turn = ease((u - 1.3) / 0.6), m = ease((u - 1.8) / 0.6);
  s += babyFront(300, 470, 1.55, t, { turn: turn * 0.8, mouth: m });
  s += finger(lerp(700, 438, k), 474, 1, 1) + touchFx(438, 474, t, k >= 1 ? 1 : 0);
  s += label(300 + (m > 0 ? 25 : 0), 520, 140, 830, "البق بيتفتح", ORANGE, ease((u - 2.2) / 0.8));
  return s;
});
// 3: ده اسمه منعكس البحث، والطفل بيتولد بيه
shot(3, camMove([360, 500, 1.15], [320, 520, 1.05]), function (u, d, t) {
  var c = wrap(u / 2.2, 0, 1), side = Math.floor(u / 2.2) % 2 ? -1 : 1, k = ease(c / 0.35), turn = ease((c - 0.35) / 0.25) * side * 0.8, s = paper();
  s += babyFront(320, 470, 1.4, t, { turn: turn, mouth: ease((c - 0.45) / 0.2) });
  s += finger(320 + side * lerp(380, 130, k), 474, 1, side) + touchFx(320 + side * 130, 474, t, k >= 1 ? 1 : 0);
  s += tag("منعكس البحث", 320, 870, (u - 0.2) / 0.4, BLUE, 34);
  s += check(520, 210, (u - 1.6) / 0.4);
  return s;
});
// 4: بيمسك الحلمة ومعاها جزء كبير من الدايرة الغامقة
shot(4, camMove([340, 540, 1.0], [380, 540, 1.15]), function (u, d, t) {
  var k = ease((u - 0.5) / 1.4), s = paper() + breastSide(470, 520, t);
  s += ring(470, 520, 70, t, ease((u - 0.1) / 0.6) * (1 - k));
  s += babySide(lerp(120, 335, k), 540, 2.0, t, { mouth: k < 0.95 ? 1 : 0.9, suck: k >= 1 ? 1 : 0 });
  s += label(474, 470, 560, 300, "الدايرة الغامقة", ORANGE, ease((u - 0.2) / 0.7) * (1 - ease((u - 1.5) / 0.3)));
  s += inset(160, 230, 110, G(-470, -520, 1, breastSide(470, 520, t) + babySide(335, 540, 2.0, t, { mouth: 1, suck: 1 })) + '', (u - 2.0) / 0.4);
  return s;
});
// 5: الحلمة بتدخل لآخر بقه لحد سقف الحلق الطري (القطاع)
shot(5, camMove([360, 500, 0.95], [380, 470, 1.35]), function (u, d, t) {
  var s = paper() + mouthSec(t, { td: 0.3 + 0.2 * Math.sin(t * 6) });
  s += label(420, 466, 450, 680, "الحلمة", AREO, ease((u - 0.3) / 0.7));
  s += label(316, 468, 220, 300, "سقف الحلق الطري", OLIVE, ease((u - 1.4) / 0.8));
  return s;
});
// 6: هو مش بيعصر… هو بيشفط
shot(6, camMove([380, 470, 1.35], [400, 480, 1.3]), function (u, d, t) {
  var s = paper() + mouthSec(t, { td: 0.4 + 0.3 * Math.sin(t * 6) });
  var a = ease((u - 0.3) / 0.4), b = ease((u - 2.0) / 0.4);
  s += pbub(430, 300, a, card(-110, -60, 220, 120) + G(-20, 0, 1, '<path d="M-50 -20 C-30 -40 30 -40 50 -20 M-50 20 C-30 40 30 40 50 20" stroke="' + INK + '" stroke-width="10" fill="none" stroke-linecap="round"/>') + T("عصر", 60, 12, 30, INK, 800));
  s += crossMark(430, 300, 1.2, ease((u - 1.1) / 0.4));
  s += pbub(430, 690, b, card(-110, -60, 220, 120, "#e3eef5") + G(-30, 0, 1, '<circle r="34" fill="none" stroke="' + AIRB + '" stroke-width="6" stroke-dasharray="14 8" transform="rotate(' + f(t * 160) + ')"/>' + arrow(30, 0, 6, 0, BLUE, 4, 1)) + T("شفط", 60, 12, 30, BLUE, 800));
  return s;
});
// 7: لسانه بينزل… فراغ… واللبن ينسحب
shot(7, camMove([400, 480, 1.3], [400, 500, 1.6]), function (u, d, t) {
  var s = paper() + mouthSec(t, { vac: 1, milk: ease((u - 1.8) / 0.5) > 0 ? 1 : 0 });
  s += label(440, 520, 470, 700, "اللسان", OLIVE, ease((u - 0.2) / 0.7));
  s += arrow(420, 470, 420, 520, ORANGE, 4, ease((u - 0.4) / 0.5));
  s += label(470, 492, 520, 330, "فراغ", BLUE, ease((u - 1.1) / 0.7));
  return s;
});
// 8: جوه الصدر: أكياس زي عناقيد العنب
shot(8, camMove([320, 520, 0.95], [440, 660, 1.35]), function (u, d, t) {
  var s = paper() + momSec(t, { lobeK: (u - 0.6) / 0.5, duct: 0.25, fill: 0.7 });
  s += pbub(300, 940, (u - 2.0) / 0.4, G(0, 0, 0.8, '<path d="M0 -60 V-36" stroke="' + OLIVE + '" stroke-width="5"/>' + grape(0, 0, 1.5, 0, 0, t)) );
  s += label(LOBES[4][0], LOBES[4][1], 500, 960, "أكياس اللبن", OLIVE, ease((u - 1.0) / 0.8));
  return s;
});
// 9: قنوات رفيعة للحلمة، حوالي تسع فتحات
shot(9, camMove([440, 660, 1.35], [500, 660, 1.5]), function (u, d, t) {
  var s = paper() + momSec(t, { duct: ease((u - 0.2) / 0.8), flow: 0.6 });
  var n = Math.min(9, Math.floor(clamp((u - 2.0) / 1.8) * 9.99));
  for (var i = 0; i < n; i++) s += circle(608, NIP[1] + (i - 4) * 2.4, 3, ORANGE, false, 0.8);
  s += label(500, 600, 500, 480, "قنوات", OLIVE, ease((u - 0.6) / 0.8));
  s += nb("٩ فتحات", 560, 800, (u - 2.6) / 0.4, 20);
  return s;
});
// 10: الطفل يمص، والأعصاب تبعت رسالة للمخ
shot(10, camMove([440, 620, 1.2], [320, 420, 0.95]), function (u, d, t) {
  var s = paper() + momSec(t, { nerve: ease((u - 0.4) / 0.6), brain: ease((u - 1.6) / 0.6) });
  s += G(640, 690, 0.9, babySide(0, 0, 1, t, { mouth: 0.6, suck: 1 }));
  s += label(420, 500, 520, 420, "أعصاب", NERVE, ease((u - 0.8) / 0.8));
  s += label(300, 150, 440, 80, "المخ", OLIVE, ease((u - 2.0) / 0.8));
  return s;
});
// 11: المخ يفرز البرولاكتين → لبن جديد
shot(11, camMove([300, 300, 1.4], [340, 560, 0.95]), function (u, d, t) {
  var s = paper() + momSec(t, { brain: 1, pit: 1, horm: ease((u - 0.8) / 0.6), hcol: PRL, fill: lerp(0.3, 1, ease((u - 2.0) / 1.6)) });
  s += tag("برولاكتين", 470, 120, (u - 0.6) / 0.4, PRL, 26);
  s += nb("لبن جديد", 300, 960, (u - 2.6) / 0.4, 20);
  return s;
});
// 12: الأوكسيتوسين يخلي العضلات تنقبض وتزق اللبن
shot(12, camMove([340, 520, 0.95], [460, 640, 1.3]), function (u, d, t) {
  var sq = u > 2.2 ? 0.5 + 0.5 * Math.sin(t * 7) : 0;
  var s = paper() + momSec(t, { brain: 1, pit: 1, horm: ease((u - 0.4) / 0.6), hcol: OXY, muscle: ease((u - 1.6) / 0.5), sq: sq, flow: u > 2.6 ? 1 : 0 });
  s += tag("أوكسيتوسين", 470, 120, (u - 0.6) / 0.4, OXY, 26);
  s += label(LOBES[6][0] + 30, LOBES[6][1], 500, 960, "عضلات", ORANGE, ease((u - 1.8) / 0.8));
  return s;
});
// 13: منعكس نزول اللبن… حتى من عياط البيبي
shot(13, camMove([420, 560, 1.15], [340, 480, 0.92]), function (u, d, t) {
  var cry = u > 2.0, s = paper() + momSec(t, { brain: 1, pit: cry ? 1 : 0, horm: cry ? 1 : 0, hcol: OXY, muscle: 1, sq: 0.5 + 0.5 * Math.sin(t * 7), flow: 1 });
  s += tag("منعكس نزول اللبن", 320, 960, (u - 0.2) / 0.4, BLUE, 28);
  if (cry) { s += pbub(540, 120, (u - 2.0) / 0.4, circle(0, 0, 70, BONE, false, 3) + babyFront(0, -6, 0.4, t, { cry: 1, mouth: 0.8 + 0.2 * Math.sin(t * 9) })); for (var i = 0; i < 3; i++) { var p = wrap(t * 0.9 + i / 3, 0, 1); s += op(1 - p, '<path d="M' + f(470 - p * 160) + ' ' + f(150 + p * 50) + ' q-14 30 0 60" stroke="' + ORANGE + '" stroke-width="4" fill="none" transform="rotate(-20 ' + f(470 - p * 160) + ' ' + f(180 + p * 50) + ')"/>'); } }
  return s;
});
// 14: بيمص وبيبلع وبيتنفس في رتم واحد
shot(14, camMove([340, 560, 0.95], [340, 560, 1.0]), function (u, d, t) {
  var ph = Math.floor(wrap(u * 1.6, 0, 3)), s = paper() + mouthSec(t, { vac: 1, milk: 1, air: 0.9, swallow: ph === 1 ? 1 : 0 });
  s += pillI("مص", 480, 90, ph === 0) + pillI("بلع", 320, 90, ph === 1) + pillI("نفس", 160, 90, ph === 2);
  return s;
});
// 15: الحنجرة عالية، واللبن بيعدي من جنب مجرى النفس
shot(15, camMove([340, 560, 1.0], [300, 600, 1.55]), function (u, d, t) {
  var s = paper() + mouthSec(t, { vac: 1, milk: 1, air: 1 });
  s += ring(318, 610, 54, t, ease((u - 0.3) / 0.6));
  s += label(344, 620, 470, 700, "الحنجرة", OLIVE, ease((u - 0.4) / 0.8));
  s += label(322, 820, 430, 860, "مجرى النفس", BLUE, ease((u - 2.0) / 0.8));
  s += label(250, 820, 150, 900, "المريء", ORANGE, ease((u - 2.4) / 0.8));
  return s;
});
// 16: أول اللبن خفيف ومليان مية
shot(16, camPush(320, 520, 1.0, 1.1), function (u, d, t) {
  var s = paper() + G(-180, -270, 1.5, glass(360, 520, 0.85 * ease(u / 1.4), MILKT, t, 0));
  s += pbub(110, 300, (u - 1.2) / 0.4, dropS(0, 0, 2, "#bfe0ef") + T("مية", 0, 90, 30, BLUE, 800));
  s += tag("أول الرضعة", 360, 890, (u - 0.3) / 0.4, BLUE, 28);
  return s;
});
// 17: اللبن يتقل ويزيد الدهن
shot(17, camPush(320, 520, 1.1, 1.2), function (u, d, t) {
  var k = ease((u - 0.4) / 2.2), col = k < 0.5 ? MILKT : k < 0.8 ? "#f4ebcd" : CREAM;
  var s = paper() + G(-180, -270, 1.5, glass(360, 520, 0.85, col, t, k));
  s += tag(k < 0.6 ? "نص الرضعة" : "آخر الرضعة", 360, 890, 1, ORANGE, 28);
  s += label(330, 560, 150, 430, "دهن", "#a0782a", ease((u - 1.6) / 0.8));
  s += check(520, 260, (u - 3.0) / 0.4);
  return s;
});
// 18: معدة المولود قد حباية الكريز
shot(18, camMove([320, 520, 1.0], [320, 470, 1.2]), function (u, d, t) {
  var s = paper() + babyBody(290, 580, 1.6, t, { stom: ease((u - 0.3) / 0.6) });
  s += label(319, 590, 470, 760, "المعدة", OLIVE, ease((u - 0.5) / 0.8));
  s += cherry(510, 330, 2.0 * pop((u - 1.4) / 0.4));
  s += spoon(250, 930, 1.2, ease((u - 3.0) / 0.5)) + nb("٥–٧ مل", 470, 930, (u - 3.2) / 0.4, 18);
  return s;
});
// 19: من ٨ لـ١٢ رضعة في اليوم
shot(19, camPush(320, 500, 1.0, 1.08), function (u, d, t) {
  var s = paper() + wallClock(320, 480, 200, t * 6, 1), n = counter(u, 0.4, 2.6, 0, 12);
  for (var i = 0; i < n; i++) { var q = i / 12 * 6.283 - 1.57; s += dropS(320 + Math.cos(q) * 250, 486 + Math.sin(q) * 250, 0.42, i < 8 ? MILK : CREAM); }
  s += nb("٨ – ١٢ مرة", 320, 860, (u - 1.4) / 0.4, 24);
  return s;
});
// 20: كل ما يرضع أكتر، الصدر يعمل لبن أكتر
shot(20, camPush(320, 520, 1.0, 1.08), function (u, d, t) {
  var s = paper(), a = t * 70, big = 1 + 0.5 * ease((u - 0.6) / 1.8);
  s += '<g transform="rotate(' + f(a) + ' 320 520)"><path d="M320 300 A220 220 0 0 1 540 520" stroke="' + ORANGE + '" stroke-width="8" fill="none"/><path d="M320 740 A220 220 0 0 1 100 520" stroke="' + ORANGE + '" stroke-width="8" fill="none"/>' + arrow(530, 490, 540, 530, ORANGE, 8, 1) + arrow(110, 550, 100, 510, ORANGE, 8, 1) + '</g>';
  s += G(330, 220, 1.3, babySide(0, 0, 1, t, { mouth: 0.5, suck: 1 })) + T("رضاعة أكتر", 320, 460, 34, INK, 800);
  s += dropS(320, 720, 2.2 * big, MILK) + T("لبن أكتر", 320, 880, 36, ORANGE, 800);
  return s;
});
// 21: مولود يتحط على بطن أمه بعد الولادة
shot(21, camMove([270, 590, 1.4], [270, 580, 1.5]), function (u, d, t) {
  var k = ease((u - 0.2) / 1.2), s = room() + momLying(t);
  s += babyCrawl(430, lerp(380, 548, k), 1.1, t, 0);
  s += arrow(560, 360, 480, 480, ORANGE, 4, ease((u - 0.1) / 0.6) * (1 - k));
  return s;
});
// 22: بيزحف لوحده للصدر، ماشي ورا الريحة
shot(22, camMove([270, 580, 1.5], [230, 570, 1.6]), function (u, d, t) {
  var k = ease((u - 0.2) / 3.4), s = room() + momLying(t);
  s += scent(250, 560, 420, 530, t, ease((u - 1.2) / 0.6) * (1 - k * 0.6));
  s += babyCrawl(lerp(430, 290, k), 548 - 14 * Math.sin(k * Math.PI), 1.1, t, k < 1 ? 1 : 0);
  s += label(250, 560, 330, 440, "ريحة", "#8a5aa0", ease((u - 1.4) / 0.8));
  s += pbub(310, 440, (u - 3.8) / 0.4, heart(0, 0, 1.6));
  return s;
});
