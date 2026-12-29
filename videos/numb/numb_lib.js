// ══ رسومات «التنميل»: bedN() ملاية السرير، armN() الإيد والدراع من فوق (تنميل / أشعة / عصب)، sleepN() راجل نايم على دراعه، pricks() شرارات ══
var SKN = "#e2a883", SKND = "#b97a58", NUM = "#9a8fa6", BED = "#86a3a1", BEDD = "#6d8b89", BEDL = "#a4bdb9", TEEN = "#d9a23c", TEED = "#b17f27", NRVG = "#ffe08a", HRN = "#2c211c";
function defsNb() { return '<defs><linearGradient id="skN" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f0bd99"/><stop offset=".55" stop-color="#e2a883"/><stop offset="1" stop-color="#c98a68"/></linearGradient><radialGradient id="gNv"><stop offset="0" stop-color="#fffbe0"/><stop offset=".4" stop-color="#ffd24a" stop-opacity=".65"/><stop offset="1" stop-color="#ffb02a" stop-opacity="0"/></radialGradient><radialGradient id="gRd"><stop offset="0" stop-color="#e5482f" stop-opacity=".85"/><stop offset="1" stop-color="#e5482f" stop-opacity="0"/></radialGradient></defs>'; }
function gl(x, y, r, id, k) { return k <= 0 ? "" : '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="url(#' + id + ')" opacity="' + clamp(k).toFixed(2) + '"/>'; }
// الملاية: مربعات مايلة وكسرات قماش
function bedN() {
  var s = defsNb() + '<rect x="-1200" y="-900" width="3100" height="4300" fill="' + BED + '"/>', i;
  for (i = -14; i < 30; i++) s += line(-1200, i * 150, 1900, i * 150 + 560, BEDL, 13, ' opacity=".34"') + line(i * 150 - 900, -900, i * 150 - 1700, 3400, BEDL, 13, ' opacity=".22"');
  [[-300, 260, 300], [640, 420, 260], [-260, 900, 260], [560, 1080, 330], [-330, 1420, 300], [640, 700, 200], [-200, 560, 160], [700, 1500, 220]].forEach(function (q) {
    s += P_("M" + q[0] + " " + q[1] + " q" + q[2] * 0.5 + " 34 " + q[2] + " -26", BEDD, 9) + P_("M" + (q[0] + 16) + " " + (q[1] + 15) + " q" + q[2] * 0.5 + " 30 " + q[2] * 0.8 + " -20", BEDL, 5); });
  return s + '<rect x="-1200" y="-900" width="3100" height="4300" fill="url(#hatch)" opacity=".28"/>';
}
// الصوابع: [قاعدة x,y، طول، عرض، زاوية]
var FNG = [[226, 494, 208, 58, -13], [290, 470, 256, 62, -4], [356, 474, 238, 60, 4], [417, 504, 182, 52, 13]];
var THB = [448, 664, 205, 66, 47];
function fingP(L, w) { var h = w / 2; return "M" + f(-h * 1.02) + " 40 C" + f(-h * 1.08) + " " + f(-L * 0.3) + " " + f(-h * 0.84) + " " + f(-L * 0.42) + " " + f(-h * 0.94) + " " + f(-L * 0.55) + " C" + f(-h * 0.98) + " " + f(-L * 0.8) + " " + f(-h * 0.82) + " " + f(-L) + " 0 " + f(-L) + " C" + f(h * 0.82) + " " + f(-L) + " " + f(h * 0.98) + " " + f(-L * 0.8) + " " + f(h * 0.94) + " " + f(-L * 0.55) + " C" + f(h * 0.84) + " " + f(-L * 0.42) + " " + f(h * 1.08) + " " + f(-L * 0.3) + " " + f(h * 1.02) + " 40 Z"; }
function fingN(q, tw, xr, thumb) {
  var L = q[2], w = q[3], h = w / 2, d = fingP(L, w), s = '<path d="' + d + '" fill="url(#skN)" stroke="' + INK + '" stroke-width="3.6" stroke-linejoin="round"/>' + clipD(d, '<rect x="' + f(h * 0.35) + '" y="' + f(-L - 10) + '" width="60" height="' + (L + 60) + '" fill="url(#hatch)" opacity=".7"/>');
  var J = thumb ? [0.5] : [0.36, 0.68]; J.forEach(function (j) { s += P_("M" + f(-h * 0.52) + " " + f(-L * j) + " q" + f(h * 0.5) + " -7 " + f(h * 1.04) + " 0 M" + f(-h * 0.42) + " " + f(-L * j + 8) + " q" + f(h * 0.42) + " -6 " + f(h * 0.84) + " 0", SKND, 2.8); });
  var nw = w * 0.31, nt = -L + w * 0.13, nb = -L + w * 0.86;
  s += shape("M" + f(-nw) + " " + f(nb - 8) + " L" + f(-nw) + " " + f(nt + 14) + " C" + f(-nw) + " " + f(nt - 3) + " " + f(nw) + " " + f(nt - 3) + " " + f(nw) + " " + f(nt + 14) + " L" + f(nw) + " " + f(nb - 8) + " C" + f(nw * 0.8) + " " + f(nb + 5) + " " + f(-nw * 0.8) + " " + f(nb + 5) + " " + f(-nw) + " " + f(nb - 8) + " Z", "#f6d3c4", false, 2.4) + P_("M" + f(-nw * 0.45) + " " + f(nt + 16) + " v" + f(w * 0.3), "#fff", 4.5);
  return G(q[0], q[1], 1, s, q[4] + (tw || 0));
}
var PALM = "M196 500 C188 560 192 640 214 706 C224 742 236 762 240 800 L400 800 C404 768 424 742 446 706 C470 662 462 570 446 512 C430 486 408 492 388 484 C372 466 340 462 324 474 C308 458 272 456 258 478 C240 478 206 478 196 500 Z";
var ARMP = "M240 780 C232 900 208 1040 206 1180 C204 1290 220 1330 218 1400 C210 1560 196 1760 178 2000 L470 2000 C456 1760 446 1560 436 1400 C434 1330 446 1270 440 1170 C430 1030 404 900 400 780 Z";
var NERV = [[330, 2010], [326, 1800], [318, 1660], [322, 1500], [330, 1340], [326, 1180], [322, 1000], [320, 850], [322, 740]];
function tipF(q, k) { var a = q[4] * Math.PI / 180; return [q[0] + Math.sin(a) * q[2] * k, q[1] - Math.cos(a) * q[2] * k]; }
function smoothP(P) { var d = "M" + f(P[0][0]) + " " + f(P[0][1]), i; for (i = 1; i < P.length - 1; i++) d += " Q" + f(P[i][0]) + " " + f(P[i][1]) + " " + f((P[i][0] + P[i + 1][0]) / 2) + " " + f((P[i][1] + P[i + 1][1]) / 2); return d + " L" + f(P[P.length - 1][0]) + " " + f(P[P.length - 1][1]); }
function branches() { return FNG.map(function (q) { return [[322, 740], [lerp(322, q[0], 0.4), 640], [q[0], q[1]], tipF(q, 0.5), tipF(q, 0.84)]; }).concat([[[322, 740], [392, 700], [THB[0], THB[1]], tipF(THB, 0.8)]]); }
// العصب: k ظهوره، weak ضعف الإشارة بعد الزنقة
function nerveN(t, k, weak) {
  if (k <= 0) return ""; var s = "", B = branches(), D = [smoothP(NERV)].concat(B.map(smoothP)), W = [15, 7, 7, 7, 7, 7], i;
  D.forEach(function (d, j) { s += '<path d="' + d + '" stroke="#ffd24a" stroke-width="' + W[j] * 3 + '" fill="none" stroke-linecap="round" opacity=".28"/>'; });
  D.forEach(function (d, j) { s += P_(d, INK, W[j] + 5); }); D.forEach(function (d, j) { s += P_(d, "#f2c14e", W[j]); }); s += P_(D[0], "#fff0b4", 4);
  for (i = 0; i < 11; i++) { var p = wrap(t * 0.32 + i / 11, 0, 1), q = along(NERV, p), a = q[1] < 1560 ? 1 - weak * (0.65 + 0.35 * Math.sin(t * 17 + i * 3)) : 1; s += gl(q[0], q[1], 38, "gNv", a) + op(a, circle(q[0], q[1], 7.5, "#fffbe6", false, 2)); }
  B.forEach(function (b, j) { for (i = 0; i < 2; i++) { var q = along(b, wrap(t * 0.8 + i / 2 + j * 0.17, 0, 1)); s += gl(q[0], q[1], 24, "gNv", 1 - weak * 0.6); } });
  return op(k, s);
}
function bone(x1, y1, x2, y2, w) { var a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, L = Math.hypot(x2 - x1, y2 - y1), h = w / 2; return G(x1, y1, 1, shape("M0 " + f(-h * 1.3) + " C" + f(L * 0.12) + " " + f(-h * 1.3) + " " + f(L * 0.14) + " " + f(-h * 0.8) + " " + f(L * 0.2) + " " + f(-h * 0.8) + " H" + f(L * 0.8) + " C" + f(L * 0.86) + " " + f(-h * 0.8) + " " + f(L * 0.88) + " " + f(-h * 1.3) + " " + f(L) + " " + f(-h * 1.3) + " C" + f(L + h) + " " + f(-h) + " " + f(L + h) + " " + f(h) + " " + f(L) + " " + f(h * 1.3) + " C" + f(L * 0.88) + " " + f(h * 1.3) + " " + f(L * 0.86) + " " + f(h * 0.8) + " " + f(L * 0.8) + " " + f(h * 0.8) + " H" + f(L * 0.2) + " C" + f(L * 0.14) + " " + f(h * 0.8) + " " + f(L * 0.12) + " " + f(h * 1.3) + " 0 " + f(h * 1.3) + " C" + f(-h) + " " + f(h) + " " + f(-h) + " " + f(-h) + " 0 " + f(-h * 1.3) + " Z", "#f3ead4", true, 2.6), a); }
function bonesN() {
  var s = bone(384, 830, 380, 1300, 38) + bone(268, 830, 272, 1300, 30) + bone(322, 1366, 322, 1960, 56);
  [[270, 790], [302, 796], [336, 796], [368, 790], [288, 762], [322, 764], [356, 760]].forEach(function (q) { s += E(q[0], q[1], 17, 14, "#f3ead4", 2.4); });
  FNG.forEach(function (q, i) { var a = tipF(q, 0.06), b = tipF(q, 0.33), c = tipF(q, 0.4), d = tipF(q, 0.64), e = tipF(q, 0.71), g = tipF(q, 0.9), m = 274 + i * 32; s += bone(m, 738, q[0], q[1], 19) + bone(a[0], a[1] - 4, b[0], b[1], 18) + bone(c[0], c[1], d[0], d[1], 15) + bone(e[0], e[1], g[0], g[1], 12); });
  var a = tipF(THB, 0.02), b = tipF(THB, 0.42), c = tipF(THB, 0.5), d = tipF(THB, 0.86); return s + bone(390, 744, a[0], a[1], 20) + bone(a[0] + 9, a[1] - 9, b[0], b[1], 18) + bone(c[0], c[1], d[0], d[1], 15);
}
// o: numb زُرقة التنميل 0..1، xr شفافية 0..1، nerve، weak، tw رعشة صوابع
function armN(t, o) {
  o = o || {}; var all = PALM + " " + ARMP, tw = (o.tw || 0) * Math.sin(t * 9), s = "", i, body = "";
  var F = FNG.map(function (q, i) { return fingN(q, tw * (i % 2 ? 1 : -1)); }).join("") + fingN(THB, tw, 0, 1);
  // ضل على الملاية
  s += '<g transform="translate(26 22)" opacity=".32">' + '<path d="' + all + '" fill="#1f2d30"/>' + FNG.concat([THB]).map(function (q) { return G(q[0], q[1], 1, '<path d="' + fingP(q[2], q[3]) + '" fill="#1f2d30"/>', q[4]); }).join("") + '</g>';
  body += '<path d="' + ARMP + '" fill="url(#skN)" stroke="' + INK + '" stroke-width="4"/>' + F + '<path d="' + PALM + '" fill="url(#skN)"/>' + P_("M196 500 C188 560 192 640 214 706 C224 742 236 762 240 800 M400 800 C404 768 424 742 438 720", INK, 3.8);
  body += P_("M196 500 q3 -10 8 -14 M250 482 q8 -8 14 -6 M318 476 q8 -8 14 -4 M384 486 q8 -4 12 2 M443 508 q7 40 9 88", INK, 3.4);
  body += clipD(ARMP + " " + PALM, '<path d="M400 480 C420 700 372 800 384 1000 C400 1200 392 1500 410 2000 H520 V480 Z" fill="url(#hatch)" opacity=".8"/>');
  body += P_("M232 520 q14 -12 28 0 M294 500 q14 -12 30 0 M354 504 q14 -12 28 0 M408 530 q12 -10 24 2", SKND, 3.4) + P_("M250 790 q70 16 142 0 M256 804 q64 14 130 0", SKND, 3) + P_("M246 560 q12 60 28 110 M312 540 q2 60 6 120 M374 548 q-6 60 -20 110", "#cf9472", 3.6) + P_("M232 1350 q40 14 74 2 M330 1356 q44 10 88 -6", SKND, 3.2);
  for (i = 0; i < 34; i++) body += P_("M" + f(236 + hash(i) * 160) + " " + f(880 + i * 26) + " q5 6 3 13", "#b98263", 1.8);
  s += body;
  if (o.numb) s += op(o.numb * 0.6, '<path d="' + PALM + '" fill="' + NUM + '"/>' + FNG.concat([THB]).map(function (q) { return G(q[0], q[1], 1, '<path d="' + fingP(q[2] - 2, q[3] - 4) + '" fill="' + NUM + '"/>', q[4]); }).join("") + clipD(ARMP, '<linearGradient id="nmG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + NUM + '"/><stop offset="1" stop-color="' + NUM + '" stop-opacity="0"/></linearGradient><rect x="150" y="800" width="350" height="420" fill="url(#nmG)"/>'));
  if (o.xr) s += op(o.xr * 0.8, clipD(ARMP + " " + PALM, '<rect x="100" y="440" width="460" height="1600" fill="#7b5146"/>') + FNG.concat([THB]).map(function (q) { return G(q[0], q[1], 1, '<path d="' + fingP(q[2] - 3, q[3] - 6) + '" fill="#7b5146"/>', q[4]); }).join("")) + op(o.xr, bonesN());
  return s + nerveN(t, o.nerve || 0, o.weak || 0);
}
// شرارات التنميل على الإيد: نجوم رباعية. k الكمية
function spark4(x, y, r, rot, col) { var q = r * 0.17; return G(x, y, 1, '<path d="M0 ' + f(-r) + ' L' + f(q) + ' ' + f(-q) + ' L' + f(r) + ' 0 L' + f(q) + ' ' + f(q) + ' L0 ' + f(r) + ' L' + f(-q) + ' ' + f(q) + ' L' + f(-r) + ' 0 L' + f(-q) + ' ' + f(-q) + ' Z" fill="' + col + '" stroke="' + INK + '" stroke-width="' + f(clamp(r / 22) * 1.8) + '" stroke-linejoin="round"/>', rot); }
var PRK = (function () { var P = [], i; for (i = 0; i < 74; i++) P.push([212 + hash(i) * 226, 500 + hash(i + 90) * 270]); FNG.concat([THB]).forEach(function (q, j) { for (i = 0; i < 9; i++) { var p = tipF(q, 0.08 + i * 0.108); P.push([p[0] + (hash(i + j * 11) - 0.5) * 44, p[1] + (hash(i + j * 7 + 3) - 0.5) * 16]); } }); return P; })();
function pricks(t, k, big) { if (k <= 0) return ""; var s = ""; PRK.forEach(function (p, i) { if (hash(i + 40) > k) return; var a = wrap(t * (1.1 + hash(i + 5) * 0.9) + hash(i), 0, 1), v = Math.sin(a * Math.PI); if (v < 0.3) return; s += spark4(p[0], p[1], (13 + hash(i + 9) * 15) * v * (big || 1), hash(i + 2) * 50 - 25, i % 5 === 0 ? "#fff" : i % 3 === 0 ? "#ff9d3c" : "#ffd94f"); }); return s; }
// الراجل النايم: راسه فوق الدراع، وشه لليمين، وجسمه لتحت
function sleepN(t, o) {
  o = o || {}; var br = Math.sin(t * 1.7), s = "", skin = "#e6ae8a";
  var body = "M196 1930 C150 1960 110 2010 96 2110 L60 2900 H640 L590 2140 C580 2030 540 1960 452 1922 C400 1950 260 1952 196 1930 Z";
  s += '<path d="' + body + '" transform="translate(28 20)" fill="#1f2d30" opacity=".3"/>' + shape(body, TEEN, true, 4) + P_("M206 1932 C260 1976 390 1978 446 1926", TEED, 13) + P_("M206 1932 C260 1976 390 1978 446 1926", INK, 3) + P_("M150 2060 q40 30 60 90 M520 2030 q-20 50 -10 110", TEED, 6);
  // الرقبة
  s += shape("M236 1780 C240 1850 226 1900 208 1934 C264 1974 390 1974 440 1926 C414 1890 412 1850 418 1800 Z", skin, false, 3.8) + clipD("M236 1780 C240 1850 226 1900 208 1934 C264 1974 390 1974 440 1926 C414 1890 412 1850 418 1800 Z", '<rect x="200" y="1780" width="300" height="70" fill="url(#hatch)"/>');
  // الراس من الجنب، العين مقفولة
  var H = "M190 1640 C186 1540 250 1478 338 1480 C424 1482 478 1530 482 1598 C484 1618 478 1630 482 1644 C492 1668 512 1690 514 1702 C514 1712 498 1714 490 1716 C488 1726 496 1732 494 1742 C488 1748 490 1752 492 1760 C488 1774 478 1776 480 1790 C482 1822 452 1838 420 1834 C384 1830 360 1816 340 1800 C300 1812 240 1812 226 1776 C200 1740 192 1700 190 1640 Z";
  s += '<path d="' + H + '" transform="translate(24 18)" fill="#1f2d30" opacity=".28"/>' + shape(H, skin, false, 4);
  s += clipD(H, '<path d="M332 1806 C346 1770 356 1748 362 1730 C400 1776 440 1770 478 1778 C520 1800 470 1850 420 1846 Z" fill="#8a6a58" opacity=".42"/>' + gl(436, 1704, 34, "gRd", 0.28));
  var hair = "M184 1650 C176 1530 250 1464 342 1466 C420 1466 470 1500 482 1560 C452 1572 424 1566 408 1580 C396 1600 398 1626 384 1642 C376 1656 372 1684 362 1700 C352 1690 352 1668 340 1658 C312 1650 302 1690 312 1724 C304 1750 290 1770 272 1790 C246 1800 226 1790 216 1764 C196 1730 186 1694 184 1650 Z";
  s += shape(hair, HRN, false, 3.6); for (var i = 0; i < 13; i++) s += P_("M" + f(214 + i * 18) + " " + f(1548 - Math.sin(i / 12 * 3) * 42) + " q" + f(-14 + i * 2.4) + " 34 " + f(-8 + i * 1.8) + " " + f(64 - i * 2.4), "#5b463a", 3.4);
  s += shape("M318 1668 C326 1646 356 1650 358 1676 C360 1700 346 1722 334 1722 C322 1720 312 1690 318 1668 Z", skin, false, 3.4) + P_("M328 1674 q14 -10 20 6 q0 16 -12 24", SKND, 3);
  s += P_("M422 1622 q22 -14 46 -4", HRN, 8) + P_("M426 1658 q18 13 40 2", INK, 4.6) + P_("M432 1663 l-4 8 M442 1666 l-1 9 M453 1665 l3 8", INK, 2.6) + P_("M462 1750 q14 5 28 -3", "#9c4a3c", 4.4) + P_("M488 1706 q-8 0 -10 7", SKND, 3.2);
  // الدراع التاني قدامه
  s += limb3([[500, 2010], [600, 2170], [700, 2060]], "#e6ae8a", 78) + shape("M446 1950 C520 1950 566 2010 596 2090 C574 2130 530 2146 490 2140 C470 2080 440 2020 446 1950 Z", TEEN, true, 3.8) + G(700, 2060, 1.25, shape("M-30 14 C-34 -30 -10 -58 16 -84 C28 -94 38 -82 30 -70 L52 -92 C64 -100 74 -86 64 -76 L72 -82 C84 -84 88 -72 78 -62 L80 -60 C90 -56 86 -46 78 -40 C60 -14 44 10 30 32 C10 44 -20 38 -30 14 Z", "#e6ae8a", false, 3) + P_("M30 -70 L14 -48 M64 -76 L38 -46 M78 -62 L52 -34", SKND, 2.8));
  // البطانية
  var bl = "M-1200 2230 C-500 2180 -60 2210 160 " + f(2186 + br * 5) + " C360 " + f(2160 + br * 7) + " 620 2210 900 2196 C1300 2180 1600 2210 1900 2200 V3400 H-1200 Z";
  s += shape(bl, "#c9705a", true, 4) + P_("M-1200 2276 C-500 2226 -60 2256 160 " + f(2232 + br * 5) + " C360 " + f(2206 + br * 7) + " 620 2256 900 2242 C1300 2226 1600 2256 1900 2246", "#f3dfc4", 22);
  return s;
}
