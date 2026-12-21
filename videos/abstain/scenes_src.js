// إيه اللي بيحصل للست لو بعدت عن العلاقة فترة طويلة: مشهد لكل سطر (0 لـ21)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسمات مشتركة: الأوضة بالست رقم ٣ mama4()، قطاع الراس headSec() (الهرمونات)، أوضة النوم بالليل bedroom() + lyingW()، قطاع الحوض الجانبي pelSec()، والإغريق greek() + wander().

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

// ── أدوات صغيرة ──
function hx(c) { return [parseInt(c.substr(1, 2), 16), parseInt(c.substr(3, 2), 16), parseInt(c.substr(5, 2), 16)]; }
function mixC(a, b, k) { var A = hx(a), B = hx(b); k = clamp(k); return "#" + [0, 1, 2].map(function (i) { var v = Math.round(lerp(A[i], B[i], k)).toString(16); return v.length < 2 ? "0" + v : v; }).join(""); }
function dotsAlong(P, t, n, col, r, sp, k) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < n; i++) { var p = (t * sp + i / n) % 1, q = along(P, p); s += circle(q[0], q[1], r * (0.7 + 0.3 * Math.sin(t * 5 + i)), col, false, 1.4); } return op(k, s); }
var OXY = "#e8799a", DOPA = "#f2c14e", PROL = "#6fa3c8", ESTR = "#b27bc4", SKINP = "#f1d2bd";

// ── قطاع الراس من الجنب (الوش لليمين): المخ، تحت المهاد، الغدة النخامية، والهرمونات نازلة ──
// o.hor = [[لون, k], ...]، o.glow: توهج الغدة، o.dim: المخ باهت
function headSec(x, y, s, t, o) {
  o = o || {}; var g = "";
  g += shape("M-150 -40 C-170 -170 -60 -240 40 -222 C130 -204 172 -134 168 -64 L194 -14 L168 4 L174 30 L160 40 C164 62 150 80 128 84 C110 112 90 128 60 134 L64 260 L-74 260 L-80 122 C-128 92 -146 30 -150 -40 Z", SKINP, false, 2.6);
  g += '<path d="M-160 -40 C-192 -204 -40 -272 62 -228 C120 -204 152 -172 154 -150 C84 -192 0 -182 -60 -150 C-102 -100 -112 0 -98 70 L-84 116 C-132 124 -172 60 -160 -40 Z" fill="' + HR4 + '" stroke="' + INK + '" stroke-width="2.2"/>';
  g += '<path d="M-150 -60 q10 30 0 60 q-8 30 6 56 M-130 -80 q10 30 0 60" stroke="' + HR4D + '" stroke-width="3" fill="none"/>';
  // المخ
  var bc = o.dim ? "#e7d0cc" : "#eeb9b5";
  g += shape("M-112 -60 C-122 -150 -40 -196 40 -186 C108 -176 136 -128 126 -70 C120 -32 88 -14 60 -14 C34 14 -6 24 -36 6 C-76 16 -108 -12 -112 -60 Z", bc, true, 2.4);
  g += '<path d="M-80 -120 q20 -20 40 0 q20 20 40 0 M-90 -70 q24 -16 46 4 q22 18 50 -6 M10 -150 q16 18 0 40 M-40 -40 q20 -14 40 4 M60 -110 q20 10 30 40" stroke="#b97a76" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  g += E(-74, 26, 40, 24, "#e3a9a5", 2.2) + '<path d="M-100 22 h52 M-96 32 h44" stroke="#b97a76" stroke-width="1.6"/>';
  g += shape("M-26 4 C-14 40 -12 90 -16 150 L10 150 C8 90 8 40 4 0 Z", "#e3a9a5", false, 2);
  // تحت المهاد والنخامية
  var gl = o.glow ? 0.6 + 0.4 * Math.sin(t * 5) : 0;
  if (gl) g += circle(46, 18, 40, "url(#glowO)", false, 0);
  g += circle(40, 4, 13, "#e58f6b", false, 2) + line(42, 16, 50, 32, INK, 2.4) + circle(52, 42, 11, "#d9734d", false, 2);
  // العين والبق
  g += E(132, -60, 5, 6, INK, 0) + line(120, -76, 144, -78, HR4D, 3) + '<path d="M148 52 q8 4 14 -2" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/>';
  // الهرمونات نازلة من النخامية للرقبة والجسم + نقط حوالين المخ
  (o.hor || []).forEach(function (h, j) {
    g += dotsAlong([[52, 50], [40, 110], [20, 190], [10, 300]], t + j * 0.33, 6, h[0], 8, 0.45, h[1]);
    var sp = ""; for (var i = 0; i < 5; i++) { var a = i / 5 * 6.283 + t * 0.7 + j, p = (t * 0.5 + i / 5 + j * 0.2) % 1; sp += op(Math.sin(p * Math.PI), circle(46 + Math.cos(a) * (30 + p * 120), 20 + Math.sin(a) * (30 + p * 110), 7, h[0], false, 1.2)); }
    g += op(h[1], sp);
  });
  return G(x, y, s, g);
}

// ── أوضة النوم بالليل ──
function bedroom(t) {
  var s = paper() + R(-600, FL2, 1840, 700, FLOORC, 0) + '<rect x="-600" y="' + FL2 + '" width="1840" height="700" fill="url(#hatch)" opacity=".5"/>' + line(-600, FL2, 1240, FL2, INK, 3);
  s += R(400, 230, 190, 220, "#2c3a57", 2.6, 4) + circle(450 + 40 * ((t * 0.05) % 1), 290, 22, "#f4e6b0", false, 2);
  for (var i = 0; i < 5; i++) s += op(0.5 + 0.5 * Math.sin(t * 3 + i * 1.7), circle(420 + (i * 37) % 160, 330 + (i * 53) % 100, 2.6, "#f4efe0", false, 0));
  s += line(495, 230, 495, 450, INK, 2.4) + line(400, 340, 590, 340, INK, 2.4) + R(390, 450, 210, 14, WOOD, 2);
  return s + '<rect x="-600" y="-600" width="1840" height="2000" fill="#1f2a44" opacity=".10"/>';
}
// الست نايمة على ضهرها (راسها شمال): o.toss تتقلب، o.open عينها مفتوحة
function lyingW(x, y, s, t, o) {
  o = o || {}; var g = "", tw = o.toss ? Math.sin(t * 2.4) : 0;
  g += R(-290, -150, 580, 150, WOOD, 2.6, 8) + R(-300, -300, 26, 300, WOOD, 2.6, 6) + R(-280, -200, 560, 60, "#f4efe0", 2.4, 14);
  g += shape("M-270 -230 C-280 -270 -150 -280 -140 -236 C-136 -206 -270 -200 -270 -230 Z", "#e8dfcc", false, 2.2);
  var hy = -238 + tw * 3, hxp = -200 + tw * 4;
  g += '<path d="M' + f(hxp - 50) + ' ' + f(hy + 4) + ' C' + f(hxp - 80) + ' ' + f(hy - 50) + ' ' + f(hxp - 10) + ' ' + f(hy - 74) + ' ' + f(hxp + 26) + ' ' + f(hy - 40) + ' L' + f(hxp + 20) + ' ' + f(hy + 20) + ' Z" fill="' + HR4 + '" stroke="' + INK + '" stroke-width="2"/>';
  g += G(hxp, hy, 1, '<g transform="rotate(' + f(tw * 14) + ')">' + circle(0, 0, 38, SKINB, false, 2.4) + '<path d="M10 -36 l8 -10 l6 8" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>' +
    (o.open ? E(18, -16, 4, 5, INK, 0) + line(8, -28, 28, -26, HR4D, 2.6) : '<path d="M8 -18 q10 6 20 0" stroke="' + INK + '" stroke-width="2.6" fill="none"/>') + '<path d="M-36 -10 C-30 -40 10 -50 30 -34 C10 -36 -10 -30 -22 -8 Z" fill="' + HR4 + '" stroke="' + INK + '" stroke-width="1.8"/></g>');
  var b = 4 * Math.sin(t * 1.6) + tw * 10;
  g += shape("M-170 -200 C-170 " + f(-262 - b) + " -40 " + f(-268 - b) + " 40 " + f(-250 - b * 0.6) + " C120 -236 200 " + f(-246 + tw * 8) + " 260 -214 L270 -150 L-170 -150 Z", "#9cb7c9", true, 2.6);
  g += '<path d="M-150 -196 C-60 -210 60 -206 250 -190" stroke="#7d9bb0" stroke-width="2.4" fill="none"/>';
  return G(x, y, s, g);
}

// ── قطاع الحوض الجانبي (قدام = يمين) ──
// o.estro كمية الإستروجين، o.thin ترقق الجدار، o.dry جفاف، o.blood دم، o.pain وجع، o.lift انقباض عضلات قاع الحوض، o.weak ضعفها
var CANAL = [[-2, 8], [-14, 80], [-8, 160], [12, 240]];
function pelSec(x, y, s, t, o) {
  o = o || {}; var g = "", th = clamp(o.thin || 0), bl = clamp(o.blood || 0);
  g += shape("M-200 -290 C-212 -150 -232 -40 -202 60 C-182 140 -150 210 -126 310 L190 310 C176 230 180 150 204 80 C236 0 232 -150 204 -290 Z", SKINP, true, 2.6);
  for (var i = 0; i < 3; i++) g += G(-168 + i * 2, -270 + i * 46, 1, '<g transform="rotate(' + (6 - i * 4) + ')">' + R(-34, -18, 68, 36, BONE, 2.2, 8) + '</g>');
  g += shape("M-188 -130 C-220 -50 -204 46 -134 124 L-116 110 C-170 44 -182 -50 -152 -130 Z", BONE, true, 2.4);
  g += tube([[-108, -136], [-122, -40], [-98, 60], [-54, 150], [-32, 290]], 44, "#c99c7c");
  g += '<path d="M' + smooth([[-108, -136], [-122, -40], [-98, 60], [-54, 150], [-32, 290]]).slice(1) + '" stroke="#a37a5e" stroke-width="2" fill="none" stroke-dasharray="6 8"/>';
  g += shape("M40 18 C38 -32 142 -34 142 28 C142 92 112 112 90 112 C58 112 42 72 40 18 Z", "#f3e3a0", true, 2.4);
  g += tube([[94, 112], [104, 180], [118, 246]], 8, "#f3e3a0");
  g += G(156, 128, 1, '<g transform="rotate(-20)">' + E(0, 0, 26, 44, BONE, 2.4) + '</g>');
  // الرحم
  g += shape("M-24 -36 C-46 -122 58 -176 122 -112 C152 -82 112 -40 72 -22 C50 -10 28 2 8 12 C-12 2 -18 -16 -24 -36 Z", "#d98c86", true, 2.6);
  g += '<path d="M2 -20 C10 -70 60 -110 100 -96" stroke="#a8433f" stroke-width="3" fill="none"/>';
  // القناة: جدار بيترقق وبيبهت
  var w = lerp(36, 18, th), wc = mixC("#e48f95", "#eac8c0", th), d = smooth(CANAL);
  if (bl > 0) g += op(bl * (0.6 + 0.4 * Math.sin(t * 4)), '<path d="' + d + '" stroke="#e05a5a" stroke-width="' + f(w + 30) + '" fill="none" stroke-linecap="round" opacity=".35"/>');
  g += tube(CANAL, w, wc) + '<path d="' + d + '" stroke="#8a3b42" stroke-width="2.4" fill="none"/>';
  if (bl > 0) { var V1 = CANAL.map(function (p) { return [p[0] - w / 2 - 10, p[1]]; }), V2 = CANAL.map(function (p) { return [p[0] + w / 2 + 10, p[1]]; }); g += op(bl, '<path d="' + smooth(V1) + '" stroke="' + BLOOD + '" stroke-width="4" fill="none"/><path d="' + smooth(V2) + '" stroke="' + BLOOD + '" stroke-width="4" fill="none"/>' + flow(V1, t, 5, "#e05a5a", 0.5, 4) + flow(V2, t + 0.3, 5, "#e05a5a", 0.5, 4)); }
  if (o.dry) for (var c = 0; c < 4; c++) { var q = along(CANAL, 0.2 + c * 0.2); g += op(o.dry, '<path d="M' + f(q[0] - 10) + ' ' + f(q[1] - 6) + ' l6 5 l-4 5 l7 4" stroke="#9a6a3e" stroke-width="2" fill="none"/>'); }
  if (o.moist) for (var m = 0; m < 4; m++) { var q2 = along(CANAL, (t * 0.2 + m / 4) % 1); g += op(o.moist, circle(q2[0] + 4, q2[1], 4, "#bfe0ee", false, 1.2)); }
  if (o.pain) for (var z = 0; z < 3; z++) { var q3 = along(CANAL, 0.35 + z * 0.22), a = Math.abs(Math.sin(t * 7 + z)); g += op(o.pain * a, '<path d="M' + f(q3[0] + 30) + ' ' + f(q3[1] - 10) + ' l16 -6 l-6 12 l18 -4" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-linejoin="round"/>'); }
  // عضلات قاع الحوض: حبل من العصعص لعضمة العانة
  var lift = clamp(o.lift || 0), sag = 270 - lift * 50 + (o.weak || 0) * 30, mw = lerp(20, 12, o.weak || 0);
  var md = "M-122 120 Q20 " + f(sag) + " 150 172";
  g += '<path d="' + md + '" stroke="' + INK + '" stroke-width="' + f(mw + 4) + '" fill="none" stroke-linecap="round"/><path d="' + md + '" stroke="' + MUSC + '" stroke-width="' + f(mw) + '" fill="none" stroke-linecap="round"/><path d="' + md + '" stroke="#e8a59b" stroke-width="2" fill="none" stroke-dasharray="4 7"/>';
  // الإستروجين
  var ne = Math.round(14 * clamp(o.estro || 0));
  for (var e = 0; e < ne; e++) { var a2 = e * 2.4 + t * 0.4, rr = 60 + (e * 37) % 70; g += G(-6 + Math.cos(a2) * rr * 0.75, 100 + Math.sin(a2) * rr * 1.3, 1, circle(0, 0, 11, ESTR, false, 1.6) + T("E", 0, 5, 13, "#fff", 900)); }
  return G(x, y, s, g);
}

// ── خريطة اسكتلندا وعداد ضغط ──
function scotMap(x, y, s, k) { k = pop(k); if (k <= 0) return ""; return G(x, y, k * s, shape("M-30 -150 L10 -160 L30 -128 L22 -100 L56 -86 L44 -50 L76 -24 L60 10 L92 46 L60 92 L80 130 L20 150 L-20 120 L-40 80 L-70 70 L-56 30 L-90 0 L-64 -40 L-88 -80 L-60 -110 Z", "#b9c58f", true, 2.6) + circle(10, 40, 7, ORANGE, false, 2)); }
function bpGauge(x, y, r, v, t, lbl) {
  var s = circle(0, 0, r, "#f8f2e4", false, 3);
  for (var i = 0; i <= 10; i++) { var a = (-210 + i * 24) * Math.PI / 180; s += line(Math.cos(a) * r * 0.8, Math.sin(a) * r * 0.8, Math.cos(a) * r * 0.95, Math.sin(a) * r * 0.95, i > 7 ? ORANGE : INK, i % 5 ? 2 : 3.4); }
  var an = (-210 + 240 * clamp(v) + Math.sin(t * 9) * 2) * Math.PI / 180;
  s += line(0, 0, Math.cos(an) * r * 0.72, Math.sin(an) * r * 0.72, ORANGE, 5) + circle(0, 0, 9, INK, false, 0) + T(lbl, 0, r + 44, 26, INK, 900);
  return G(x, y, 1, s);
}
// ── ميزان ──
function balance(x, y, s, a, t) {
  var g = R(-10, -200, 20, 200, WOOD, 2.4, 4) + R(-80, -10, 160, 20, WOOD, 2.4, 6), ar_ = a * Math.PI / 180, cx = Math.cos(ar_) * 170, cy = Math.sin(ar_) * 170;
  g += line(-cx, -200 - cy, cx, -200 + cy, INK, 8) + circle(0, -200, 12, OLIVE, false, 2.4);
  [[-cx, -200 - cy], [cx, -200 + cy]].forEach(function (p) { g += line(p[0], p[1], p[0] - 50, p[1] + 90, INK, 2) + line(p[0], p[1], p[0] + 50, p[1] + 90, INK, 2) + shape("M" + f(p[0] - 70) + " " + f(p[1] + 90) + " Q" + f(p[0]) + " " + f(p[1] + 140) + " " + f(p[0] + 70) + " " + f(p[1] + 90) + " Z", BONE, false, 2.4); });
  return G(x, y, s, g);
}
// ── أيقونات: حضن، ضحك، كلمة حلوة ──
function hugIcon(t) { var b = Math.sin(t * 3) * 3; return circle(-26, -50 + b, 22, SKINB, false, 2.2) + circle(26, -50 - b, 22, SKINB, false, 2.2) + '<path d="M-48 -42 C-60 -60 -20 -84 -8 -56 Z" fill="' + HR4 + '" stroke="' + INK + '" stroke-width="1.8"/>' + shape("M-56 50 L-50 -20 Q-26 -32 0 -20 Q26 -32 50 -20 L56 50 Z", SWT, true, 2.4) + '<path d="M-44 -6 Q0 22 44 -6" stroke="' + INK + '" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-44 -6 Q0 22 44 -6" stroke="' + SKINB + '" stroke-width="7" fill="none" stroke-linecap="round"/>' + heart(0, -96 + b, 0.8, OXY); }
function laughIcon(t) { var m = 0.7 + 0.3 * Math.abs(Math.sin(t * 8)); return circle(0, 0, 60, "#f2c14e", false, 2.6) + '<path d="M-30 -18 q10 -12 20 0 M10 -18 q10 -12 20 0" stroke="' + INK + '" stroke-width="4" fill="none" stroke-linecap="round"/>' + shape("M-34 10 Q0 " + f(10 + 44 * m) + " 34 10 Z", "#8a3b42", false, 2.6); }
function wordsIcon(t) { return '<path d="M-60 -40 Q-60 -60 -40 -60 H40 Q60 -60 60 -40 V10 Q60 30 40 30 H-10 L-34 54 L-30 30 H-40 Q-60 30 -60 10 Z" fill="#f8f2e4" stroke="' + INK + '" stroke-width="2.6"/>' + heart(0, -12, 1.1 + 0.1 * Math.sin(t * 5), OXY); }
// ── إغريقي بلحية وتوجا (وشه لليمين) ──
function greek(x, y, s, t) {
  var b = Math.sin(t * 2) * 2, g = "";
  g += shape("M-50 -330 Q-10 -350 40 -330 L64 -10 L-64 -10 Z", "#f4efe0", true, 2.6) + '<path d="M-30 -320 L30 -60 M-10 -330 L50 -120" stroke="#c9bfa8" stroke-width="3" fill="none"/>';
  g += shape("M40 -330 Q60 -330 64 -300 L90 -200 L76 -196 L48 -280 Z", "#f4efe0", false, 2.4) + circle(84 + b, -194, 11, SKINB, false, 2);
  g += R(-10, -372, 22, 30, SKINB, 2) + circle(4, -404, 38, SKINB, false, 2.4) + '<path d="M40 -410 l10 10 l-10 4" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>';
  g += shape("M-20 -392 C-10 -350 30 -340 44 -376 C40 -360 20 -376 4 -380 Z", "#b9b2a4", false, 2) + shape("M-34 -420 C-30 -450 30 -456 42 -424 C20 -440 -10 -436 -34 -420 Z", "#b9b2a4", false, 2);
  g += '<path d="M-36 -420 C-50 -440 -10 -462 30 -450" stroke="' + OLIVE + '" stroke-width="6" fill="none" stroke-linecap="round"/>' + E(22, -408, 4, 5, INK, 0);
  return G(x, y + b * 0, s, g);
}
// جسم بسيط من قدام والرحم بيلف جواه (o.k ظهور الرحم)
var WAND = [[0, 130], [-50, 40], [-30, -60], [30, -40], [50, 60], [0, 130]];
function wander(x, y, s, t, k) {
  var g = circle(0, -240, 52, SKINP, true, 2.4) + shape("M-80 -170 L80 -170 L66 120 L-66 120 Z", SKINP, true, 2.4) + shape("M-80 -170 L-120 60 L-100 64 L-64 -100 Z", SKINP, false, 2.2) + shape("M80 -170 L120 60 L100 64 L64 -100 Z", SKINP, false, 2.2) + shape("M-60 120 L-50 330 L-14 330 L-6 140 Z M60 120 L50 330 L14 330 L6 140 Z", SKINP, false, 2.2);
  g += '<path d="' + smooth(WAND) + '" stroke="' + ORANGE + '" stroke-width="3" fill="none" stroke-dasharray="8 8"/>';
  var q = along(WAND, (t * 0.25) % 1);
  g += op(k, G(q[0], q[1], 0.5, shape("M-40 -20 C-50 -60 50 -60 40 -20 C34 0 14 10 0 30 C-14 10 -34 0 -40 -20 Z", "#d98c86", true, 2.6) + '<path d="M-40 -30 q-20 -10 -30 6 M40 -30 q20 -10 30 6" stroke="' + INK + '" stroke-width="3" fill="none"/>'));
  return G(x, y, s, g);
}
// لفافة بردي
function scroll(x, y, w, h, k) { k = pop(k); if (k <= 0) return ""; return G(x, y, k, R(-w / 2, -h / 2, w, h, "#e9d3a3", 2.6, 6) + '<rect x="' + f(-w / 2) + '" y="' + f(-h / 2) + '" width="' + f(w) + '" height="' + f(h) + '" fill="url(#hatch)" opacity=".3"/>' + R(-w / 2 - 18, -h / 2 - 10, 26, h + 20, "#cdb07a", 2.6, 12) + R(w / 2 - 8, -h / 2 - 10, 26, h + 20, "#cdb07a", 2.6, 12)); }
// كتاب بيتقفل: k من مفتوح (0) لمقفول (1)
function book(x, y, s, k, t) {
  var g = R(-150, -110, 300, 220, "#f4efe0", 2.6, 4) + line(0, -110, 0, 110, INK, 2);
  for (var i = 0; i < 6; i++) g += line(-130, -80 + i * 30, -20, -80 + i * 30, PUTTY, 3) + line(20, -80 + i * 30, 130, -80 + i * 30, PUTTY, 3);
  var sx = 1 - 2 * clamp(k);
  g += '<g transform="scale(' + f(sx) + ' 1)">' + R(0, -116, 156, 232, sx > 0 ? "#f4efe0" : BLUE, 2.6, 4) + (sx < 0 ? '<g transform="scale(-1 1)">' + T("DSM", -78, -10, 40, "#fff", 900) + T("الطب النفسي", -78, 40, 20, "#fff", 800) + '</g>' : "") + '</g>';
  return G(x, y, s, g);
}
// 3 كروت بأيقونات
function iconCard(x, y, k, inner, text) { k = pop(k); if (k <= 0) return ""; return G(x, y, k, card(-90, -100, 180, 200) + G(0, -14, 0.9, inner) + T(text, 0, 80, 24, INK, 900)); }
function molIcon(t) { var s = ""; for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283 + t * 0.6; s += line(0, 0, Math.cos(a) * 40, Math.sin(a) * 40, INK, 2) + circle(Math.cos(a) * 40, Math.sin(a) * 40, 10, i % 2 ? OXY : DOPA, false, 2); } return s + circle(0, 0, 14, ESTR, false, 2); }
function moonIcon(t) { return shape("M10 -50 A50 50 0 1 0 50 20 A40 40 0 1 1 10 -50 Z", "#f2c14e", false, 2.6) + zzz(30, -40, t, 1, BLUE); }
function stressIcon(t) { return bpGauge(0, 0, 50, 0.5 + 0.2 * Math.sin(t * 2), t, ""); }

// ════════════════ المشاهد ════════════════
var WX = 250, WS = 1.3;
// 0: لو الست بعدت عن العلاقة الزوجية فترة طويلة… جسمها بيحصله إيه؟
shot(0, camMove([320, 600, 1.0], [320, 580, 1.08]), function (u, d, t) {
  var s = room2(t) + clockC(150, 330, 56, (t * 0.4) % 1, t * 6, "#f8f2e4");
  var days = Math.round(lerp(1, 365, ease(u / (d * 0.8))));
  s += G(150, 470, 1, card(-60, -46, 120, 92) + R(-60, -46, 120, 26, ORANGE, 2.6, 6) + T(ar(days), 0, 30, 34, INK, 900)) + T("يوم", 150, 545, 22, GREY, 800);
  s += mama4(WX + 60, FL2, WS, t, { worry: 1 }) + qMark(470, 600, (u - 2.4) / 0.4, t, 0.6);
  return s;
});
// 1: هل فعلاً بيحصلها ضرر؟ ولا دا كلام ناس؟
shot(1, camMove([320, 580, 1.08], [320, 560, 1.12]), function (u, d, t) {
  var s = room2(t) + mama4(WX + 60, FL2, WS, t, { worry: 1 });
  s += tag("ضرر؟", 470, 330, u / 0.4, ORANGE, 36) + tag("كلام ناس؟", 180, 300, (u - 1.2) / 0.4, BLUE, 32);
  s += qMark(500, 520, (u - 0.3) / 0.4, t, 0.5 + 0.05 * Math.sin(t * 5)) + qMark(130, 470, (u - 1.4) / 0.4, t + 1, 0.45);
  return s;
});
// 2: أول حاجة لازم تعرفها إن مفيش حاجة خطيرة بتحصل، والانقطاع في حد ذاته مش مرض.
shot(2, camMove([320, 600, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = room2(t), k = ease((u - 1.0) / 0.6), pl = 1 + 0.03 * Math.sin(t * 4);
  s += op(k, '<ellipse cx="' + (WX + 70) + '' + '" cy="600" rx="' + f(190 * pl) + '" ry="' + f(390 * pl) + '" fill="#6b7d3c" opacity=".10" stroke="' + OLIVE + '" stroke-width="4" stroke-dasharray="14 10"/>');
  s += mama4(WX + 60, FL2, WS, t, { smile: u > 1.2 }) + check(500, 360, (u - 1.6) / 0.4) + tag("مش خطير", 490, 480, (u - 2.0) / 0.4, OLIVE, 30) + tag("مش مرض", 150, 330, (u - 3.6) / 0.4, OLIVE, 34);
  return s;
});
// 3: بس الجسم بيحس بالفرق في كذا حاجة.
shot(3, camMove([320, 560, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper();
  s += iconCard(320, 330, u / 0.35, molIcon(t), "هرمونات") + iconCard(170, 640, (u - 0.5) / 0.35, moonIcon(t), "نوم") + iconCard(470, 640, (u - 1.0) / 0.35, stressIcon(t), "توتر");
  s += callout("1", 230, 250, (u - 0.2) / 0.3) + callout("2", 80, 560, (u - 0.7) / 0.3) + callout("3", 380, 560, (u - 1.2) / 0.3);
  return s;
});
// 4: أولها الهرمونات، العلاقة بتطلّع أوكسيتوسين ودوبامين، هرمونات الراحة والسعادة.
shot(4, camMove([300, 560, 1.0], [320, 540, 1.1]), function (u, d, t) {
  var s = paper() + headSec(300, 560, 1.25, t, { glow: u > 1.0, hor: [[OXY, ease((u - 1.4) / 0.6)], [DOPA, ease((u - 2.4) / 0.6)]] });
  s += callout("1", 90, 260, u / 0.3) + label(352, 610, 520, 820, "أوكسيتوسين", OXY, ease((u - 1.5) / 0.5), 26) + label(330, 500, 500, 280, "دوبامين", "#c89b2a", ease((u - 2.5) / 0.5), 26);
  s += op(ease((u - 3.6) / 0.4), heart(130, 860, 1.2 + 0.1 * Math.sin(t * 5), OXY) + T("راحة وسعادة", 230, 940, 26, INK, 900));
  return s;
});
// 5: ولما العلاقة تغيب، الجسم بيخسر مصدر من مصادرهم… بس مش المصدر الوحيد.
shot(5, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var cut = ease((u - 0.6) / 0.6), s = paper() + headSec(320, 470, 0.95, t, { glow: 1, hor: [[OXY, 1 - 0.5 * cut], [DOPA, 1 - 0.5 * cut]] });
  var src = [[140, 880, "العلاقة"], [320, 900, "مصدر ٢"], [500, 880, "مصدر ٣"]];
  src.forEach(function (p, i) { var off = i === 0 ? cut : 0, k = pop((u - 0.1 * i) / 0.35); s += op(1 - 0.6 * off, G(p[0], p[1], k, card(-70, -40, 140, 80) + T(p[2], 0, 10, 22, INK, 900))) + op((1 - off) * k, line(p[0], p[1] - 46, 330, 620, i ? OLIVE : OXY, 3, ' stroke-dasharray="8 8"') + dotsAlong([[p[0], p[1] - 46], [330, 620]], t + i * 0.2, 3, i ? OLIVE : OXY, 6, 0.5, 1)); });
  s += crossMark(196, 846, 0.5, (u - 1.0) / 0.35) + tag("مش الوحيد", 400, 230, (u - 2.8) / 0.4, OLIVE, 34);
  return s;
});
// 6: الحضن والضحك والكلمة الحلوة بيطلّعوا نفس الأوكسيتوسين.
shot(6, camMove([320, 560, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper() + headSec(320, 430, 0.85, t, { glow: 1, hor: [[OXY, ease((u - 1.8) / 0.5)]] });
  s += iconCard(130, 830, u / 0.35, hugIcon(t), "حضن") + iconCard(320, 860, (u - 0.6) / 0.35, laughIcon(t), "ضحك") + iconCard(510, 830, (u - 1.2) / 0.35, wordsIcon(t), "كلمة حلوة");
  [130, 320, 510].forEach(function (x, i) { s += dotsAlong([[x, 720], [330, 560]], t + i * 0.3, 3, OXY, 7, 0.5, ease((u - 1.6) / 0.5)); });
  s += label(345, 465, 520, 250, "أوكسيتوسين", OXY, ease((u - 2.2) / 0.5), 26);
  return s;
});
// 7: تاني حاجة النوم، بعد العلاقة الجسم بيطلّع هرمون اسمه برولاكتين بيساعد على النوم العميق.
shot(7, camMove([320, 640, 1.0], [320, 620, 1.06]), function (u, d, t) {
  var s = bedroom(t) + lyingW(330, FL2 - 20, 1.0, t, {}) + zzz(150, 640, t, 1, BLUE) + callout("2", 80, 260, u / 0.3);
  s += inset(330, 390, 150, headSec(-20, 30, 0.55, t, { glow: 1, hor: [[PROL, ease((u - 2.2) / 0.5)]] }), (u - 1.4) / 0.4);
  s += label(370, 410, 540, 200, "برولاكتين", PROL, ease((u - 2.6) / 0.5), 26) + tag("نوم عميق", 470, 640, (u - 4.2) / 0.4, BLUE, 30);
  return s;
});
// 8: عشان كده ستات كتير بيلاحظوا إن نومهم بقى أخف.
shot(8, camMove([320, 660, 1.04], [300, 680, 1.12]), function (u, d, t) {
  var s = bedroom(t) + lyingW(330, FL2 - 20, 1.0, t, { toss: 1, open: Math.sin(t * 1.3) > 0 }) + op(0.4, zzz(150, 640, t, 1, BLUE));
  s += tag("نوم أخف", 420, 440, (u - 1.2) / 0.4, ORANGE, 34);
  return s;
});
// 9: تالت حاجة التوتر، دراسة في اسكتلندا سنة ألفين وستة لقت إن اللي علاقتهم منتظمة ضغطهم بيعلى أقل وهما متوترين.
shot(9, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper() + callout("3", 80, 240, u / 0.3) + scotMap(170, 430, 1.1, (u - 0.8) / 0.4) + T("اسكتلندا", 170, 640, 26, INK, 900) + numBox("2006", 450, 330, (u - 1.6) / 0.4, 28);
  var k = ease((u - 3.4) / 1.2);
  s += op(ease((u - 3.0) / 0.4), bpGauge(170, 820, 90, 0.3 + 0.25 * k, t, "علاقة منتظمة") + bpGauge(470, 820, 90, 0.3 + 0.55 * k, t, "من غيرها"));
  s += op(ease((u - 5.0) / 0.4), arrow(170, 960, 170, 930, OLIVE, 4, 1));
  return s;
});
// 10: أما الرغبة نفسها، فعند ستات بتقل مع الوقت، وعند ستات تانية بتزيد.
shot(10, camMove([320, 560, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var a = Math.sin(t * 1.4) * 14, s = paper() + balance(320, 760, 1.2, a, t) + heart(320, 470, 1.4 + 0.1 * Math.sin(t * 5), OXY);
  s += G(116, 300, pop((u - 1.0) / 0.4), arrow(0, -40, 0, 60, BLUE, 6, 1)) + tag("بتقل", 116, 420, (u - 1.2) / 0.4, BLUE, 30);
  s += G(524, 300, pop((u - 2.6) / 0.4), arrow(0, 60, 0, -40, ORANGE, 6, 1)) + tag("بتزيد", 524, 420, (u - 2.8) / 0.4, ORANGE, 30);
  return s;
});
// 11: ودا طبيعي، لأن رغبة الست بتتأثر بمشاعرها وظروفها أكتر من عدد الأيام.
shot(11, camMove([320, 600, 1.0], [320, 580, 1.06]), function (u, d, t) {
  var s = room2(t) + mama4(WX - 40, FL2, WS, t, { smile: 1 });
  s += bubble("مشاعر", 470, 280, (u - 1.4) / 0.4, 28) + op(ease((u - 1.6) / 0.4), heart(420, 220, 0.9, OXY));
  s += bubble("ظروف", 480, 460, (u - 2.2) / 0.4, 28);
  s += G(480, 680, pop((u - 3.4) / 0.4), card(-70, -60, 140, 120) + R(-70, -60, 140, 30, ORANGE, 2.6, 6) + T("أيام", 0, 34, 28, INK, 900)) + crossMark(480, 680, 0.9, (u - 4.0) / 0.35);
  return s;
});
// 12: طب والجسم من جوه؟ قبل سن اليأس، هرمون الإستروجين بيحافظ على الأنسجة سليمة حتى من غير علاقة.
var PX = 320, PY = 560, PS = 1.15;
shot(12, camMove([320, 560, 0.95], [330, 580, 1.05]), function (u, d, t) {
  var s = paper() + pelSec(PX, PY, PS, t, { estro: ease((u - 2.2) / 1.2), moist: 1 });
  s += tag("قبل سن اليأس", 320, 210, (u - 1.2) / 0.4, OLIVE, 30) + label(PX + 50 * PS, PY + 60 * PS, 540, 900, "إستروجين", ESTR, ease((u - 2.6) / 0.5), 26) + check(110, 900, (u - 4.6) / 0.4) + label(PX + 60 * PS, PY - 100 * PS, 520, 300, "الرحم", "#a8433f", ease((u - 0.4) / 0.5), 26);
  return s;
});
// 13: لكن بعد سن اليأس الإستروجين بيقل، والأنسجة بتبقى أرق وأنشف.
shot(13, camMove([330, 580, 1.05], [340, 620, 1.15]), function (u, d, t) {
  var k = ease((u - 0.6) / 1.6), s = paper() + pelSec(PX, PY, PS, t, { estro: 1 - 0.85 * k, thin: ease((u - 1.6) / 1.2), dry: ease((u - 2.2) / 0.6), moist: 1 - k });
  s += tag("بعد سن اليأس", 320, 210, u / 0.4, ORANGE, 30) + G(520, 330, pop((u - 0.8) / 0.4), arrow(0, -40, 0, 50, ESTR, 6, 1)) + label(PX + 30 * PS, PY + 150 * PS, 120, 880, "أرق وأنشف", ORANGE, ease((u - 2.0) / 0.5), 26);
  return s;
});
// 14: وهنا الانقطاع الطويل ممكن يخلّي الرجوع للعلاقة فيه جفاف أو وجع.
shot(14, camMove([340, 620, 1.15], [340, 620, 1.2]), function (u, d, t) {
  var s = paper() + pelSec(PX, PY, PS, t, { estro: 0.15, thin: 1, dry: 1, pain: ease((u - 2.6) / 0.4) });
  s += tag("جفاف", 150, 300, (u - 1.8) / 0.4, ORANGE, 32) + tag("وجع", 510, 300, (u - 2.8) / 0.4, ORANGE, 32);
  return s;
});
// 15: لأن العلاقة بتزوّد وصول الدم للمنطقة دي، ودا بيحافظ على مرونتها.
shot(15, camMove([340, 620, 1.2], [340, 620, 1.12]), function (u, d, t) {
  var b = ease((u - 0.6) / 0.8), s = paper() + pelSec(PX, PY, PS, t, { estro: 0.15, thin: 1 - 0.5 * ease((u - 2.4) / 1.0), dry: 1 - b, blood: b, moist: b * 0.6 });
  s += label(PX + 55 * PS, PY + 130 * PS, 540, 880, "دم", BLOOD, ease((u - 1.0) / 0.5), 28) + tag("مرونة", 320, 220, (u - 2.8) / 0.4, OLIVE, 32);
  return s;
});
// 16: والحل بسيط، مرطّب أو علاج موضعي يكتبه الدكتور.
shot(16, camMove([320, 560, 1.0], [320, 550, 1.05]), function (u, d, t) {
  var sq = 0.5 + 0.5 * Math.sin(t * 3), s = paper();
  s += G(190, 500, pop((u - 0.6) / 0.4), '<g transform="rotate(-20)">' + R(-50, -150, 100, 230, "#dfe9ee", 2.6, 16) + R(-50, -60, 100, 70, "#f8f2e4", 2, 4) + T("مرطّب", 0, -16, 22, BLUE, 900) + shape("M-26 80 L26 80 L18 " + f(110 + 4 * sq) + " L-18 " + f(110 + 4 * sq) + " Z", "#b9bcc0", false, 2.4) + '</g>');
  s += op(ease((u - 1.2) / 0.4), dropS(250, 640 + 20 * sq, 0.8, "#bfe0ee"));
  s += G(460, 520, pop((u - 1.6) / 0.4), card(-110, -150, 220, 300) + T("Rx", -60, -90, 40, ORANGE, 900) + line(-80, -40, 80, -40, PUTTY, 4) + line(-80, 0, 80, 0, PUTTY, 4) + line(-80, 40, 40, 40, PUTTY, 4) + '<path d="M-10 100 q20 -30 40 0 q20 30 50 -10" stroke="' + BLUE + '" stroke-width="3" fill="none"/>' + T("علاج موضعي", 0, 140, 22, INK, 900));
  s += check(320, 850, (u - 2.0) / 0.4) + tag("بسيط", 320, 260, (u - 0.2) / 0.4, OLIVE, 32);
  return s;
});
// 17: وعضلات قاع الحوض كمان بتضعف مع السن، وتمارين كيجل بتقوّيها.
shot(17, camMove([320, 620, 1.05], [320, 660, 1.15]), function (u, d, t) {
  var kg = u > 2.0 ? 0.5 + 0.5 * Math.sin((u - 2.0) * 3) : 0, w = 1 - ease((u - 2.4) / 1.2), s = paper() + pelSec(PX, PY, PS, t, { estro: 0.5, lift: kg, weak: 0.4 + 0.6 * ease(u / 0.8) * w, moist: 0.5 });
  s += label(PX + 20 * PS, PY + 260 * PS, 120, 960, "قاع الحوض", MUSC, ease((u - 0.3) / 0.5), 26) + tag("كيجل", 500, 960, (u - 2.0) / 0.4, OLIVE, 32);
  s += op(ease((u - 2.2) / 0.3), arrow(PX + 20 * PS, PY + 330 * PS, PX + 20 * PS, PY + (300 - kg * 40) * PS, OLIVE, 5, 1));
  return s;
});
// 18: وفيه إشاعة إن المكان بيقفل تاني لو اتساب… ودي مش حقيقية خالص.
shot(18, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + pelSec(PX, PY + 20, PS * 0.95, t, { estro: 0.6, moist: 0.6 });
  s += tag("بيقفل؟", 320, 220, u / 0.4, INK, 34) + crossMark(320, 220, 1.0, (u - 1.8) / 0.35);
  s += G(470, 360, pop((u - 2.0) / 0.3), '<g transform="rotate(-12)">' + R(-110, -40, 220, 80, "none", 0, 8) + '<rect x="-110" y="-40" width="220" height="80" rx="8" fill="none" stroke="' + ORANGE + '" stroke-width="6"/>' + T("إشاعة", 0, 16, 44, ORANGE, 900) + '</g>');
  s += tag("مش حقيقي", 320, 960, (u - 2.8) / 0.4, OLIVE, 32);
  return s;
});
// 19: والغريب إن الإغريق زمان كانوا فاكرين إن رحم الست بيلف جوه جسمها لو بعدت عن جوزها.
shot(19, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper() + '<rect x="-600" y="-600" width="1840" height="2000" fill="' + SEPIA + '" opacity=".35"/>';
  s += greek(150, 930, 1.25, t) + tag("الإغريق", 160, 270, (u - 0.4) / 0.4, ORANGE, 32);
  s += op(ease((u - 1.6) / 0.5), wander(450, 560, 0.95, t, ease((u - 2.0) / 0.5)));
  s += label(450, 600, 560, 960, "الرحم بيلف؟", ORANGE, ease((u - 2.6) / 0.5), 24);
  return s;
});
// 20: وسمّوا الحالة دي هستيريا، من كلمة هيستيرا يعني الرحم.
shot(20, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + '<rect x="-600" y="-600" width="1840" height="2000" fill="' + SEPIA + '" opacity=".35"/>';
  s += scroll(320, 420, 420, 200, u / 0.4) + op(ease((u - 0.4) / 0.4), T("هستيريا", 320, 444, 64, ORANGE, 900));
  s += op(ease((u - 1.8) / 0.4), T("ὑστέρα", 320, 640, 56, INK, 800) + T("هيستيرا", 320, 690, 26, GREY, 800)) + op(ease((u - 2.6) / 0.4), arrow(320, 720, 320, 790, INK, 4, 1));
  s += G(320, 880, pop((u - 2.8) / 0.4), shape("M-60 -30 C-76 -90 76 -90 60 -30 C50 0 20 16 0 46 C-20 16 -50 0 -60 -30 Z", "#d98c86", true, 2.6) + '<path d="M-60 -44 q-30 -14 -46 10 M60 -44 q30 -14 46 10" stroke="' + INK + '" stroke-width="3" fill="none"/>') + T("= الرحم", 470, 900, 30, INK, 900);
  return s;
});
// 21: والتشخيص دا فضل في كتب الطب النفسي لحد سنة ألف تسعمية وتمانين!
shot(21, camMove([320, 560, 1.0], [320, 540, 1.1]), function (u, d, t) {
  var s = paper() + book(320, 560, 1.3, ease((u - 2.0) / 0.8), t);
  s += op(1 - ease((u - 2.0) / 0.4), T("هستيريا", 320 - 100, 500, 30, ORANGE, 900));
  s += numBox("1980", 320, 300, (u - 2.6) / 0.4, 34) + sparkle(320, 300, t, ease((u - 2.8) / 0.4), 6, 130) + tag("!", 530, 820, (u - 3.2) / 0.3, ORANGE, 50);
  return s;
});
