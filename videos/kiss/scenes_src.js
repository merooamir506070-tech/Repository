// ممنوع تبوس البيبي: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسومات مشتركة: أوضة البيبي nursery() + الراجل (person «nw»)، جسم البيبي من قدام بالأشعة babyX()،
// قطاع الشفايف lipSec() (العصب والفيروس النايم)، وبق البيبي من قدام mouthB().
var FY = 930;
var VIR = "#c4532c", VIRD = "#9a3a1c", FLU = "#46698a", RSVC = "#8a5fa8", PERT = "#6b7d3c", MUT = "#7d4f9a";
var NURW = "#efe3c8", RUG2 = "#d9c3a0", BASK = "#e9dcc0", BASKD = "#c9b48e", LUNG = "#eaa79c", LIVER = "#a5523f", BRAINC = "#efc0b6";
function hand(x, y, s, rot) { return G(x, y, s, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), rot); }
function walkPose(t, sp) { var a = Math.sin(t * (sp || 7)); return lerpPose(lerpPose(POSE.STAND, POSE.WALK, (a + 1) / 2), lerpPose(POSE.WALK, POSE.STAND, (a + 1) / 2), 0.5 + 0.5 * a); }
function wallClock(x, y, r, t, sp) { var s = circle(x, y, r, "#f8f2e4", false, 3); for (var i = 0; i < 12; i++) { var b = i / 12 * 6.283; s += line(x + Math.cos(b) * r * 0.8, y + Math.sin(b) * r * 0.8, x + Math.cos(b) * r * 0.92, y + Math.sin(b) * r * 0.92, INK, 3); } var a1 = t * sp - 1.57, a2 = t * sp / 12 - 1.57; return s + line(x, y, x + Math.cos(a2) * r * 0.5, y + Math.sin(a2) * r * 0.5, INK, 6) + line(x, y, x + Math.cos(a1) * r * 0.78, y + Math.sin(a1) * r * 0.78, ORANGE, 4) + circle(x, y, 7, INK, false, 0); }

// ══ جراثيم ══ kind: "v" فيروس بأشواك، "b" بكتيريا عصاية، "c" سلسلة كور
function germ(x, y, r, t, col, kind, k) {
  k = k == null ? 1 : pop(k); if (k <= 0) return ""; var g = "", a = t * 40;
  if (kind === "b") { g = '<rect x="' + f(-r * 1.6) + '" y="' + f(-r * 0.7) + '" width="' + f(r * 3.2) + '" height="' + f(r * 1.4) + '" rx="' + f(r * 0.7) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="2"/>'; for (var i = 0; i < 3; i++) g += '<path d="M' + f(-r * 1.6) + ' ' + f(-r * 0.3 + i * r * 0.3) + ' q' + f(-r * 0.5) + ' ' + f(r * 0.2 * Math.sin(t * 6 + i)) + ' ' + f(-r) + ' 0" stroke="' + INK + '" stroke-width="1.4" fill="none"/>'; return G(x, y, k, g, Math.sin(t * 2 + x) * 15); }
  if (kind === "c") { for (var j = 0; j < 4; j++) g += circle((j - 1.5) * r * 1.5, Math.sin(j * 1.3 + t * 3) * r * 0.25, r * 0.8, col, false, 1.6); return G(x, y, k, g, Math.sin(t + y) * 20); }
  for (var q = 0; q < 10; q++) { var b = q * 36 * Math.PI / 180; g += line(Math.cos(b) * r, Math.sin(b) * r, Math.cos(b) * r * 1.4, Math.sin(b) * r * 1.4, INK, 2) + circle(Math.cos(b) * r * 1.45, Math.sin(b) * r * 1.45, r * 0.16, col, false, 1.2); }
  g += circle(0, 0, r, col, false, 2.2) + circle(0, 0, r * 0.55, "none", false, 1.2) + '<path d="M' + f(-r * 0.5) + ' ' + f(-r * 0.2) + ' q' + f(r * 0.5) + ' ' + f(-r * 0.4) + ' ' + f(r) + ' 0" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>';
  return G(x, y, k, g, a);
}
// جسم مضاد (Y)
function Yab(x, y, s, rot, col) { return G(x, y, s, '<path d="M0 14 L0 0 M0 0 L-10 -12 M0 0 L10 -12" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/><path d="M0 14 L0 0 M0 0 L-10 -12 M0 0 L10 -12" stroke="' + (col || "#f2c14e") + '" stroke-width="4" stroke-linecap="round"/>', rot); }
// خلية مناعة صغيرة (عسكري): o.helm خوذة
function wcell(x, y, r, t, i) { var w = Math.sin(t * 4 + i) * 0.08; return G(x, y, 1, '<path d="M' + f(-r) + ' 0 C' + f(-r) + ' ' + f(-r * (1.1 + w)) + ' ' + f(r) + ' ' + f(-r * (1.1 - w)) + ' ' + f(r) + ' 0 C' + f(r) + ' ' + f(r * 1.1) + ' ' + f(-r) + ' ' + f(r * 1.1) + ' ' + f(-r) + ' 0 Z" fill="#fbfaf2" stroke="' + INK + '" stroke-width="1.8"/>' + circle(-r * 0.25, 0, r * 0.32, "#9a7fc0", false, 1) + circle(r * 0.25, r * 0.1, r * 0.26, "#9a7fc0", false, 1) + '<path d="M' + f(-r * 0.8) + ' ' + f(-r * 0.6) + ' Q0 ' + f(-r * 1.5) + ' ' + f(r * 0.8) + ' ' + f(-r * 0.6) + ' Z" fill="' + OLIVE + '" stroke="' + INK + '" stroke-width="1.4"/>'); }

// ══ أوضة البيبي: شباك، صورة على الحيطة، سجادة ══
function nursery(t) {
  var s = paper() + R(-600, -600, 1840, 600 + FY, NURW, 0) + '<rect x="-600" y="-600" width="1840" height="' + (600 + FY) + '" fill="url(#hatch)" opacity=".18"/>';
  s += R(-600, FY, 1840, 700, "#cdb48c", 0) + '<rect x="-600" y="' + FY + '" width="1840" height="700" fill="url(#hatch)" opacity=".5"/>' + line(-600, FY, 1240, FY, INK, 3);
  s += E(400, FY + 30, 230, 26, RUG2, 2.4);
  s += R(420, 190, 170, 200, "#cfe3ee", 3, 6) + line(505, 190, 505, 390, INK, 4) + line(420, 290, 590, 290, INK, 4) + circle(560, 230, 18, "#f6e7a8", false, 1.6);
  s += shape("M410 180 C420 260 404 340 414 410 L384 410 C376 330 392 250 386 180 Z", "#e7a6a8", true, 2.2) + shape("M600 180 C590 260 606 340 596 410 L626 410 C634 330 618 250 624 180 Z", "#e7a6a8", true, 2.2);
  s += R(90, 230, 120, 100, "#f8f2e4", 2.6, 4) + star(150, 280, 26, "#f2c14e", Math.sin(t) * 10);
  // موبايل بيلف فوق السرير
  s += line(470, 90, 470, 150, INK, 2) + line(420, 150, 520, 150, INK, 3);
  for (var i = 0; i < 3; i++) { var sw = Math.sin(t * 1.5 + i) * 6; s += line(420 + i * 50, 150, 420 + i * 50 + sw, 190, INK, 1.4) + (i === 1 ? heart(470 + sw, 202, 0.5, "#e0424b") : star(420 + i * 50 + sw, 200, 13, i ? "#9cc9bd" : "#f2c14e")); }
  return s;
}
// سرير هزاز صغير (باسينت): (x, y) = نص سطح المرتبة
function bassinet(x, y, t, front) {
  var r = Math.sin(t * 1.2) * 1.2, g = "";
  if (!front) {
    g += line(x - 130, y + 60, x - 120, FY, WOOD, 8) + line(x + 130, y + 60, x + 120, FY, WOOD, 8) + line(x - 124, FY - 40, x + 124, FY - 40, WOOD, 6);
    g += shape("M" + f(x - 190) + " " + f(y - 60 + r) + " Q" + f(x) + " " + f(y - 90 + r) + " " + f(x + 190) + " " + f(y - 60 + r) + " L" + f(x + 160) + " " + f(y + 60) + " Q" + f(x) + " " + f(y + 80) + " " + f(x - 160) + " " + f(y + 60) + " Z", BASKD, true, 2.6);
    g += R(x - 170, y - 6, 340, 18, "#f6f1e4", 2, 8);
    return g;
  }
  g += shape("M" + f(x - 190) + " " + f(y - 20 + r) + " Q" + f(x) + " " + f(y - 40 + r) + " " + f(x + 190) + " " + f(y - 20 + r) + " L" + f(x + 160) + " " + f(y + 60) + " Q" + f(x) + " " + f(y + 80) + " " + f(x - 160) + " " + f(y + 60) + " Z", BASK, false, 2.6);
  for (var i = 0; i < 9; i++) g += line(x - 150 + i * 37, y - 10, x - 140 + i * 35, y + 62, BASKD, 3);
  g += '<path d="M' + f(x - 190) + ' ' + f(y - 20 + r) + ' Q' + f(x) + ' ' + f(y - 40 + r) + ' ' + f(x + 190) + ' ' + f(y - 20 + r) + '" stroke="' + INK + '" stroke-width="6" fill="none"/>';
  return g;
}
POSE.LEAN = { tr: -55, th1: 96, sh1: 90, th2: 84, sh2: 92, ua1: 40, fa1: 0, ua2: 60, fa2: 20, hd: 45 };
POSE.SCRATCH = { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: -40, fa1: -150, ua2: 84, fa2: 92, hd: -6 };
POSE.SNEEZE = { tr: -100, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 50, fa1: -60, ua2: 84, fa2: 92, hd: 18 };
var MS3 = 2.7, MX0 = 172, MHY = FY - 90 * MS3;   // الراجل: مكانه ومقاسه
// الأوضة كاملة: الراجل (k ميلة البوسة 0..1)، والبيبي في السرير
var BBX = 480, BBY = 670, BBS = 1.05;
function room(t, k, o) {
  o = o || {}; var P = o.pose || lerpPose(POSE.STAND, POSE.LEAN, ease(k)), mx = o.mx == null ? MX0 : o.mx;
  var s = nursery(t) + bassinet(BBX, BBY, t, false);
  s += baby(BBX + 20, BBY - 10, BBS, BACK, t, { smile: o.bsmile, sleep: o.bsleep, cry: o.bcry });
  s += bassinet(BBX, BBY, t, true);
  if (o.noman) return s;
  s += person(mx, MHY, MS3, P, { who: "zizo", eyes: o.eyes == null ? 1 : o.eyes, mouth: o.mouth || 0 });
  return s;
}
// نقطة بوق الراجل في العالم
function mouthW(P, mx) { var c = jw(mx, MHY, MS3, P, "C"), a = (P.tr + 90 + P.hd) * Math.PI / 180; return [c[0] + (Math.cos(a) * 12 - Math.sin(a) * 7) * MS3, c[1] + (Math.sin(a) * 12 + Math.cos(a) * 7) * MS3]; }
// نقطة وش البيبي (في السرير)
var BFACE = [BBX - 160 * BBS + 12, BBY + 6 - 42 * BBS - 30];

// ══ البيبي من قدام بالأشعة. (x, y) = نص الحوض. ══
// o: xr (0..1)، soldiers (0..1 خلايا مناعة بتتمشى)، shield (0..1 دروع Y حوالين الجسم)، vir [[x,y,col]] فيروسات (محلي)،
//    hot {brain, liver, blood, lung} توهج أحمر، lungF (0..1 الرئة بتتملي)، hm (0..1 الإيد اليمين رايحة للبق)، cry، sleep، germsHand
function babyX(x, y, s, t, o) {
  o = o || {}; var xr = clamp(o.xr || 0), g = "", br = Math.sin(t * 2.4) * 2, hot = o.hot || {};
  var body = "";
  // رجلين (وضع الضفدعة)
  [-1, 1].forEach(function (d) { body += tube([[d * 30, 4], [d * 82, 56], [d * 62, 118]], 40, ONES) + E(d * 70, 128, 22, 14, SKINB, 2); });
  body += shape("M-52 -6 C-56 30 -30 46 0 46 C30 46 56 30 52 -6 Z", DIAP, false, 2.4);
  // دراعين: الشمال ثابت، اليمين ممكن يروح للبق
  var hm = ease(o.hm || 0), hR = [lerp(86, 22, hm), lerp(-40, -186, hm)], eR = [lerp(98, 92, hm), lerp(-92, -110, hm)];
  body += tube([[-56, -128], [-96, -90], [-84, -40]], 24, ONESD) + circle(-84, -36, 14, SKINB, false, 2);
  // الجسم
  body += shape("M-60 -150 C-74 -100 -68 -30 -50 0 L50 0 C68 -30 74 -100 60 -150 C40 -168 -40 -168 -60 -150 Z", ONES, true, 2.6);
  body += circle(0, -96, 5, "#fff", false, 1.4) + circle(0, -66, 5, "#fff", false, 1.4);
  var armR = tube([[56, -128], eR, hR], 24, ONESD) + circle(hR[0], hR[1], 14, SKINB, false, 2) + (o.germsHand ? germ(hR[0] + 4, hR[1] - 4, 6, t, o.germsHand, "v") + germ(hR[0] - 8, hR[1] + 6, 5, t + 1, o.germsHand, "v") : "");
  // الرقبة والراس
  body += R(-16, -176, 32, 24, SKINB, 2);
  var head = "";
  head += circle(-60, -214, 13, SKINB, false, 2) + circle(60, -214, 13, SKINB, false, 2);
  head += circle(0, -218, 62, SKINB, false, 2.6);
  head += '<path d="M-36 -266 C-20 -290 18 -290 36 -266 C20 -274 -14 -274 -36 -266 Z" fill="' + HAIRB + '" stroke="' + INK + '" stroke-width="1.6"/><path d="M2 -278 q10 -16 -4 -24 q18 0 14 18" stroke="' + HAIRB + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  head += circle(-34, -196, 10, BLUSH, false, 0).replace("<circle", '<circle opacity=".7"') + circle(34, -196, 10, BLUSH, false, 0).replace("<circle", '<circle opacity=".7"');
  if (o.sleep) head += '<path d="M-30 -224 q9 7 18 0 M12 -224 q9 7 18 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  else { var bl = Math.abs(Math.sin(t * 0.9)) > 0.97 ? 0.2 : 1; head += E(-21, -224, 5, 7 * bl, INK, 0) + E(21, -224, 5, 7 * bl, INK, 0) + circle(-19, -227, 1.8, "#fff", false, 0) + circle(23, -227, 1.8, "#fff", false, 0); }
  head += '<path d="M-4 -206 q4 5 8 0" stroke="' + INK + '" stroke-width="2" fill="none"/>';
  if (o.cry) head += E(0, -184, 11, 8 + 3 * Math.abs(Math.sin(t * 8)), "#7a3a30", 1.8) + '<path d="M-30 -236 l14 4 M30 -236 l-14 4" stroke="' + INK + '" stroke-width="2.4"/>';
  else if (o.open) head += E(0, -184, 9, 8, "#7a3a30", 1.8);
  else head += '<path d="M-10 -186 q10 8 20 0" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/>';
  body += head;
  if (xr > 0) g += '<g opacity="' + f(1 - 0.6 * xr) + '">' + body + armR + '</g>'; else g += body;
  if (xr > 0) {
    var X = "";
    // أوعية دموية
    var vcol = hot.blood ? "#d8352a" : "#c4524a", vw = hot.blood ? 5 + Math.sin(t * 8) : 3.5;
    var V = [[[8, -100], [6, -150], [4, -190], [0, -222]], [[8, -100], [-20, -70], [-30, -52]], [[8, -100], [44, -120], [70, -100], [84, -60]], [[8, -100], [-40, -120], [-70, -100], [-84, -60]], [[8, -100], [10, -40], [-30, 10], [-70, 60]], [[8, -100], [10, -40], [30, 10], [70, 60]]];
    V.forEach(function (P) { X += '<path d="' + smooth(P) + '" stroke="' + vcol + '" stroke-width="' + f(vw) + '" fill="none" stroke-linecap="round" opacity=".85"/>'; });
    // مخ
    X += E(0, -236, 50, 36, hot.brain ? "#f08a7a" : BRAINC, 2.2) + '<path d="M-30 -250 q10 -10 20 0 q10 -10 20 0 q10 -10 20 0 M-36 -232 q12 8 24 0 q12 8 24 0 q12 8 24 0" stroke="#b0766c" stroke-width="1.6" fill="none"/>' + line(0, -270, 0, -202, "#b0766c", 1.4);
    // رئتين
    var lf = clamp(o.lungF || 0);
    [-1, 1].forEach(function (d) { X += shape("M" + (d * 8) + " -140 C" + (d * 46) + " -150 " + (d * 52) + " -96 " + (d * 46) + " -76 C" + (d * 30) + " -70 " + (d * 12) + " -80 " + (d * 10) + " -100 Z", hot.lung ? "#e98272" : LUNG, false, 2); if (lf > 0) for (var i = 0; i < 5; i++) X += op(lf, circle(d * (22 + hash(i) * 18), -128 + i * 11, 6 + lf * 5, "#8f8a80", false, 0)); });
    // قلب بينبض
    X += heart(10, -104, 0.6 + 0.05 * Math.abs(Math.sin(t * 6)), "#c8323a");
    // كبد ومعدة ومصارين
    X += shape("M-50 -70 C-30 -82 10 -78 18 -64 C10 -50 -20 -42 -48 -40 Z", hot.liver ? "#d0482f" : LIVER, false, 2);
    X += E(28, -58, 16, 12, "#e8c69a", 1.8);
    X += '<path d="M-26 -24 q12 -10 24 0 q12 10 24 0 M-26 -10 q12 -10 24 0 q12 10 24 0" stroke="#c98d6a" stroke-width="7" fill="none" stroke-linecap="round"/>';
    ["brain", "liver", "lung"].forEach(function (key) { if (hot[key]) { var c = key === "brain" ? [0, -236] : key === "liver" ? [-16, -60] : [0, -110]; X += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + f(56 + 6 * Math.sin(t * 6)) + '" fill="url(#glowO)" opacity="' + f(0.7 * clamp(hot[key])) + '"/>'; } });
    g += op(xr, X);
  }
  // خلايا المناعة بتتمشى (متلخبطة)
  if (o.soldiers > 0) for (var i = 0; i < 7; i++) { var px = Math.sin(t * (0.9 + hash(i)) + i * 2) * 40, py = -120 + i * 16 + Math.cos(t * (1.3 + hash(i + 3)) + i) * 10; g += op(o.soldiers, wcell(px, py, 10, t, i)); }
  // دروع Y حوالين الجسم
  if (o.shield > 0) { var n = Math.round(14 * clamp(o.shield)); for (var j = 0; j < n; j++) { var a = j / 14 * 6.283 + t * 0.2, rx = 150, ry = 210; g += Yab(Math.cos(a) * rx, -100 + Math.sin(a) * ry, 1.3, a * 57.3 + 90); } }
  (o.vir || []).forEach(function (v) { g += germ(v[0], v[1], v[3] || 11, t, v[2] || VIR, v[4] || "v"); });
  if (xr > 0) g += armR; else g += armR;
  return '<g transform="translate(' + f(x) + ' ' + f(y + br) + ') scale(' + f(s) + ')">' + g + '</g>';
}

// ══ قطاع الشفايف: وش من الجنب كبير (وشه لليمين)، وجوه: العصب من الشفايف لعقدة العصب جنب الودن ══
// o: xr (0..1 بيبيّن العصب)، sleep (0..1 فيروسات نايمة في العقدة)، wake (0..1 الفيروس ماشي في العصب للشفايف)، blis (0..1 حبّة البرد)، shed (0..1 فيروسات بتطلع من الشفايف من غير حبّة)، heal
var LIPN = [[-70, -120], [-20, -96], [30, -60], [70, -26], [104, -12]];
function lipSec(x, y, s, t, o) {
  o = o || {}; var g = "", xr = clamp(o.xr || 0);
  var face = "M-150 -330 C-40 -360 80 -330 110 -240 C118 -210 116 -180 124 -160 L162 -96 C166 -86 156 -80 140 -78 L132 -60 C142 -50 140 -40 126 -36 L120 -26 C136 -20 138 -4 122 4 C128 14 126 30 112 36 C120 60 112 90 84 108 C40 128 -20 128 -60 112 L-150 100 Z";
  g += shape(face, SKINB, false, 3);
  g += '<path d="M-150 -330 C-60 -350 40 -340 80 -300 C40 -320 -60 -320 -150 -290 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="2"/>';
  // ودن وعين
  g += shape("M-110 -170 C-84 -200 -50 -180 -56 -140 C-60 -110 -86 -100 -104 -116 Z", SKINB, false, 2.4) + '<path d="M-96 -160 q20 -6 26 16 q-4 18 -20 18" stroke="' + INK + '" stroke-width="1.6" fill="none"/>';
  g += '<path d="M50 -214 q18 -12 36 0 q-18 10 -36 0 Z" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' + circle(70, -214, 6, "#3a2a20", false, 0) + '<path d="M44 -238 q22 -12 46 -2" stroke="' + HAIRC + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
  // الشفايف
  g += '<path d="M120 -26 C136 -20 138 -4 122 4 C128 14 126 30 112 36 C100 30 104 14 108 4 C104 -6 108 -18 120 -26 Z" fill="#d97a72" stroke="' + INK + '" stroke-width="2"/>' + line(108, 4, 128, 4, INK, 1.6);
  // قطاع: العصب والعقدة
  if (xr > 0) {
    var X = '<path d="' + smooth(LIPN) + '" stroke="#f2c14e" stroke-width="9" fill="none" stroke-linecap="round"/><path d="' + smooth(LIPN) + '" stroke="' + INK + '" stroke-width="1.4" fill="none" stroke-dasharray="6 6"/>';
    X += '<path d="M-30 -100 q30 -40 60 -60 M0 -80 q40 -10 80 -60" stroke="#f2c14e" stroke-width="4" fill="none" opacity=".8"/>';
    X += E(-70, -120, 40, 26, "#f6d57a", 2.4);
    g += op(xr, X);
    var sl = clamp(o.sleep || 0);
    if (sl > 0) for (var i = 0; i < 4; i++) g += op(xr * sl, germ(-92 + i * 15, -122 + (i % 2) * 10, 6, t * 0.2, VIR, "v"));
    if (sl > 0 && !(o.wake > 0)) g += zzz(-70, -160, t, xr * sl, BLUE);
    var w = clamp(o.wake || 0);
    if (w > 0) for (var j = 0; j < 4; j++) { var p = clamp(w * 1.3 - j * 0.1), q = along(LIPN, p); g += germ(q[0], q[1], 7, t, VIR, "v"); }
  }
  var bl = clamp(o.blis || 0);
  if (bl > 0) { g += G(130, 12, bl, circle(0, 0, 14, "#f4d6c8", false, 2) + circle(8, -6, 9, "#fbf0e8", false, 1.6) + circle(-6, 4, 7, "#fbf0e8", false, 1.4) + '<circle r="20" fill="url(#glowO)" opacity=".5"/>'); }
  var sh = clamp(o.shed || 0);
  if (sh > 0) for (var m = 0; m < 5; m++) { var pp = (t * 0.35 + m / 5) % 1; g += op(sh * (1 - pp * 0.6), germ(136 + pp * 200, 0 + Math.sin(pp * 6 + m) * 30 - m * 6, 6 + 2 * hash(m), t, VIR, "v")); }
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}

// ══ بق البيبي من قدام (وش كبير): o.open (0..1)، o.bact (0..1 بكتيريا التسوس على اللثة)، o.shine ══
function mouthB(x, y, s, t, o) {
  o = o || {}; var g = "", op_ = clamp(o.open == null ? 1 : o.open);
  g += circle(-250, 0, 50, SKINB, false, 2.6) + circle(250, 0, 50, SKINB, false, 2.6);
  g += circle(0, 0, 260, SKINB, false, 3);
  g += '<path d="M-150 -200 C-90 -280 80 -290 150 -210 C90 -240 -80 -240 -150 -200 Z" fill="' + HAIRB + '" stroke="' + INK + '" stroke-width="2"/>';
  g += circle(-130, 60, 44, BLUSH, false, 0).replace("<circle", '<circle opacity=".55"') + circle(130, 60, 44, BLUSH, false, 0).replace("<circle", '<circle opacity=".55"');
  var bl = Math.abs(Math.sin(t * 0.8)) > 0.97 ? 0.2 : 1;
  g += E(-90, -40, 20, 26 * bl, INK, 0) + E(90, -40, 20, 26 * bl, INK, 0) + circle(-84, -50, 7, "#fff", false, 0) + circle(96, -50, 7, "#fff", false, 0);
  g += '<path d="M-14 10 q14 18 28 0" stroke="' + INK + '" stroke-width="3" fill="none"/>';
  // البق مفتوح: لثة وردي من غير سنان
  var h = 20 + 70 * op_;
  g += E(0, 120, 90, h, "#7a3a30", 3);
  g += '<path d="M-84 ' + f(120 - h * 0.55) + ' Q0 ' + f(120 - h * 1.15) + ' 84 ' + f(120 - h * 0.55) + ' Q0 ' + f(120 - h * 0.6) + ' -84 ' + f(120 - h * 0.55) + ' Z" fill="#f0a3a3" stroke="' + INK + '" stroke-width="2"/>';
  g += '<path d="M-84 ' + f(120 + h * 0.55) + ' Q0 ' + f(120 + h * 1.15) + ' 84 ' + f(120 + h * 0.55) + ' Q0 ' + f(120 + h * 0.6) + ' -84 ' + f(120 + h * 0.55) + ' Z" fill="#f0a3a3" stroke="' + INK + '" stroke-width="2"/>';
  g += E(0, 120 + h * 0.4, 50, h * 0.35, "#d9706e", 2);
  if (o.shine > 0) g += sparkle(0, 120, t, o.shine, 5, 110);
  var b = clamp(o.bact || 0);
  if (b > 0) for (var i = 0; i < 6; i++) { var a = i / 6 * 3.14, px = -70 + i * 28, py = 120 + (i % 2 ? 1 : -1) * h * 0.62; g += germ(px, py, 7, t, MUT, "c", b * 1.4 - i * 0.12); }
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}
// معلقة: (x, y) طرفها
function spoon(x, y, s, rot) { return G(x, y, s, E(0, 0, 34, 22, "#c9ccd0", 2.6) + E(-4, -4, 22, 12, "#e6e8ea", 0) + '<path d="M30 0 L200 -10" stroke="' + INK + '" stroke-width="14" stroke-linecap="round"/><path d="M30 0 L200 -10" stroke="#c9ccd0" stroke-width="9" stroke-linecap="round"/>', rot); }
// رحم بالقطاع والجنين جوه، والأجسام المضادة عدّية من المشيمة
function womb(x, y, s, t, k) {
  var g = "";
  g += shape("M-200 -60 C-210 -240 210 -240 200 -60 C190 120 90 220 30 240 L-30 240 C-90 220 -190 120 -200 -60 Z", "#e7a6a8", true, 3);
  g += shape("M-170 -60 C-176 -210 176 -210 170 -60 C160 100 80 190 20 206 L-20 206 C-80 190 -160 100 -170 -60 Z", "#f7e6d6", false, 2);
  // المشيمة
  g += shape("M-110 -170 C-60 -210 60 -210 110 -170 C70 -150 -70 -150 -110 -170 Z", "#b8483e", true, 2.4);
  // الحبل السري
  var C = [[0, -165], [40, -120], [-10, -80], [30, -40], [10, 0]];
  g += tube(C, 12, "#c9d9e8");
  // الجنين متكوّر
  g += shape("M-20 -20 C-120 -10 -120 150 -10 160 C70 166 100 90 70 30 C50 -10 20 -24 -20 -20 Z", SKINB, false, 2.4);
  g += circle(-50, -30, 64, SKINB, false, 2.4) + '<path d="M-80 -40 q8 6 16 0" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
  g += tube([[40, 40], [20, 100], [-30, 110]], 22, SKINB) + tube([[60, 120], [10, 150], [-40, 140]], 24, SKINB);
  // Y ماشية
  if (k > 0) { for (var i = 0; i < 7; i++) { var p = (t * 0.3 + i / 7) % 1, q = along([[-200, -240], [-60, -190]].concat(C), p); g += op(k, Yab(q[0], q[1], 1.2, t * 60 + i * 50)); } for (var j = 0; j < 4; j++) { var a = j * 1.6 + t * 0.4; g += op(k, Yab(-10 + Math.cos(a) * 90, 60 + Math.sin(a) * 90, 1.2, a * 57)); } }
  return G(x, y, s, g);
}
// حقنة
function syringe(x, y, s, rot, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G(x, y, s * k, R(-80, -18, 160, 36, "#eaf4f8", 2.6, 6) + R(-80, -18, 100, 36, "#9cc9bd", 0, 6) + R(-80, -18, 160, 36, "none", 2.6, 6) + R(-110, -6, 30, 12, "#c9ccd0", 2) + R(-130, -24, 20, 48, "#c9ccd0", 2.4, 4) + line(80, 0, 150, 0, INK, 3) + line(-60, -18, -60, -4, INK, 2) + line(-30, -18, -30, -4, INK, 2) + line(0, -18, 0, -4, INK, 2), rot); }
// تقويم صغير بورقة رقم
function calendar(x, y, s, txt, sub, k, flip_) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var g = R(-110, -120, 220, 240, "#f8f2e4", 3, 12) + R(-110, -120, 220, 60, ORANGE, 3, 12) + circle(-60, -120, 9, "#fff", false, 2) + circle(60, -120, 9, "#fff", false, 2) + T(txt, 0, 40, 84, INK, 900) + T(sub, 0, 96, 30, GREY, 800); if (flip_ > 0 && flip_ < 1) g += op(1 - flip_, R(-110, -60 - 0, 220, 180 * (1 - flip_), "#f8f2e4", 2, 6)); return G(x, y, s * k, g); }
// شخص صغير (أيقونة)
function personIcon(x, y, s, col, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G(x, y, s * k, shape("M-46 120 C-46 30 46 30 46 120 Z", col, true, 2.6) + circle(0, 0, 36, SKINB, false, 2.6)); }
// شمعة
function candle(x, y, s, t) { var fl = 1 + 0.12 * Math.sin(t * 9) + 0.06 * Math.sin(t * 23); return G(x, y, s, '<circle cy="-90" r="60" fill="url(#glowO)" opacity=".7"/>' + R(-22, -60, 44, 120, "#f6efdc", 2.6, 4) + line(0, -60, 0, -74, INK, 3) + G(0, -78, fl, shape("M0 -40 C14 -20 14 0 0 6 C-14 0 -14 -20 0 -40 Z", "#f2c14e", false, 2) + shape("M0 -24 C6 -12 6 -2 0 2 C-6 -2 -6 -12 0 -24 Z", ORANGE, false, 0))); }
// حوض وحنفية ومية
function sink(x, y, t, on) { var g = R(x - 150, y, 300, 40, "#f4f6f7", 2.8, 10) + shape("M" + (x - 140) + " " + (y + 40) + " C" + (x - 120) + " " + (y + 140) + " " + (x + 120) + " " + (y + 140) + " " + (x + 140) + " " + (y + 40) + " Z", "#e6ecef", false, 2.6) + R(x - 20, y + 140, 40, 200, "#d8dee2", 2.4); g += R(x - 8, y - 120, 16, 120, "#c9ccd0", 2.4, 6) + shape("M" + (x - 8) + " " + (y - 120) + " Q" + x + " " + (y - 150) + " " + (x + 70) + " " + (y - 130) + " L" + (x + 70) + " " + (y - 110) + " L" + (x + 8) + " " + (y - 110) + " Z", "#c9ccd0", false, 2.4); if (on) for (var i = 0; i < 6; i++) { var p = (t * 2 + i / 6) % 1; g += line(x + 64, y - 110 + p * 100, x + 64, y - 100 + p * 100, "#7fb6d6", 6); } return g; }
function suds(x, y, t, k) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 9; i++) { var a = i * 0.7 + t, r = 10 + hash(i) * 10; s += op(k, circle(x + Math.cos(a * 1.3) * 60 * hash(i + 2), y + Math.sin(a) * 30 - 10, r, "#fbfaf2", false, 1.6)); } return s; }
// كمامة على وش الست ٢ (واقفة)
function mask2(x, y, s) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ') translate(0 -140)">' + shape("M12 -378 C28 -382 46 -378 48 -364 C48 -348 40 -340 22 -340 C12 -340 8 -356 12 -378 Z", "#cfe6ef", false, 2) + line(12, -368, 48, -366, "#9fbfcc", 1.4) + line(12, -356, 46, -354, "#9fbfcc", 1.4) + line(12, -372, -4, -370, INK, 1.6) + line(12, -346, -4, -352, INK, 1.6) + '</g>'; }
// كمامة على وش الست ٣
function mask3(x, y, s) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + shape("M14 -470 C30 -474 50 -470 54 -458 C54 -440 44 -432 26 -432 C16 -432 12 -446 14 -470 Z", "#cfe6ef", false, 2) + line(14, -462, 54, -460, "#9fbfcc", 1.4) + line(14, -450, 52, -448, "#9fbfcc", 1.4) + line(14, -466, -20, -476, INK, 1.4) + '</g>'; }
// قطرات العطسة
function sneezeCloud(x, y, t, k) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 14; i++) { var p = ((t * 0.9 + hash(i)) % 1), a = (hash(i + 4) - 0.5) * 1.0; s += op(k * (1 - p), circle(x + Math.cos(a) * p * 260, y + Math.sin(a) * p * 260, 4 + hash(i + 7) * 5, "#cfe3ee", false, 1.2)); } return s + op(k, germ(x + 120, y - 10, 9, t, FLU, "v") + germ(x + 180, y + 30, 8, t + 1, VIR, "v")); }

// ══════════════ المشاهد ══════════════
// 0: الراجل بيقرّب يبوس البيبي
shot(0, camMove([320, 560, 1.0], [300, 560, 1.1]), function (u, d, t) {
  var k = ease((u - 0.4) / 2.2), s = room(t, k, { bsmile: 1 });
  s += op(ease((u - 1.6) / 0.5), heart(220, 300 - (u - 1.6) * 20, 0.9, "#e0424b"));
  s += tag("بوسة؟", 470, 330, (u - 2.0) / 0.4, ORANGE, 30);
  return s;
});
// 1: الحركة بتقف قبل البوسة، وعلامة استفهام
shot(1, camMove([300, 540, 1.1], [300, 520, 1.25]), function (u, d, t) {
  var s = room(t, 1, { bsmile: 1 }), m = mouthW(POSE.LEAN, MX0);
  s += op(0.5 + 0.5 * Math.sin(t * 6), '<circle cx="' + f(m[0] + 20) + '" cy="' + f(m[1] + 24) + '" r="44" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="8 8"/>');
  s += qMark(420, 330, (u - 0.3) / 0.4, t, 0.9);
  s += tag("تأذي؟", 200, 300, (u - 1.0) / 0.4, ORANGE, 28);
  return s;
});
// 2: جسم البيبي بالأشعة: خلايا المناعة لسه بتتعلم (عساكر متلخبطة)
var BXX = 320, BXY = 700, BXS = 1.55;
shot(2, camMove([320, 560, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper() + babyX(BXX, BXY, BXS, t, { xr: ease((u - 0.2) / 0.8), soldiers: ease((u - 1.2) / 0.6) });
  s += label(BXX + 40 * BXS, BXY - 110 * BXS, 520, 200, "جهاز المناعة", BLUE, ease((u - 1.6) / 0.8), 26);
  s += tag("أول يوم تدريب", 320, 960, (u - 3.0) / 0.4, OLIVE, 28);
  return s;
});
// 3: الحماية من الأم: أجسام مضادة عدّية من المشيمة
shot(3, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + womb(320, 560, 1.3, t, ease((u - 1.0) / 0.6));
  s += label(320, 560 - 180 * 1.3, 430, 190, "المشيمة", ORANGE, ease((u - 2.0) / 0.8), 26);
  s += label(220, 470, 130, 920, "أجسام مضادة", OLIVE, ease((u - 1.4) / 0.8), 26);
  return s;
});
// 4: الدروع بتقل شهر ورا شهر، وفيروسات بتعدّي
shot(4, camMove([320, 560, 1.0], [320, 560, 1.03]), function (u, d, t) {
  var sh = 1 - 0.75 * ease((u - 1.4) / 2.4), s = paper() + babyX(BXX, BXY, BXS * 0.92, t, { xr: 1, soldiers: 1, shield: sh });
  var mo = Math.min(3, Math.floor(clamp((u - 1.2) / 2.6) * 3) + 1);
  s += calendar(530, 240, 0.6, ar(mo), "شهر", (u - 0.8) / 0.4);
  var p = clamp((u - 2.2) / 1.6); if (p > 0) s += germ(lerp(40, 250, p), lerp(300, 520, p), 12, t, VIR, "v");
  s += gauge(90, 760, sh, "الحماية");
  return s;
});
// 5: أول تطعيمات عند شهرين
shot(5, camMove([320, 560, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var s = paper(), fl = clamp((u - 0.4) / 1.4), n = Math.min(2, Math.floor(fl * 2.99));
  s += calendar(320, 440, 1.4, ar(n), n === 2 ? "شهرين" : "شهر", 0.5, (fl * 2.99) % 1);
  s += syringe(320, 760, 1.3, -10 + Math.sin(t * 2) * 4, (u - 1.6) / 0.4);
  s += op(ease((u - 1.8) / 0.4), sparkle(320, 760, t, 1, 5, 170));
  return s;
});
// 6: بص على شفايفك: قطاع الشفايف (من غير أشعة)
var LX = 300, LY = 560, LS = 1.55;
shot(6, camMove([300, 540, 1.0], [360, 560, 1.12]), function (u, d, t) {
  var s = paper() + lipSec(LX, LY, LS, t, {});
  s += ring(LX + 124 * LS, LY + 4 * LS, 70, t, ease((u - 0.6) / 0.8));
  s += tag("شفايفك", 460, 300, (u - 0.9) / 0.4, ORANGE, 30);
  return s;
});
// 7: الهربس: فيروس نايم في العصب، وبيصحى يعمل حبّة البرد
shot(7, camMove([300, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var s = paper() + lipSec(LX, LY, LS, t, { xr: ease((u - 0.2) / 0.6), sleep: 1, wake: clamp((u - 2.2) / 1.4), blis: ease((u - 3.4) / 0.6) });
  s += label(LX - 70 * LS, LY - 120 * LS, 330, 170, "", ORANGE, ease((u - 0.8) / 0.8), 26) + tag("الهربس البسيط", 330, 140, (u - 1.2) / 0.4, ORANGE, 28);
  s += label(LX + 130 * LS, LY + 12 * LS, 480, 860, "حبّة البرد", OLIVE, ease((u - 3.8) / 0.6), 26);
  return s;
});
// 8: اتنين من كل تلاتة تحت الخمسين
shot(8, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper();
  for (var i = 0; i < 3; i++) { var on = i < 2 && u > 2.2 + i * 0.4, x = 140 + i * 180; s += personIcon(x, 520, 1.3, on ? ORANGE : PUTTY, (u - 0.3 - i * 0.3) / 0.4); if (on) s += germ(x + 46, 470, 14, t, VIR, "v", (u - 2.2 - i * 0.4) / 0.4); }
  s += numBox("٢ من كل ٣", 320, 820, (u - 3.2) / 0.4, 30);
  s += tag("تحت ٥٠ سنة", 320, 300, (u - 1.4) / 0.4, BLUE, 28);
  return s;
});
// 9: من غير حبّة باينة: فيروسات بتطلع من الشفايف لخد البيبي
shot(9, camMove([340, 560, 1.0], [360, 560, 1.06]), function (u, d, t) {
  var s = paper() + lipSec(220, 560, 1.15, t, { shed: ease((u - 1.0) / 0.6) });
  s += G(560, 560, 1.3, babyHead({ smile: 1 }, t), 0);
  s += tag("من غير حبّة!", 480, 250, (u - 1.8) / 0.4, ORANGE, 28);
  return s;
});
// 10: الكبير: الحبّة بتطلع وتروح لوحدها (المناعة بتصدّها)
shot(10, camMove([320, 560, 1.0], [340, 560, 1.06]), function (u, d, t) {
  var bl = ease(u / 0.8) * (1 - ease((u - 1.8) / 1.0)), s = paper() + lipSec(LX, LY, LS, t, { xr: 0.6, blis: bl });
  for (var i = 0; i < 5; i++) { var a = i * 1.25 + t * 0.8, p = ease((u - 0.6) / 0.8); s += op(p, Yab(LX + 130 * LS + Math.cos(a) * 60, LY + 10 * LS + Math.sin(a) * 60, 1.4, a * 57)); }
  s += wallClock(130, 260, 60, t, 3);
  s += check(500, 820, (u - 2.4) / 0.4);
  return s;
});
// 11: البيبي: الفيروس بيمشي في الدم للمخ والكبد
shot(11, camMove([320, 560, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var p = clamp((u - 0.8) / 2.6), V = [];
  var path1 = [[60, -196], [8, -150], [8, -100], [6, -190], [0, -232]], path2 = [[60, -196], [8, -150], [8, -100], [-20, -70], [-24, -60]];
  for (var i = 0; i < 3; i++) { var q1 = along(path1, clamp(p * 1.2 - i * 0.12)), q2 = along(path2, clamp(p * 1.2 - i * 0.12)); V.push([q1[0], q1[1], VIR, 8]); V.push([q2[0], q2[1], VIR, 8]); }
  var s = paper() + calendar(540, 200, 0.45, "٢", "أقل من شهرين", (u - 0.2) / 0.4) + babyX(BXX, BXY, BXS, t, { xr: 1, vir: V, hot: { blood: p > 0.2 ? 1 : 0, brain: ease((u - 2.6) / 0.6), liver: ease((u - 3.0) / 0.6) } });
  s += label(BXX, BXY - 236 * BXS, 130, 180, "المخ", ORANGE, ease((u - 2.6) / 0.6), 26);
  s += label(BXX - 20 * BXS, BXY - 60 * BXS, 110, 860, "الكبد", ORANGE, ease((u - 3.0) / 0.6), 26);
  s += label(BXX + 44 * BXS, BXY - 120 * BXS, 540, 860, "الدم", BLUE, ease((u - 1.6) / 0.6), 26);
  return s;
});
// 12: خطيرة جدًا: الجسم أحمر وعلامة تحذير
shot(12, camMove([320, 540, 1.05], [320, 560, 1.0]), function (u, d, t) {
  var s = paper() + babyX(BXX, BXY, BXS, t, { xr: 1, cry: 1, hot: { blood: 1, brain: 1, liver: 1, lung: 0.6 } });
  s += warnSign(520, 240, 1.4 * pop((u - 0.6) / 0.4), t) + warnSign(120, 240, 1.4 * pop((u - 0.9) / 0.4), t);
  s += tag("خطيرة جدًا", 320, 960, (u - 1.4) / 0.4, ORANGE, 30);
  return s;
});
// 13: ماريانا ٢٠١٧: كارت قديم وشمعة
shot(13, camMove([320, 560, 1.0], [320, 560, 1.08]), function (u, d, t) {
  var s = paper() + G(320, 520, pop(u / 0.5), card(-230, -300, 460, 600, "#e8d7b4") + '<rect x="-230" y="-300" width="460" height="600" fill="url(#hatch)" opacity=".2" rx="14"/>' + G(0, -150, 1.3, babyHead({ sleep: 1 }, t)) + T("ماريانا", 0, 20, 44, INK, 900) + T("٢٠١٧", 0, 90, 40, BLUE, 900));
  s += numBox("١٨ يوم", 320, 760, (u - 3.0) / 0.4, 30);
  s += candle(150, 900, 1.1, t) + candle(490, 900, 1.1, t + 1);
  return s;
});
// 14: البوسة بتنقل كمان: الإنفلونزا، السعال الديكي، RSV
shot(14, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper(), m = [180, 460];
  s += lipSec(40, 520, 0.9, t, {});
  s += G(560, 560, 1.1, babyHead({ worry: 1 }, t));
  var L = [["الإنفلونزا", FLU, "v", 300], ["السعال الديكي", PERT, "b", 540], ["RSV", RSVC, "v", 780]];
  L.forEach(function (q, i) { var k = (u - 0.6 - i * 1.0) / 0.4, p = ease(k); if (p > 0) { var x = lerp(m[0], 380, p), y = lerp(m[1], q[3], p); s += germ(x, y, 28, t + i, q[1], q[2], k) + tag(q[0], x, y + 76, k - 0.4, q[1], 28); } });
  return s;
});
// 15: RSV: الرئة بتتملي، والمستشفى
shot(15, camMove([320, 560, 1.0], [320, 470, 1.18]), function (u, d, t) {
  var s = paper() + babyX(BXX, BXY, BXS, t, { xr: 1, sleep: 0, lungF: ease((u - 0.6) / 2.0), hot: { lung: ease((u - 1.4) / 0.8) }, vir: [[-40, -130, RSVC, 9], [40, -110, RSVC, 9], [30, -140, RSVC, 8]] });
  s += pbub(520, 230, (u - 1.6) / 0.4, R(-60, -60, 120, 120, "#fff", 3, 14) + R(-14, -40, 28, 80, "#d8352a", 0) + R(-40, -14, 80, 28, "#d8352a", 0));
  s += label(BXX - 40 * BXS, BXY - 110 * BXS, 160, 300, "الصدر", BLUE, ease((u - 1.0) / 0.6), 26);
  return s;
});
// 16: بوسة على الإيد، والإيد بتروح للبق
shot(16, camMove([320, 560, 1.0], [330, 520, 1.1]), function (u, d, t) {
  var hm = ease((u - 2.0) / 1.0), s = paper() + babyX(BXX, BXY, BXS, t, { hm: hm, germsHand: u > 1.0 ? VIR : 0, open: hm > 0.7 });
  if (u < 1.6) s += G(BXX + 86 * BXS + 40, BXY - 40 * BXS - 30, pop(u / 0.4) * (1 - ease((u - 1.2) / 0.4)), '<path d="M-30 0 C-20 -20 0 -20 0 -6 C0 -20 20 -20 30 0 C20 16 0 22 0 22 C0 22 -20 16 -30 0 Z" fill="#d97a72" stroke="' + INK + '" stroke-width="2.4"/>');
  s += tag("حتى الإيد", 320, 960, (u - 0.6) / 0.4, ORANGE, 28);
  if (hm > 0.5) s += arrow(BXX + 120, BXY - 120, BXX + 50, BXY - 260, ORANGE, 5, ease((u - 2.4) / 0.6));
  return s;
});
// 17: طب أعمل إيه؟ الراجل بيحك راسه
shot(17, camMove([300, 560, 1.0], [260, 520, 1.1]), function (u, d, t) {
  var s = room(t, 0, { pose: POSE.SCRATCH, bsleep: 1 });
  s += qMark(260, 260, u / 0.4, t, 0.8);
  return s;
});
// 18: اغسل إيدك، وبلاش بوس على الوش والبق
shot(18, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper() + sink(200, 560, t, 1), rub = Math.sin(t * 9) * 10;
  s += hand(170 + rub, 520, 1.1, 30) + flip(230, hand(230 - rub, 520, 1.1, 30)) + suds(200, 500, t, ease((u - 0.5) / 0.5));
  s += G(480, 460, 1.1, babyHead({ smile: 1 }, t)) + crossMark(490, 470, 1.0, (u - 1.6) / 0.4);
  s += tag("لا للوش والبق", 480, 680, (u - 2.0) / 0.4, ORANGE, 26);
  s += check(200, 860, (u - 1.0) / 0.4);
  return s;
});
// 19: عندك برد؟ ابعد: الراجل بيعطس وبيبعد عن السرير
shot(19, camMove([300, 560, 1.0], [280, 560, 1.04]), function (u, d, t) {
  var back = ease((u - 1.2) / 1.4), mx = lerp(MX0 - 50, MX0 - 150, back), P = u < 1.2 ? POSE.SNEEZE : walkPose(t, 6);
  var s = room(t, 0, { pose: P, mx: mx, bsleep: 1 });
  var m = mouthW(POSE.SNEEZE, MX0 - 50);
  if (u < 1.4) s += sneezeCloud(m[0], m[1], t, 1 - ease((u - 1.0) / 0.4));
  s += arrow(300, 380, 120, 380, ORANGE, 6, ease((u - 1.4) / 0.6)) + tag("ابعد", 210, 320, (u - 1.6) / 0.4, ORANGE, 28);
  return s;
});
// 20: الأم: تغطي حبّة البرد (كمامة) وتغسل إيدها قبل ما تشيله
shot(20, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = nursery(t), hold = u > 2.4;
  s += sink(500, 560, t, !hold);
  if (!hold) s += suds(560, 500, t, ease((u - 0.8) / 0.4));
  var mx2 = hold ? 260 : 360;
  s += mama(mx2, FY, 1.3, t, { stand: 1, smile: 1, hand: hold ? [70, -320] : [120, -260] }) + mask2(mx2, FY, 1.3);
  if (hold) s += G(mx2 + 66 * 1.3, FY - 430 * 1.3, 1.3 * 0.9, babyF({ sleep: 1 }, t));
  s += tag("غطّي واغسلي", 200, 170, (u - 0.6) / 0.4, OLIVE, 28);
  if (hold) s += check(520, 300, (u - 2.6) / 0.4);
  return s;
});
// 21: بق البيبي من غير بكتيريا التسوس
shot(21, camMove([320, 560, 1.0], [320, 600, 1.12]), function (u, d, t) {
  var s = paper() + mouthB(320, 520, 0.85, t, { open: 0.3 + 0.7 * ease((u - 0.3) / 0.6), shine: ease((u - 1.2) / 0.4) });
  s += numBox("٠ بكتيريا", 320, 920, (u - 1.6) / 0.4, 28);
  return s;
});
// 22: البكتيريا بتوصله من المعلقة المشتركة والبوسة على البق
shot(22, camMove([320, 600, 1.12], [320, 560, 1.0]), function (u, d, t) {
  var p = ease((u - 1.6) / 1.0), s = paper() + mouthB(320, 520, 0.85, t, { open: 1, bact: clamp((u - 2.4) / 1.0) });
  s += spoon(lerp(700, 420, p), lerp(560, 640, p), 1.0, -8);
  for (var i = 0; i < 4; i++) s += germ(lerp(700, 420, p) + (i - 1.5) * 14, lerp(560, 640, p) - 6 + Math.sin(t * 4 + i) * 4, 5, t, MUT, "c");
  s += pbub(120, 260, (u - 0.6) / 0.4, '<path d="M-40 0 C-26 -26 0 -26 0 -8 C0 -26 26 -26 40 0 C26 20 0 28 0 28 C0 28 -26 20 -40 0 Z" fill="#d97a72" stroke="' + INK + '" stroke-width="2.6"/>' + germ(30, -30, 7, t, MUT, "c"));
  s += label(420, 600, 520, 880, "بكتيريا التسوس", MUT, ease((u - 2.6) / 0.6), 24);
  return s;
});
// 23: «ولو وصلت لحد هنا متنساش تدوس لايك وتابعنا»: كارت الصفحة، ولايك، والإيد بتدوس «متابعة»
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.2, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.3) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.4) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
