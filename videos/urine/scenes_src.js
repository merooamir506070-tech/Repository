// ══════════════ ألوان البول: رسومات الفيديو ══════════════
// الرسمات المشتركة: uri() جسم من قدام شفاف (الكلى والحالبين والمثانة)، وshelf() رف عليه كوبايات بكل الألوان.
var KID = "#c46a58", KIDD = "#9a4a3c", AORTA = "#c9463e", IVC = "#5a7fb0", URINE = "#f0d24a", LUNG = "#f4d6cf", LIV = "#b9715a",
    GLASSL = "#eef4f4", BEET = "#8e2a4a", HONEY = "#d99a26", TEA = "#8a5a32", SEPIA = "#e2cfa6", WOOD = "#9a6a3e", GERM = "#7fae4a";
function clipStr(d, inner) { var id = "cs" + (++CLIPN); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function sub(P, p) { var out = [P[0]], n = 40; for (var i = 1; i <= n; i++) out.push(along(P, i / n * clamp(p))); return out; }
function mir2(P) { return P.map(function (q) { return [640 - q[0], q[1]]; }); }

var BSK = "#c98b62", BSKS = "#a86c48";
// ══ الجسم من قدام (نفس نسب جسم فيديو التكميم) ══
function torsoD() {
  var H = [[344, 214], [348, 248], [420, 262], [512, 276], [552, 302], [562, 344], [548, 390], [540, 470], [528, 560], [508, 650], [512, 750], [532, 850], [540, 950], [542, 1000]];
  H = H.map(function (q) { return q[1] >= 262 ? [320 + (q[0] - 320) * 0.93, q[1]] : q; });
  return smoothClosed(H.concat(mir2(H).reverse()));
}
var HEADTF = 'translate(320 205) scale(1.45) translate(-320 -205)';
function headAwake(t, worried) {
  var s = R(288, 192, 64, 62, BSK, 2.2, 14), h = E(320, 156, 48, 56, BSK, 2.4) + E(272, 160, 8, 14, BSK, 2) + E(368, 160, 8, 14, BSK, 2);
  var cur = ""; for (var i = 0; i < 11; i++) { var a = Math.PI + i / 10 * Math.PI; cur += circle(320 + Math.cos(a) * 46, 136 + Math.sin(a) * 40, 13, "#1f1a17", false, 1.6); }
  h += '<path d="M274 146 C270 100 370 100 366 146 C352 128 288 128 274 146 Z" fill="#1f1a17" stroke="' + INK + '" stroke-width="1.6"/>' + cur;
  h += '<path d="M274 166 C276 214 300 218 320 218 C340 218 364 214 366 166 C356 192 342 200 320 200 C298 200 284 192 274 166 Z" fill="#2e2622" stroke="' + INK + '" stroke-width="1.6"/>';
  var bl = (t % 3.2) < 0.12 ? 0.15 : 1;
  h += E(304, 160, 5, 6 * bl, INK, 0) + E(336, 160, 5, 6 * bl, INK, 0);
  h += worried ? '<path d="M294 146 l16 4 M346 146 l-16 4" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/><path d="M310 196 q10 -6 20 0" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>'
               : '<path d="M294 148 q10 -5 18 -1 M328 147 q8 -4 18 1" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M309 189 q11 7 22 0" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  h += '<path d="M320 166 L316 180 L324 180" stroke="' + BSKS + '" stroke-width="2" fill="none"/>';
  return s + '<g transform="' + HEADTF + '">' + h + '</g>';
}
function armP(sx) { var P = [[524, 336], [560, 590], [574, 830]]; return P.map(function (q) { return sx > 0 ? q : [640 - q[0], q[1]]; }); }
function limbs(t) {
  var s = "", sw = Math.sin(t * 1.2) * 2;
  [1, -1].forEach(function (sx) {
    var A = armP(sx), d1 = poly(A.slice(0, 2)), d2 = poly(A.slice(1));
    s += '<path d="' + d2 + '" stroke="' + INK + '" stroke-width="66" fill="none" stroke-linecap="round"/><path d="' + d1 + '" stroke="' + INK + '" stroke-width="82" fill="none" stroke-linecap="round"/>';
    s += '<path d="' + d2 + '" stroke="' + BSK + '" stroke-width="61" fill="none" stroke-linecap="round"/><path d="' + d1 + '" stroke="' + BSK + '" stroke-width="77" fill="none" stroke-linecap="round"/>';
    s += '<path d="M' + f(A[1][0] - 14 * sx) + ' ' + f(A[1][1] - 6) + ' q' + f(10 * sx) + ' 10 ' + f(22 * sx) + ' 4" stroke="' + BSKS + '" stroke-width="2.2" fill="none"/>';
    var hx = A[2][0] + 4 * sx, hy = A[2][1] + 56 + sw;
    for (var i = 0; i < 4; i++) { var fx = hx - 19 * sx + i * 13 * sx; s += line(fx, hy + 10, fx + 2 * sx, hy + 60 - Math.abs(i - 1.5) * 8, INK, 14) + line(fx, hy + 10, fx + 2 * sx, hy + 60 - Math.abs(i - 1.5) * 8, BSK, 10); }
    s += E(hx, hy, 30, 38, BSK, 2.2) + '<path d="M' + f(hx - 28 * sx) + ' ' + f(hy - 6) + ' q' + f(-12 * sx) + ' 24 ' + f(-6 * sx) + ' 42" stroke="' + INK + '" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M' + f(hx - 22 * sx) + ' ' + f(hy - 6) + ' q' + f(-12 * sx) + ' 24 ' + f(-6 * sx) + ' 42" stroke="' + BSK + '" stroke-width="7.5" fill="none" stroke-linecap="round"/>';
    var M = function (x) { return sx > 0 ? x : 640 - x; };
    s += shape("M" + M(548) + " 960 C" + M(554) + " 1080 " + M(532) + " 1180 " + M(512) + " 1262 C" + M(500) + " 1330 " + M(482) + " 1420 " + M(472) + " 1492 L" + M(420) + " 1492 C" + M(416) + " 1420 " + M(410) + " 1340 " + M(404) + " 1270 C" + M(396) + " 1180 " + M(362) + " 1080 " + M(326) + " 1030 Z", BSK, false, 2.4);
    s += '<path d="M' + M(440) + ' 1256 q' + (22 * sx) + ' -12 ' + (44 * sx) + ' 0 q' + (-22 * sx) + ' 18 ' + (-44 * sx) + ' 0" stroke="' + BSKS + '" stroke-width="2.2" fill="none"/>';
    s += shape("M" + M(418) + " 1486 L" + M(474) + " 1486 C" + M(482) + " 1500 " + M(496) + " 1508 " + M(498) + " 1522 C" + M(498) + " 1534 " + M(482) + " 1538 " + M(450) + " 1538 L" + M(426) + " 1538 C" + M(410) + " 1538 " + M(408) + " 1520 " + M(418) + " 1486 Z", BSK, false, 2.2);
  });
  return s;
}
function shorts() { return shape("M98 940 C94 1000 92 1050 96 1100 L306 1100 L320 1056 L334 1100 L544 1100 C548 1050 546 1000 542 940 C420 958 220 958 98 940 Z", "#7a8a4a", true, 2.4) + '<path d="M97 958 C220 976 420 976 543 958" stroke="' + INK + '" stroke-width="2" fill="none"/>'; }
// كلية على شكل فولة: cx,cy المركز، sx = 1 لو السُرّة (الحوض) ناحية اليمين
function kidneyD(cx, cy, sx) {
  var P = [[0, -74], [34, -66], [50, -30], [48, 20], [30, 66], [0, 76], [-22, 60], [-26, 26], [-14, 6], [-26, -18], [-24, -54]];
  return smoothClosed(P.map(function (q) { return [cx - q[0] * sx, cy + q[1]]; }));
}
var KL = [236, 652], KR = [404, 626];   // كلية يمين الجسم (شمال الشاشة) أوطى شوية
var BLAD = [320, 968];
var URL_ = [[KL[0] + 26, KL[1] + 10], [272, 720], [276, 800], [284, 880], [296, 942]];
var URR_ = [[KR[0] - 26, KR[1] + 10], [370, 700], [366, 790], [358, 880], [344, 942]];
function bladderD(fill) { var r = 1 + 0.12 * clamp(fill); return "M" + f(BLAD[0] - 64 * r) + " " + f(BLAD[1] - 8) + " C" + f(BLAD[0] - 64 * r) + " " + f(BLAD[1] - 56 * r) + " " + f(BLAD[0] + 64 * r) + " " + f(BLAD[1] - 56 * r) + " " + f(BLAD[0] + 64 * r) + " " + f(BLAD[1] - 8) + " C" + f(BLAD[0] + 60 * r) + " " + f(BLAD[1] + 34) + " " + f(BLAD[0] + 20) + " " + f(BLAD[1] + 44) + " " + BLAD[0] + " " + f(BLAD[1] + 46) + " C" + f(BLAD[0] - 20) + " " + f(BLAD[1] + 44) + " " + f(BLAD[0] - 60 * r) + " " + f(BLAD[1] + 34) + " " + f(BLAD[0] - 64 * r) + " " + f(BLAD[1] - 8) + " Z"; }
// o: col لون البول، fill، flow (نقط ماشية)، blood (دم داخل الكلى)، stone، germs، glowK، worried
// ══ راجل عادي من قدام: تيشيرت وجينز، وشباك أشعة على البطن بيبيّن الكلى والمثانة ══
var SHIRTN = "#5f8a5a", SHIRTND = "#4a7046", JEANS = "#4a6a96", JEANSD = "#3a5578", HAIRN = "#3a2a20";
var WIN = [178, 470, 284, 590];   // x, y, عرض, طول
function personN(t, o) {
  o = o || {}; var s = "", sw = Math.sin(t * 1.4) * 2;
  // الرجلين (جينز) والجزمة
  s += shape("M196 850 L318 850 L312 1150 L304 1488 L226 1488 L214 1150 Z", JEANS, false, 2.6) + shape("M444 850 L322 850 L328 1150 L336 1488 L414 1488 L426 1150 Z", JEANS, false, 2.6);
  s += '<path d="M262 880 L264 1480 M378 880 L376 1480" stroke="' + JEANSD + '" stroke-width="2" stroke-dasharray="6 6"/><path d="M234 1160 q30 10 60 0 M346 1160 q30 10 60 0" stroke="' + JEANSD + '" stroke-width="2" fill="none"/>';
  s += shape("M218 1486 L310 1486 C318 1500 318 1520 308 1530 L200 1530 C188 1522 196 1496 218 1486 Z", "#f4f1ea", false, 2.4) + R(196, 1526, 116, 12, "#3a3430", 2, 5);
  s += shape("M422 1486 L330 1486 C322 1500 322 1520 332 1530 L440 1530 C452 1522 444 1496 422 1486 Z", "#f4f1ea", false, 2.4) + R(328, 1526, 116, 12, "#3a3430", 2, 5);
  // الدراعين (جلد) تحت الكم
  [[1, 0], [-1, 1]].forEach(function (q) { var sx = q[0], M = function (x) { return sx > 0 ? 640 - x : x; };
    var P = [[M(170), 440], [M(146 + sw * 0.5), 660], [M(136 + sw), 860]], d = poly(P);
    s += '<path d="' + d + '" stroke="' + INK + '" stroke-width="46" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + BSK + '" stroke-width="41" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    s += '<path d="M' + M(136) + ' 664 q' + f(10 * (sx > 0 ? -1 : 1)) + ' 6 20 0" stroke="' + BSKS + '" stroke-width="2.2" fill="none"/>';
    var hx = M(136 + sw), hy = 900; s += E(hx, hy, 26, 36, BSK, 2.4) + '<path d="M' + f(hx - 12) + ' 920 v18 M' + f(hx) + ' 924 v18 M' + f(hx + 12) + ' 920 v16" stroke="' + BSKS + '" stroke-width="2" fill="none"/>';
  });
  // التيشيرت بكمّ قصير
  s += shape("M206 300 Q320 282 434 300 L486 330 L500 452 L452 466 L446 860 L194 860 L188 466 L140 452 L154 330 Z", SHIRTN, true, 2.6);
  s += '<path d="M188 466 L194 360 M452 466 L446 360" stroke="' + SHIRTND + '" stroke-width="2.4" fill="none"/>';
  s += R(192, 846, 256, 24, "#5a3e2a", 2.2, 4) + R(306, 848, 28, 20, "#c9a23a", 2, 3);
  // الرقبة والدماغ
  s += R(292, 236, 56, 74, BSK, 2.4, 10) + '<path d="M286 296 Q320 330 354 296" fill="' + BSK + '" stroke="' + INK + '" stroke-width="2.4"/>';
  var hd = "";
  hd += E(256, 186, 12, 20, BSK, 2.2) + E(384, 186, 12, 20, BSK, 2.2) + E(320, 176, 64, 80, BSK, 2.6);
  hd += '<path d="M256 170 C250 96 300 82 330 86 C372 88 392 120 386 168 C378 140 366 122 344 118 C320 130 290 132 270 128 C262 140 258 154 256 170 Z" fill="' + HAIRN + '" stroke="' + INK + '" stroke-width="2"/>';
  var bl = (t % 3.4) < 0.12 ? 0.15 : 1;
  hd += E(296, 182, 11, 8 * bl, "#fff", 1.8) + E(344, 182, 11, 8 * bl, "#fff", 1.8) + circle(297, 183, 4.5 * bl, INK, false, 0) + circle(345, 183, 4.5 * bl, INK, false, 0);
  hd += o.worried ? '<path d="M282 160 l26 6 M358 160 l-26 6" stroke="' + HAIRN + '" stroke-width="4" stroke-linecap="round"/><path d="M304 230 q16 -8 32 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
                 : '<path d="M282 164 q14 -8 28 -2 M330 162 q14 -6 28 2" stroke="' + HAIRN + '" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M302 224 q18 10 36 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  hd += '<path d="M320 186 Q314 206 322 210" stroke="' + BSKS + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  s += '<g transform="translate(320 300) scale(1.22) translate(-320 -300)">' + hd + '</g>';
  return s;
}
function uri(t, o) {
  o = o || {}; var s = paper() + '<rect x="-600" y="1300" width="1840" height="900" fill="' + PAPER + '"/>', col = o.col || URINE;
  s += personN(t, o);
  var x0 = WIN[0], y0 = WIN[1], w = WIN[2], h = WIN[3], WD = "M" + x0 + " " + (y0 + 24) + " Q" + x0 + " " + y0 + " " + (x0 + 24) + " " + y0 + " H" + (x0 + w - 24) + " Q" + (x0 + w) + " " + y0 + " " + (x0 + w) + " " + (y0 + 24) + " V" + (y0 + h - 24) + " Q" + (x0 + w) + " " + (y0 + h) + " " + (x0 + w - 24) + " " + (y0 + h) + " H" + (x0 + 24) + " Q" + x0 + " " + (y0 + h) + " " + x0 + " " + (y0 + h - 24) + " Z";
  var o_ = '<rect x="100" y="400" width="440" height="700" fill="#f3d2b8"/>';
  // الكبد (فوق شمال الشاشة)، والضلوع التحتانية، والعمود الفقري
  o_ += '<path d="M150 470 C220 470 300 480 360 490 C330 520 280 550 220 566 C190 572 160 560 150 540 Z" fill="' + LIV + '" stroke="' + INK + '" stroke-width="1.8" opacity=".6"/>';
  o_ += '<path d="M160 520 Q240 470 320 500 Q400 470 480 520 M170 570 Q240 520 300 540 M470 570 Q400 520 340 540" stroke="#d9b8a0" stroke-width="7" fill="none" opacity=".8"/>';
  for (var v = 0; v < 9; v++) o_ += R(308, 488 + v * 52, 24, 40, "#efe6d4", 1.6, 6).replace('stroke-width="1.6"', 'stroke-width="1.6" opacity=".55"');
  o_ += '<path d="M220 1000 C240 940 300 930 320 950 C340 930 400 940 420 1000" stroke="#e6d7c0" stroke-width="16" fill="none" opacity=".8"/>';
  var s0 = s; s = o_;
  // الأورطى (أحمر) والوريد (أزرق) وفروعهم للكلى وللرجلين
  s += tube([[334, 420], [334, 600], [334, 840], [372, 930], [400, 1040]], 13, AORTA) + tube([[334, 840], [300, 930], [272, 1040]], 11, AORTA);
  s += tube([[306, 420], [306, 600], [306, 850], [268, 930], [244, 1040]], 13, IVC) + tube([[306, 850], [342, 930], [372, 1040]], 10, IVC);
  s += tube([[334, 612], [370, 620], [KR[0] - 22, KR[1] - 6]], 8, AORTA) + tube([[334, 630], [300, 640], [KL[0] + 22, KL[1] - 6]], 8, AORTA);
  s += tube([[306, 600], [350, 604], [KR[0] - 22, KR[1] + 4]], 7, IVC) + tube([[306, 620], [280, 630], [KL[0] + 22, KL[1] + 4]], 7, IVC);
  if (o.flow) {
    s += flow([[334, 430], [334, 612], [370, 620], [KR[0] - 22, KR[1] - 6]], t, 5, "#ff9a8a", 0.5, 4.5) + flow([[334, 440], [334, 630], [300, 640], [KL[0] + 22, KL[1] - 6]], t + 0.4, 5, "#ff9a8a", 0.5, 4.5);
  }
  // الكلى
  [[KL, -1], [KR, 1]].forEach(function (k) {
    var d = kidneyD(k[0][0], k[0][1], k[1]);
    if (o.glowK) s += '<ellipse cx="' + k[0][0] + '" cy="' + k[0][1] + '" rx="90" ry="110" fill="url(#glowO)" opacity="' + f(o.glowK * (0.7 + 0.3 * Math.sin(t * 5))) + '"/>';
    s += shape(d, KID, true, 2.6) + clipStr(d, '<path d="M' + (k[0][0] - 30 * -k[1]) + ' ' + (k[0][1] - 40) + ' q' + (-20 * -k[1]) + ' 40 0 80 M' + (k[0][0] - 10 * -k[1]) + ' ' + (k[0][1] - 54) + ' q' + (-24 * -k[1]) + ' 54 0 108" stroke="' + KIDD + '" stroke-width="2.4" fill="none"/>');
    s += E(k[0][0] + 16 * k[1] * -1, k[0][1] + 6, 12, 18, col, 1.8);   // حوض الكلية
  });
  // الحالبين والمثانة
  s += tube(URL_, 7, col) + tube(URR_, 7, col);
  if (o.stone) { var q = along(URL_, 0.42); s += G(q[0], q[1], pop(o.stone), shape("M-12 -6 L-4 -14 L8 -10 L14 0 L8 12 L-6 12 L-14 4 Z", "#b9a37a", true, 2.2), t * 20); }
  var bd = bladderD(o.fill || 0.6), lv = BLAD[1] + 40 - 90 * clamp(o.fill == null ? 0.6 : o.fill);
  s += shape(bd, "#f6e6d8", false, 2.6) + clipStr(bd, '<path d="M200 ' + f(lv) + ' q30 ' + f(-6 * Math.sin(t * 3)) + ' 60 0 t60 0 t60 0 t60 0 V1100 H200 Z" fill="' + col + '" opacity=".9"/>') + shape(bd, "none", false, 2.6);
  if (o.germs) for (var g = 0; g < 5; g++) s += op(o.germs, germ(290 + (g % 3) * 28 + Math.sin(t * 2 + g) * 6, 960 + Math.floor(g / 3) * 20 + Math.cos(t * 2.4 + g) * 4, 0.55, t + g));
  if (o.flow) s += flow(URL_, t, 3, col, 0.45, 4.5) + flow(URR_, t + 0.3, 3, col, 0.45, 4.5);
  var sy = y0 + ((t * 120) % h);
  s = s0 + '<path d="' + WD + '" fill="#000" opacity=".25" transform="translate(6 7)"/>' + clipStr(WD, s + '<rect x="' + x0 + '" y="' + f(sy) + '" width="' + w + '" height="5" fill="#9fe8ff" opacity=".45"/>') + '<path d="' + WD + '" fill="none" stroke="' + INK + '" stroke-width="5"/>' + '<path d="' + WD + '" fill="none" stroke="#7fc7e0" stroke-width="2"/>';
  return s;
}
// بكتيريا صغيرة بتتلوى
function germ(x, y, s, t, col) { var w = Math.sin(t * 6) * 6; return G(x, y, s, '<path d="M-26 0 q' + f(-14) + ' ' + f(w) + ' -28 0" stroke="' + INK + '" stroke-width="2" fill="none"/>' + R(-26, -11, 52, 22, col || GERM, 2.2, 11) + circle(-8, -2, 3, "#4f7a2a", false, 0) + circle(8, 3, 3, "#4f7a2a", false, 0), Math.sin(t * 2) * 10); }

// ══ الكوباية ══ o: cloudy، foam (٠–١)، glow، lv (المستوى)
function cupG(x, y, s, col, t, o) {
  o = o || {}; var lv = o.lv == null ? 0.78 : o.lv, top = -180 + 180 * (1 - lv), wv = Math.sin(t * 2.6 + x) * 4;
  var G_ = "M-62 -190 L62 -190 L50 0 L-50 0 Z", g = "";
  if (o.glow) g += '<ellipse cx="0" cy="-90" rx="130" ry="150" fill="url(#glowW)" opacity="' + f(o.glow) + '"/><ellipse cx="0" cy="-90" rx="110" ry="130" fill="#f6ff6a" opacity="' + f(0.25 * o.glow * (0.8 + 0.2 * Math.sin(t * 6))) + '"/>';
  var liq = '<path d="M-80 ' + f(top) + ' q20 ' + f(wv) + ' 40 0 t40 0 t40 0 t40 0 V10 H-80 Z" fill="' + col + '" opacity=".92"/>';
  if (o.cloudy) for (var i = 0; i < 26; i++) { var px = -44 + hsh(i) * 88, py = top + 10 + ((hsh(i + 7) * 160 + t * 8 * (0.5 + hsh(i + 3))) % (-top - 10)); liq += circle(px, py, 2 + hsh(i + 2) * 3, "#fffaf0", false, 0).replace('stroke-width="0"', 'stroke-width="0" opacity=".7"'); }
  if (o.foam) { var fh = 50 * clamp(o.foam); liq += R(-70, top - fh, 140, fh + 6, "#fffdf4", 0); for (var b = 0; b < 14; b++) { var bx = -52 + (b % 7) * 17, by = top - 6 - Math.floor(b / 7) * 22 - (hsh(b) * 10); liq += op(clamp(o.foam * 1.6 - b / 14), circle(bx + Math.sin(t * 2 + b) * 1.5, by, 9 + hsh(b + 5) * 5, "#ffffff", false, 1.6)); } }
  g += clipStr(G_, liq) + shape(G_, "none", false, 3) + '<path d="M-44 -170 L-36 -16" stroke="#fff" stroke-width="6" opacity=".75" stroke-linecap="round"/>';
  if (o.bub !== false) for (var j = 0; j < 4; j++) { var p = (t * 0.4 + j / 4) % 1; g += op(Math.sin(p * Math.PI) * 0.8, circle(-20 + j * 14, -10 + (top + 10) * p, 3, "#ffffff", false, 1)); }
  return G(x, y, s, g);
}
var CUPS = [
  { c: "#eaf3f3", n: "شفاف" }, { c: "#f3e27a", n: "أصفر فاتح" }, { c: "#d39320", n: "عسلي غامق" }, { c: "#e3f230", n: "فسفوري", glow: 1 },
  { c: "#e8822a", n: "برتقالي" }, { c: "#7a4a26", n: "بني" }, { c: "#d0434a", n: "أحمر" }, { c: "#5fae6a", n: "أخضر" },
  { c: "#4f86c9", n: "أزرق" }, { c: "#e9dfb6", n: "عكر", cloudy: 1 }, { c: "#f0d870", n: "رغوة", foam: 1 }];
var CS = 280, CY0 = 720;
function cx_(i) { return 320 + CS * i; }
function shelf(t, o) {
  o = o || {}; var s = paper();
  s += R(-600, CY0, 4000, 26, WOOD, 2.4, 0) + '<rect x="-600" y="' + CY0 + '" width="4000" height="26" fill="url(#hatch)"/>';
  for (var b = -2; b < 14; b++) s += shape("M" + (cx_(b) - 140) + " " + (CY0 + 26) + " l14 0 l0 40 l-14 0 Z", "#7a5230", false, 2);
  CUPS.forEach(function (c, i) {
    var hi = o.focus === i || (o.focus2 === i) ? 1 : 0, sc = 1.35 + 0.12 * hi * (o.hk == null ? 1 : o.hk);
    var col = c.c; if (o.redden != null && i === o.redI) col = o.redden;
    s += cupG(cx_(i), CY0, sc, col, t, { cloudy: c.cloudy, foam: c.foam ? (o.foamK == null ? 1 : o.foamK) : 0, glow: c.glow ? (o.glowK == null ? 0.6 : o.glowK) : 0 });
    s += R(cx_(i) - 92, CY0 + 50, 184, 54, hi ? "#f8f2e4" : "#efe7d4", 2.2, 10) + T(c.n, cx_(i), CY0 + 88, 28, hi ? INK : GREY, 900);
  });
  return s;
}
function camCup(a, b, za, zb, ya, yb) { return function (u, d) { var k = ease(u / 0.9), z = lerp(za || 1.25, zb || 1.3, clamp(u / d)); return [lerp(cx_(a), cx_(b), k), lerp(ya || 560, yb || 560, k), z]; }; }

// ══ أيقونات ══
function lemon(x, y, s, t) { return G(x, y, s, E(0, 0, 60, 44, "#f2dc4a", 2.6) + '<path d="M58 -6 q14 4 14 10 q-6 4 -14 0 M-58 -6 q-14 4 -14 10 q6 4 14 0" fill="#f2dc4a" stroke="' + INK + '" stroke-width="2.2"/><ellipse cx="-16" cy="-14" rx="18" ry="7" fill="#fff" opacity=".6"/>' + shape("M0 -44 C10 -70 40 -74 52 -60 C34 -50 14 -46 0 -44 Z", "#7fae4a", false, 2.2), Math.sin(t * 2) * 6); }
function honeyJar(x, y, s) { return G(x, y, s, R(-50, -80, 100, 110, HONEY, 2.6, 18) + '<rect x="-50" y="-80" width="100" height="110" fill="url(#hatch)"/>' + R(-58, -100, 116, 26, "#c9a26a", 2.4, 6) + R(-34, -50, 68, 40, "#f8f2e4", 2, 6) + T("عسل", 0, -22, 22, INK, 900) + '<path d="M30 -100 q4 30 -4 46" stroke="' + HONEY + '" stroke-width="8" fill="none" stroke-linecap="round"/>'); }
function waterGlass(x, y, s, t) { return G(x, y, s, clipStr("M-40 -70 L40 -70 L32 70 L-32 70 Z", '<path d="M-60 ' + f(-30 + Math.sin(t * 3) * 3) + ' q15 -5 30 0 t30 0 t30 0 t30 0 V80 H-60 Z" fill="#a9d4ea" opacity=".85"/>') + shape("M-40 -70 L40 -70 L32 70 L-32 70 Z", "none", false, 2.6) + '<path d="M-28 -50 L-22 50" stroke="#fff" stroke-width="5" opacity=".75" stroke-linecap="round"/>'); }
function bottle(x, y, s, rot, t) { return G(x, y, s, R(-36, -90, 72, 170, "#cfe8f2", 2.6, 18) + '<rect x="-36" y="-30" width="72" height="110" rx="10" fill="#8ec6e3" opacity=".8"/>' + R(-18, -120, 36, 34, "#4f86c9", 2.4, 6) + R(-36, -10, 72, 36, "#f8f2e4", 2, 4) + T("مية", 0, 16, 22, BLUE, 900), rot || 0); }
function capsule(x, y, s, txt, t) { return G(x, y, s, '<path d="M-70 -30 H0 V30 H-70 A30 30 0 0 1 -70 -30 Z" fill="#e8d84a" stroke="' + INK + '" stroke-width="2.6"/><path d="M0 -30 H70 A30 30 0 0 1 70 30 H0 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M-80 -16 H-30" stroke="#fff" stroke-width="5" opacity=".7" stroke-linecap="round"/>' + '<text x="38" y="10" text-anchor="middle" style="font:900 30px Noto Sans Arabic;fill:#fff;direction:ltr">' + txt + '</text>', -18 + Math.sin(t * 2) * 6); }
function pillI(x, y, s, col) { return G(x, y, s, E(0, 0, 44, 30, col || "#f4efe0", 2.6) + line(-30, 0, 30, 0, INK, 2.2)); }
function liverI(x, y, s, glow, t) { return G(x, y, s, (glow ? '<ellipse cx="0" cy="0" rx="120" ry="80" fill="url(#glowO)" opacity="' + f(glow * (0.7 + 0.3 * Math.sin(t * 5))) + '"/>' : "") + shape("M-90 -20 C-40 -60 30 -56 90 -40 C80 0 30 30 -10 46 C-50 60 -86 40 -90 -20 Z", LIV, true, 2.6) + '<path d="M20 -50 C14 -20 6 10 -4 40" stroke="#8e523f" stroke-width="2.4" fill="none"/>' + E(-20, 44, 12, 18, "#8fae5a", 2)); }
function teaCup(x, y, s, t) { var st = ""; for (var i = 0; i < 2; i++) st += '<path d="M' + (-14 + i * 24) + ' -60 q' + f(10 * Math.sin(t * 3 + i)) + ' -20 0 -40" stroke="' + GREY + '" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/>'; return G(x, y, s, st + E(0, 40, 80, 14, "#f4efe0", 2.4) + shape("M-56 -40 L56 -40 C56 10 30 34 0 34 C-30 34 -56 10 -56 -40 Z", "#f4efe0", false, 2.6) + E(0, -40, 56, 10, TEA, 2.2) + '<path d="M56 -26 q30 0 26 22 q-4 18 -32 14" stroke="' + INK + '" stroke-width="7" fill="none"/>'); }
function beet(x, y, s, t) { return G(x, y, s, shape("M-8 -60 C-30 -100 -40 -110 -50 -104 C-30 -90 -20 -76 -14 -60 Z", "#6fa04a", false, 2) + shape("M6 -60 C20 -110 40 -116 48 -106 C30 -94 22 -78 14 -60 Z", "#6fa04a", false, 2) + shape("M0 -62 C50 -62 66 -20 56 14 C46 46 14 70 0 96 C-14 70 -46 46 -56 14 C-66 -20 -50 -62 0 -62 Z", BEET, true, 2.6) + '<path d="M-30 -20 q30 14 60 0 M-26 14 q26 10 52 0" stroke="#b44a6e" stroke-width="2.4" fill="none"/>', Math.sin(t * 2) * 5); }
function bloodDrop(x, y, s) { return G(x, y, s, shape("M0 -60 C24 -22 38 0 38 22 A38 38 0 0 1 -38 22 C-38 0 -24 -22 0 -60 Z", "#c0262e", false, 2.6) + '<path d="M-16 14 a18 18 0 0 0 14 22" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>'); }
function siren(x, y, s, t) { var on = Math.sin(t * 12) > 0; return G(x, y, s, (on ? '<ellipse cx="0" cy="-30" rx="110" ry="80" fill="#ff3b30" opacity=".25"/>' : "") + R(-50, 10, 100, 24, "#5f6670", 2.4, 4) + shape("M-38 10 L-38 -30 A38 38 0 0 1 38 -30 L38 10 Z", on ? "#ff4a3a" : "#c0262e", false, 2.6) + '<path d="M-20 -30 A20 20 0 0 1 0 -50" stroke="#fff" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round"/>'); }
function dumbbellArm(x, y, s, t) {
  var a = 0.5 + 0.5 * Math.sin(t * 4), ex = 60, ey = 0, hx = ex + lerp(110, 40, a), hy = ey - lerp(10, 110, a), g = "";
  g += line(-80, 10, ex, ey, INK, 52) + line(-80, 10, ex, ey, SKINB, 46) + '<path d="M-50 -14 q50 ' + f(-30 - 16 * a) + ' 100 0" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.4"/>';
  g += line(ex, ey, hx, hy, INK, 44) + line(ex, ey, hx, hy, SKINB, 38) + circle(hx, hy, 26, SKINB, false, 2.4);
  g += line(hx - 50, hy, hx + 50, hy, INK, 12) + R(hx - 76, hy - 34, 24, 68, "#4a4f55", 2.4, 6) + R(hx + 52, hy - 34, 24, 68, "#4a4f55", 2.4, 6);
  return G(x, y, s, g);
}
function figureP(x, y, s, col, t, k) { return G(x, y + Math.sin(t * 3 + x) * 2, s, circle(0, -110, 26, SKINB, false, 2.4) + shape("M-34 -78 Q0 -92 34 -78 L40 0 L-40 0 Z", col, true, 2.4) + R(-30, 0, 24, 70, "#3d4a5c", 2.2, 6) + R(6, 0, 24, 70, "#3d4a5c", 2.2, 6)); }
function dropper(x, y, s) { return G(x, y, s, E(0, -120, 26, 34, "#c0262e", 2.6) + R(-12, -92, 24, 120, "#eef4f4", 2.4, 4) + '<rect x="-12" y="-40" width="24" height="68" fill="#c0262e" opacity=".75"/>' + shape("M-12 28 L12 28 L4 64 L-4 64 Z", "#eef4f4", false, 2.2)); }
function jug(x, y, s, col, t, k) { var D = "M-90 -180 L80 -180 L90 -150 L90 0 Q90 20 70 20 L-70 20 Q-90 20 -90 0 Z"; return G(x, y, s, clipStr(D, '<path d="M-120 ' + f(-140 + Math.sin(t * 2.4) * 4) + ' q30 -6 60 0 t60 0 t60 0 t60 0 V40 H-120 Z" fill="' + col + '" opacity=".9"/>') + shape(D, "none", false, 3) + '<path d="M90 -140 q50 10 40 70 q-6 40 -40 40" stroke="' + INK + '" stroke-width="10" fill="none"/>' + '<path d="M-90 -100 h22 M-90 -60 h14 M-90 -20 h22" stroke="' + INK + '" stroke-width="2.2"/>' + T("١ لتر", 0, -40, 34, INK, 900)); }
function dyeBottle(x, y, s, col, t) { return G(x, y, s, R(-30, -60, 60, 100, col, 2.6, 10) + '<rect x="-30" y="-60" width="60" height="100" fill="url(#hatch)"/>' + shape("M-14 -60 L-6 -96 L6 -96 L14 -60 Z", "#f4efe0", false, 2.2) + R(-24, -30, 48, 34, "#f8f2e4", 2, 4) + T("لون", 0, -6, 20, INK, 900), Math.sin(t * 2 + col.length) * 4); }
function calendar(x, y, s, txt, t) { return G(x, y, s, R(-70, -60, 140, 130, "#fff", 2.6, 10) + R(-70, -60, 140, 36, "#c0262e", 2.6, 10) + circle(-36, -62, 7, INK, false, 0) + circle(36, -62, 7, INK, false, 0) + T(txt, 0, 40, 54, INK, 900)); }
function steth(x, y, s, t) { return G(x, y, s, '<path d="M-40 -80 C-50 -10 -10 20 0 30 C10 20 50 -10 40 -80" stroke="' + INK + '" stroke-width="9" fill="none"/><path d="M0 30 C0 70 50 80 60 50" stroke="' + INK + '" stroke-width="9" fill="none"/>' + circle(70, 40, 22, "#b9bcc0", false, 3) + circle(70, 40, 10, "#7b7f85", false, 2) + circle(-40, -84, 7, INK, false, 0) + circle(40, -84, 7, INK, false, 0), Math.sin(t * 3) * 6); }
function doctor(x, y, s, t, hand) { return fikri(x, y, s, t, { col: "#f6f3ea", hand: hand || 0, hx: 90, hy: 10 }); }
function hsh(i) { var x = Math.sin(i * 91.7 + 7.3) * 43758.5; return x - Math.floor(x); }
// جزيء اليوروكروم: حلقات صفرا
function uroMol(x, y, s, t) { var g = "", hex = function (cx, cy) { var P = []; for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283 + 0.52; P.push([cx + Math.cos(a) * 22, cy + Math.sin(a) * 22]); } return shape(poly(P) + " Z", "#f2d24a", false, 2.4); }; g += hex(-38, 0) + hex(0, -22) + hex(38, 0) + hex(0, 22) + line(-58, 0, -78, -12, INK, 2.4) + line(58, 0, 78, 12, INK, 2.4); return G(x, y, s, g, t * 12); }
function rbc(x, y, s, broken, t) {
  if (broken <= 0) return G(x, y, s, E(0, 0, 50, 46, "#d23a3a", 2.6) + E(0, 0, 22, 18, "#a82828", 0));
  var g = "", n = 6; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + 0.3, r = 34 * broken; var c = broken > 0.5 ? "#e8b23a" : "#d23a3a"; g += G(Math.cos(a) * r, Math.sin(a) * r, 1, shape("M0 0 L" + f(Math.cos(a - 0.5) * 40) + " " + f(Math.sin(a - 0.5) * 40) + " A40 40 0 0 1 " + f(Math.cos(a + 0.5) * 40) + " " + f(Math.sin(a + 0.5) * 40) + " Z", c, false, 2)); }
  return G(x, y, s, g, t * 20 * broken);
}
// ══ زيزو في الحمام ══
function bathroom(t, o) {
  o = o || {}; var s = paper() + '<rect x="-600" y="-600" width="1840" height="1400" fill="#dfe7e4"/>';
  for (var i = 0; i < 18; i++) for (var j = 0; j < 12; j++) s += '<rect x="' + (-560 + i * 100) + '" y="' + (-560 + j * 110) + '" width="100" height="110" fill="none" stroke="#b9c7c3" stroke-width="2"/>';
  s += '<rect x="-600" y="800" width="1840" height="800" fill="#cdb48e"/>' + line(-600, 800, 1240, 800, INK, 2.6);
  // التواليت من الجنب
  s += R(40, 520, 70, 180, "#f4f6f6", 2.6, 10) + shape("M110 640 L250 640 C260 700 230 760 190 770 L170 800 L120 800 L120 760 C100 740 100 690 110 640 Z", "#f4f6f6", true, 2.6) + R(100, 626, 160, 18, "#e4e9ea", 2.4, 8) + R(56, 540, 36, 14, "#b9bcc0", 2, 4);
  // الباب
  s += door(560, 800, 1.6, o.door || 0, t);
  return s;
}

// ══════════════ المشاهد ══════════════
// 0: كوباية كبيرة لونها بيتغير بين كل الألوان، وعلامة استفهام
shot(0, camPush(320, 560, 1.0, 1.12), function (u, d, t) {
  var i = Math.floor(u / 0.42) % CUPS.length, j = (i + 1) % CUPS.length, k = ease((u / 0.42) % 1);
  var col = k < 0.5 ? CUPS[i].c : CUPS[j].c;
  var s = paper() + '<ellipse cx="320" cy="560" rx="260" ry="300" fill="url(#glowW)" opacity=".7"/>';
  s += cupG(320, 760, 2.1, col, t, { cloudy: CUPS[i].cloudy && k < 0.5 });
  for (var c = 0; c < CUPS.length; c++) { var a = c / CUPS.length * 6.283 + t * 0.5; s += circle(320 + Math.cos(a) * 250, 560 + Math.sin(a) * 300, 18, CUPS[c].c, false, 2.2); }
  s += qMark(470, 330, (u - 1.0) / 0.4, t, 0.9);
  return s + tag("لون البول = رسالة", 320, 880, (u - 0.3) / 0.4, ORANGE, 34);
});
// 1: زيزو خارج من الحمام وعينه في الموبايل… ومش بيبص
shot(1, camMove([300, 560, 1.0], [340, 560, 1.06]), function (u, d, t) {
  var w = ease(u / d), s = bathroom(t, { door: 0.7 }), ZSC = 3.1, zx = lerp(300, 400, w), zy = 800 - 94 * ZSC;
  var wk = 0.5 + 0.5 * Math.sin(t * 6), P = lerpPose(POSE.PHONE, POSE.WALK, 0); var W_ = lerpPose(POSE.WALK, POSE.STAND, wk);
  P.th1 = W_.th1; P.sh1 = W_.sh1; P.th2 = W_.th2; P.sh2 = W_.sh2; P.hd = 18;
  s += zPerson(zx, zy, ZSC, P, {});
  var wr = jw(zx, zy, ZSC, P, "W1"); s += G(wr[0] + 6, wr[1] - 10, 1, R(-13, -24, 26, 46, "#2a2622", 2, 5) + R(-9, -20, 18, 34, "#9fd0e8", 0, 3), 20);
  s += op(ease((u - 1.4) / 0.4), '<g opacity=".9">' + E(150, 470, 44, 26, "#fff", 3) + circle(150, 470, 12, INK, false, 0) + '</g>' + crossMark(150, 470, 1.4, (u - 1.7) / 0.4));
  return s + tag("كل يوم", 170, 250, (u - 0.2) / 0.4, BLUE, 32) + tag("مش بيبص!", 150, 370, (u - 1.9) / 0.4, ORANGE, 30);
});
// 2: طب ليه أصفر؟ الكوباية الصفرا وعلامة استفهام
shot(2, camCup(1, 1, 1.15, 1.3), function (u, d, t) {
  var s = shelf(t, { focus: 1 });
  return s + qMark(cx_(1) + 120, 340, (u - 0.3) / 0.4, t, 0.9) + tag("ليه أصفر؟", cx_(1) - 60, 330, (u - 0.8) / 0.4, ORANGE, 34);
});
// 3: الجسم من قدام: الدم داخل الكلى ١٨٠ لتر… وبيطلع لتر ونص بول في المثانة
shot(3, camMove([320, 640, 0.66], [320, 760, 1.0]), function (u, d, t) {
  var s = uri(t, { flow: true, fill: 0.2 + 0.6 * ease((u - 2.6) / 2.2) });
  var n = counter(u, 0.6, 2.4, 0, 180);
  s += line(KL[0] - 40, KL[1] - 30, 150, 560, INK, 2.4, ' opacity="' + f(ease((u - 0.3) / 0.5)) + '"') + tag("الكلى", 140, 560, (u - 0.3) / 0.4, OLIVE, 28);
  s += nb(ar(n) + " لتر دم", 320, 450, (u - 0.6) / 0.4, 26);
  s += line(BLAD[0] + 60, BLAD[1] - 10, 500, 880, INK, 2.4, ' opacity="' + f(ease((u - 2.6) / 0.5)) + '"') + tag("المثانة", 510, 880, (u - 2.6) / 0.4, OLIVE, 28);
  return s + nb("١٫٥ لتر بول", 320, 1150, (u - 3.2) / 0.4, 26);
});
// 4: الأصفر جاي من اليوروكروم (تكبير جوه المثانة)
shot(4, camMove([320, 900, 1.1], [320, 880, 1.25]), function (u, d, t) {
  var s = uri(t, { fill: 0.8 }), mol = "";
  for (var i = 0; i < 5; i++) mol += uroMol(-70 + (i % 3) * 70 + Math.sin(t + i) * 8, -50 + Math.floor(i / 3) * 90 + Math.cos(t * 1.3 + i) * 8, 0.55, t + i);
  s += line(BLAD[0], BLAD[1] - 10, 430, 760, INK, 2.4, ' stroke-dasharray="6 6"');
  s += inset(430, 700, 130, '<rect x="-140" y="-140" width="280" height="280" fill="#f6e48a"/>' + mol, (u - 0.3) / 0.4);
  return s + tag("اليوروكروم", 430, 890, (u - 1.0) / 0.4, ORANGE, 32);
});
// 5: من كرات الدم الحمرا القديمة: الكرة بتتكسر وتتحول أصفر… كل ١٢٠ يوم
shot(5, camMove([320, 700, 0.95], [320, 680, 1.02]), function (u, d, t) {
  var s = uri(t, { flow: true, fill: 0.8 }), br = ease((u - 1.2) / 1.6);
  var inner = '<rect x="-160" y="-160" width="320" height="320" fill="#f6d9d2"/>';
  for (var i = 0; i < 4; i++) inner += rbc(-90 + i * 60, 90 + Math.sin(t * 2 + i) * 6, 0.45, 0, t);
  inner += rbc(0, -20, 1.2, br, t) + op(ease((u - 2.6) / 0.5), uroMol(0, -20, 0.8, t));
  s += inset(320, 560, 150, inner, (u - 0.2) / 0.4);
  s += G(520, 780, pop((u - 3.0) / 0.4), clockC(0, 0, 60, (t * 0.3) % 1, t, ORANGE));
  return s + tag("كرة دم قديمة", 320, 380, (u - 0.5) / 0.4, ORANGE, 30) + tag("١٢٠ يوم", 520, 880, (u - 3.2) / 0.4, BLUE, 30);
});
// 6: الشفاف: إنت بتشرب كتير، والزيادة بتخفف الأملاح
shot(6, camCup(0, 0, 1.15, 1.25), function (u, d, t) {
  var s = shelf(t, { focus: 0 }), tilt = lerp(0, -70, ease((u - 0.4) / 0.8));
  s += bottle(cx_(0) + 140, 380, 1.0, tilt, t);
  if (u > 1.2) s += '<path d="M' + (cx_(0) + 60) + ' 360 q-20 60 -40 150" stroke="#8ec6e3" stroke-width="12" fill="none" stroke-linecap="round" opacity=".9"/>';
  var salt = G(cx_(0) - 150, 400, pop((u - 3.0) / 0.4), R(-30, -50, 60, 90, "#f4efe0", 2.6, 12) + R(-30, -66, 60, 22, "#b9bcc0", 2.4, 6) + T("ملح", 0, 6, 22, INK, 900) + arrow(50, -40, 50, 40, ORANGE, 6, 1));
  return s + salt + tag("بتشرب كتير", cx_(0), 300, (u - 0.8) / 0.4, BLUE, 30) + tag("الأملاح بتقل", cx_(0) - 100, 520, (u - 3.4) / 0.4, ORANGE, 26);
});
// 7: الأصفر الفاتح: لون الليمون، المثالي ✓
shot(7, camCup(0, 1, 1.25, 1.3), function (u, d, t) {
  var s = shelf(t, { focus: 1 });
  s += lemon(cx_(1) - 140, 380, pop((u - 0.6) / 0.4) * 0.9, t);
  return s + check(cx_(1) + 130, 380, (u - 1.8) / 0.4) + tag("المثالي", cx_(1), 290, (u - 2.0) / 0.4, OLIVE, 34);
});
// 8: الغامق / العسلي: اشرب مية دلوقتي
shot(8, camCup(1, 2, 1.3, 1.3), function (u, d, t) {
  var s = shelf(t, { focus: 2 });
  s += honeyJar(cx_(2) - 140, 420, pop((u - 0.9) / 0.4) * 0.9);
  s += waterGlass(cx_(2) + 140, 400, pop((u - 2.4) / 0.4), t);
  return s + tag("اشرب مية!", cx_(2) + 60, 290, (u - 2.6) / 0.4, BLUE, 34);
});
// 9: الفسفوري: فيتامين B2
shot(9, camCup(2, 3, 1.3, 1.35), function (u, d, t) {
  var s = shelf(t, { focus: 3, glowK: 0.4 + 0.6 * ease((u - 0.4) / 0.6) });
  s += capsule(cx_(3), 330, pop((u - 1.4) / 0.4) * 0.9, "B2", t);
  return s + tag("مكملات", cx_(3) - 120, 440, (u - 2.2) / 0.4, ORANGE, 26);
});
// 10: البرتقالي: جفاف شديد، أو دوا، أو الكبد
shot(10, camCup(3, 4, 1.3, 1.3), function (u, d, t) {
  var s = shelf(t, { focus: 4 });
  s += G(cx_(4) - 160, 340, pop((u - 1.0) / 0.4), circle(0, 0, 46, "#f6c94a", false, 2.6) + crossMark(0, 0, 0.9, 1)) + T("جفاف", cx_(4) - 160, 420, 24, INK, 900).replace("<text", "<text opacity=\"" + f(clamp((u - 1.0) / 0.3)) + "\"");
  s += G(cx_(4), 300, pop((u - 2.2) / 0.4), pillI(0, 0, 1, "#7fb0d0"));
  s += liverI(cx_(4) + 160, 340, pop((u - 3.2) / 0.4) * 0.6, 0, t);
  return s;
});
// 11: البني (لون الشاي): البيليروبين من الكبد
shot(11, camCup(4, 5, 1.3, 1.3), function (u, d, t) {
  var s = shelf(t, { focus: 5 });
  s += teaCup(cx_(5) - 150, 420, pop((u - 0.5) / 0.4) * 0.8, t);
  s += liverI(cx_(5) + 150, 380, pop((u - 1.8) / 0.4) * 0.75, 0.8, t);
  return s + tag("البيليروبين", cx_(5) + 100, 280, (u - 2.4) / 0.4, ORANGE, 28);
});
// 12: تمرين عنيف: العضلة بتتكسر وبروتينها بينزل في البول… طوارئ
shot(12, camCup(5, 5, 1.3, 1.22, 560, 560), function (u, d, t) {
  var s = shelf(t, { focus: 5 });
  var inner = '<rect x="-160" y="-160" width="320" height="320" fill="#f6efe2"/>' + dumbbellArm(-40, 40, 0.9, t);
  var bk = ease((u - 1.6) / 1.0); for (var i = 0; i < 8; i++) { var p = (t * 0.5 + i / 8) % 1; inner += op(bk, circle(20 + p * 120, -20 + Math.sin(i + p * 6) * 40 + p * 100, 6, "#9e3b35", false, 1.4)); }
  s += inset(cx_(5) - 95, 400, 125, inner, (u - 0.2) / 0.4);
  s += siren(cx_(5) + 140, 380, pop((u - 3.4) / 0.4), t);
  return s + tag("طوارئ!", cx_(5) + 130, 290, (u - 3.6) / 0.4, ORANGE, 34);
});
// 13: الأحمر: متتخضش… ممكن البنجر
shot(13, camCup(5, 6, 1.3, 1.3), function (u, d, t) {
  var s = shelf(t, { focus: 6 });
  s += beet(cx_(6) + 150, 400, pop((u - 2.0) / 0.4) * 0.95, t);
  return s + tag("متتخضش", cx_(6) - 110, 330, (u - 1.0) / 0.4, BLUE, 30) + tag("بنجر", cx_(6) + 150, 280, (u - 2.4) / 0.4, ORANGE, 28);
});
// 14: واحد من كل عشرة بيحمرّ بعد البنجر
shot(14, camPush(320, 560, 1.0, 1.06), function (u, d, t) {
  var s = paper();
  for (var i = 0; i < 10; i++) { var x = 80 + (i % 5) * 120, y = 520 + Math.floor(i / 5) * 260, hi = i === 7 && u > 1.6; s += figureP(x, y, 0.9, hi ? "#d0434a" : "#b9b2a4", t, 1); if (hi) s += cupG(x, y - 150, 0.35, "#d0434a", t) ; }
  s += beet(320, 300, pop((u - 0.2) / 0.4) * 0.7, t);
  s += ring(80 + 2 * 120, 520 + 260 - 60, 90, t, ease((u - 1.8) / 0.6));
  return s + nb("١ من ١٠", 320, 930, (u - 2.2) / 0.4, 28);
});
// 15: لو مكلتش بنجر… يبقى ممكن دم
shot(15, camCup(6, 6, 1.3, 1.36), function (u, d, t) {
  var s = shelf(t, { focus: 6 });
  s += beet(cx_(6) + 150, 400, 0.85, t) + crossMark(cx_(6) + 150, 400, 1.6, (u - 0.4) / 0.4);
  s += bloodDrop(cx_(6) - 150, 400, pop((u - 1.6) / 0.4) * 1.1);
  return s + tag("دم؟", cx_(6) - 150, 290, (u - 1.9) / 0.4, ORANGE, 34);
});
// 16: نقطة دم واحدة (١ ملّي) في لتر… بتقلب اللون أحمر
shot(16, camPush(320, 560, 1.0, 1.08), function (u, d, t) {
  var s = paper(), dr = clamp((u - 0.9) / 0.6), mix = ease((u - 1.6) / 1.4);
  var col = mix <= 0 ? "#f3e27a" : "rgb(" + Math.round(lerp(243, 208, mix)) + "," + Math.round(lerp(226, 67, mix)) + "," + Math.round(lerp(122, 74, mix)) + ")";
  s += jug(320, 820, 1.6, col, t);
  s += dropper(320, 270, 1.1);
  if (dr > 0 && dr < 1) s += bloodDrop(320, lerp(350, 560, dr), 0.35);
  if (dr >= 1) for (var i = 0; i < 3; i++) { var p = (u - 1.5) * 1.5 - i * 0.2; if (p > 0 && p < 1) s += '<circle cx="320" cy="560" r="' + f(p * 120) + '" fill="none" stroke="#c0262e" stroke-width="3" opacity="' + f(1 - p) + '"/>'; }
  return s + tag("١ ملّي", 470, 260, (u - 0.5) / 0.4, ORANGE, 30) + tag("بيقلب أحمر", 320, 940, (u - 2.6) / 0.4, ORANGE, 30);
});
// 17: الدم ممكن يكون من حصوة، أو التهاب، أو حاجة محتاجة دكتور
shot(17, camMove([320, 760, 0.9], [300, 800, 1.05]), function (u, d, t) {
  var s = uri(t, { col: "#d0434a", fill: 0.7, stone: (u - 0.6) / 0.4, germs: ease((u - 1.8) / 0.5), worried: true, glowK: 0.4 });
  s += line(along(URL_, 0.42)[0], along(URL_, 0.42)[1], 160, 760, INK, 2.4, ' opacity="' + f(ease((u - 0.8) / 0.5)) + '"') + tag("حصوة", 150, 760, (u - 0.8) / 0.4, OLIVE, 28);
  s += line(BLAD[0] - 40, BLAD[1], 170, 900, INK, 2.4, ' opacity="' + f(ease((u - 2.0) / 0.5)) + '"') + tag("التهاب", 160, 900, (u - 2.0) / 0.4, OLIVE, 28);
  s += G(490, 1010, pop((u - 3.0) / 0.4), circle(0, 0, 70, "#f8f2e4", false, 3) + steth(0, 0, 0.6, t));
  return s + tag("دكتور فوراً", 470, 880, (u - 3.3) / 0.4, ORANGE, 28);
});
// 18: الأخضر والأزرق: ألوان صناعية أو أدوية، ونادراً بكتيريا
shot(18, camCup(6, 7.5, 1.2, 1.05), function (u, d, t) {
  var s = shelf(t, { focus: 7, focus2: 8 }), xm = (cx_(7) + cx_(8)) / 2;
  s += dyeBottle(xm - 110, 360, pop((u - 1.4) / 0.4), "#5fae6a", t) + dyeBottle(xm, 330, pop((u - 1.6) / 0.4), "#4f86c9", t);
  s += pillI(xm + 120, 360, pop((u - 2.4) / 0.4) * 0.9, "#cfe0f6");
  s += op(ease((u - 3.4) / 0.4), germ(xm + 230, 300, 0.9, t, "#5fae6a"));
  return s + tag("أكل ملوّن", xm - 60, 250, (u - 1.6) / 0.4, OLIVE, 28) + tag("نادراً", xm + 230, 230, (u - 3.6) / 0.4, BLUE, 26);
});
// 19: العكر: التهاب في المسالك (بكتيريا بتلف جوه الكوباية)
shot(19, camCup(7.5, 9, 1.05, 1.3), function (u, d, t) {
  var s = shelf(t, { focus: 9 }), k = ease((u - 1.0) / 0.5);
  for (var i = 0; i < 4; i++) s += op(k, germ(cx_(9) - 34 + (i % 2) * 60 + Math.sin(t * 2 + i) * 8, CY0 - 70 - Math.floor(i / 2) * 70 + Math.cos(t * 1.6 + i) * 8, 0.6, t + i));
  return s + tag("التهاب", cx_(9), 300, (u - 1.4) / 0.4, ORANGE, 34);
});
// 20: الرغوة اللي بتفضل: بروتين نازل من الكلى
shot(20, camCup(9, 10, 1.3, 1.3), function (u, d, t) {
  var s = shelf(t, { focus: 10, foamK: ease((u - 0.2) / 1.4) });
  var inner = '<rect x="-140" y="-140" width="280" height="280" fill="#f6e2d4"/>' + shape(kidneyD(0, 0, 1), KID, true, 2.6);
  for (var i = 0; i < 6; i++) { var p = (t * 0.5 + i / 6) % 1; inner += circle(-20 + p * 120, 10 + Math.sin(p * 6 + i) * 20 + p * 60, 7, "#f6f0a0", false, 1.6); }
  s += inset(cx_(10) - 160, 420, 120, inner, (u - 1.4) / 0.4);
  return s + tag("كل مرة", cx_(10) + 110, 300, (u - 0.6) / 0.4, BLUE, 28) + tag("بروتين", cx_(10) - 160, 580, (u - 2.0) / 0.4, ORANGE, 28);
});
// 21: القاعدة: يوم واحد بعد أكل أو دوا ✓… استمر أو وجع ← دكتور
shot(21, camPush(320, 560, 1.0, 1.06), function (u, d, t) {
  var s = paper() + line(320, 260, 320, 900, INK, 3, ' stroke-dasharray="10 10"');
  s += calendar(160, 400, pop((u - 0.2) / 0.4), "١", t) + T("يوم واحد", 160, 520, 32, INK, 900) + check(160, 640, (u - 1.6) / 0.4) + T("عادي", 160, 740, 30, OLIVE, 900).replace("<text", "<text opacity=\"" + f(clamp((u - 1.8) / 0.3)) + "\"");
  var day = 1 + Math.floor(clamp((u - 2.6) / 1.2) * 4); s += op(ease((u - 2.4) / 0.4), calendar(480, 400, 1, ar(day), t) + T("استمر؟ وجع؟", 480, 520, 30, ORANGE, 900));
  s += op(ease((u - 3.8) / 0.5), doctor(480, 700, 0.8, t, 1));
  return s + tag("روح لدكتور", 480, 960, (u - 4.2) / 0.4, ORANGE, 30);
});
// 22: العصور الوسطى: دكتور رافع قارورة البول قصاد الشباك
function matula(x, y, s, col) { var D = "M-14 -90 L14 -90 L14 -50 C60 -36 64 40 30 60 C14 70 -14 70 -30 60 C-64 40 -60 -36 -14 -50 Z"; return G(x, y, s, clipStr(D, '<rect x="-80" y="-30" width="160" height="120" fill="' + col + '" opacity=".9"/>') + shape(D, "none", false, 2.6) + '<path d="M-30 -20 q-10 30 0 60" stroke="#fff" stroke-width="5" fill="none" opacity=".6" stroke-linecap="round"/>'); }
function medDoc(x, y, s, t, ra) {
  var b = Math.sin(t * 2) * 2, g = "";
  g += shape("M-70 0 L-50 -260 Q0 -290 50 -260 L74 0 Z", "#6b2f3a", true, 2.6) + '<path d="M0 -270 V0" stroke="#4a1f28" stroke-width="2"/>';
  g += E(0, -320, 40, 46, SKINB, 2.4) + shape("M-40 -330 C-44 -400 44 -400 40 -330 Q0 -350 -40 -330 Z", "#2a2622", false, 2.2) + shape("M-30 -340 L-20 -410 L20 -410 L30 -340 Z", "#2a2622", false, 2.2);
  g += '<path d="M-26 -300 C-30 -250 30 -250 26 -300" fill="#d9d2c3" stroke="' + INK + '" stroke-width="2"/>' + circle(18, -328, 4, INK, false, 0);
  var hx = 120, hy = -380 - ra * 20;
  g += '<path d="M40 -240 Q90 -260 ' + hx + ' ' + f(hy + 40) + '" stroke="' + INK + '" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M40 -240 Q90 -260 ' + hx + ' ' + f(hy + 40) + '" stroke="#6b2f3a" stroke-width="24" fill="none" stroke-linecap="round"/>';
  g += matula(hx, hy - 10, 0.9, "#e3b23a");
  return G(x, y + b, s, g);
}
shot(22, camMove([320, 600, 0.95], [360, 520, 1.15]), function (u, d, t) {
  var s = dark("#2a2420") + '<rect x="-600" y="-600" width="1840" height="2000" fill="' + SEPIA + '" opacity=".25"/>';
  s += '<path d="M380 180 L560 180 L560 380 A90 90 0 0 0 380 380 Z" fill="none"/>' + shape("M370 540 L370 300 A100 100 0 0 1 570 300 L570 540 Z", "#f6e6a8", false, 3) + '<path d="M470 200 V540 M370 400 H570" stroke="' + INK + '" stroke-width="5"/>';
  s += '<ellipse cx="470" cy="380" rx="220" ry="240" fill="url(#glowW)" opacity="' + f(0.6 + 0.1 * Math.sin(t * 2)) + '"/>';
  s += R(-600, 900, 1840, 400, "#4a3b2e", 2.6, 0);
  s += medDoc(260, 900, 1.25, t, ease((u - 0.4) / 1.0));
  return s + tag("العصور الوسطى", 320, 200, (u - 0.3) / 0.4, ORANGE, 32);
});
// 23: عجلة فيها ٢٠ لون، وكل لون قصاده مرض
shot(23, camPush(320, 580, 0.95, 1.08), function (u, d, t) {
  var s = dark("#2a2420") + '<rect x="-600" y="-600" width="1840" height="2000" fill="' + SEPIA + '" opacity=".25"/>';
  var WC = ["#f4f2e6", "#f2ecc4", "#f0e29a", "#efd774", "#ecc952", "#e6b23a", "#df9a2e", "#d47e2a", "#c46a2a", "#a8562a", "#8a4428", "#6e3626", "#c8484a", "#a83a4a", "#7a2c3e", "#3e2a2a", "#6fa04a", "#4f86a9", "#d9d2c3", "#efe4c0"];
  var g = circle(0, 0, 250, SEPIA, false, 4) + circle(0, 0, 250, "url(#hatch)", false, 0) + circle(0, 0, 90, "#f2e6c8", false, 3);
  var k = clamp((u - 0.3) / 1.8);
  for (var i = 0; i < 20; i++) { var a = i / 20 * 6.283; if (i / 20 > k) continue; g += line(Math.cos(a) * 90, Math.sin(a) * 90, Math.cos(a) * 170, Math.sin(a) * 170, "#8a6a3e", 2); g += G(Math.cos(a) * 200, Math.sin(a) * 200, 1, matula(0, 0, 0.42, WC[i]), a * 57.3 + 90); }
  s += G(320, 600, 1, g, t * 8) + T(ar(counter(u, 0.3, 2.1, 0, 20)), 320, 620, 60, ORANGE, 900);
  return s + tag("كل لون = مرض", 320, 940, (u - 2.2) / 0.4, ORANGE, 32);
});
// 24: «ولو وصلت لحد هنا متنساش تدوس لايك وتابعنا»
shot(24, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.0, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var lk = pop((u - 1.1) / 0.4); if (lk > 0) { s += G(170, 945, lk, circle(0, 0, 58, FBB, false, 3) + shape("M-26 -4 L-10 -4 L-10 30 L-26 30 Z M-6 -4 L4 -30 C8 -40 22 -36 18 -22 L14 -8 L30 -8 C40 -8 42 2 38 10 L30 28 C28 32 24 32 20 32 L-6 30 Z", "#fff", false, 2.4)); for (var i = 0; i < 4; i++) { var q = (t * 0.8 + i / 4) % 1; s += op(lk * (1 - q), heart(170 + Math.sin(i * 2 + t) * 30, 880 - q * 160, 0.7, "#e0424b")); } }
  var hp = ease((u - (tap - 0.6)) / 0.6) - ease((u - (tap + 0.4)) / 0.5), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  return s;
});
