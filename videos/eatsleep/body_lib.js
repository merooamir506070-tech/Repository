// ══ فيديو الأكل والنوم: راجل جديد (شعر كستنائي وشنب)، قطاع جنبي لجسمه BODY()، وجسم من قدام FRONT() ══
var CHN = "#7b4a2b", CHND = "#5a3419", GSH = "#6d9a63", GSHD = "#527a4b", NPA = "#5a6079", NPAD = "#454a60", ACID = "#c3cf3a", ACIDD = "#8f9c1e", MASH = "#d8a45c", WALLS = "#e6a795", WALLSD = "#c9786a", SALV = "#7fc0e6";
var _headR = headR, _person = person;
headR = function (o, rot) {   // الراس الجديدة: نفس الوش، شعر كستنائي مرجّع لورا وشنب
  if (o.who !== "sam") return _headR(o, rot);
  var g = _headR(Object.assign({}, o, { who: "nw", beard: 0 }), rot).replace(/<circle[^>]*r="4\.4"[^>]*\/>/g, "").split(HAIRC).join(CHND);
  var h = '<path d="M-10.6 3 C-13.8 -3 -13.6 -12 -8 -16.6 C-2 -21.4 8 -21 13.4 -14.6 C14.4 -13 14 -11.6 12.6 -11.4 C7 -13.6 2.4 -11.6 0.6 -7.6 C-0.6 -5 -3.4 -5.4 -4 -2.6 C-4.6 0 -6 3.6 -8.4 4.4 Z" fill="' + CHN + '" stroke="' + INK + '" stroke-width="1.3" stroke-linejoin="round"/><path d="M11 -15 C5 -18.6 -4 -17 -8.6 -10 M7 -14.6 C2 -15.6 -4 -12.6 -6.6 -6" stroke="' + CHND + '" stroke-width="1.1" fill="none" stroke-linecap="round"/>';
  h += '<path d="M8.6 5.6 C10 4 12.4 3.8 14.2 5.4 C13.6 6.8 10.6 7 8.6 5.6 Z" fill="' + CHN + '" stroke="' + INK + '" stroke-width=".7"/>';
  return g.slice(0, -4) + h + "</g>";
};
person = function (x, y, s, P, o) {
  if (!o || o.who !== "sam") return _person(x, y, s, P, o);
  return _person(x, y, s, P, Object.assign({ belly: 0.55, belt: 0 }, o)).split(SHIRT).join(GSH).split("#44698c").join(GSHD).split(PANTS).join(NPA).split("#333e4e").join(NPAD);
};
function SAM(o) { return Object.assign({ who: "sam" }, o || {}); }
function thin(s, k) { return s.replace(/stroke-width="([\d.]+)"/g, function (a, v) { return 'stroke-width="' + (v * k).toFixed(2) + '"'; }); }   // خطوط أرفع لما الرسمة تكبر
function dense(P, n) { var o = [], i, j; n = n || 8; for (i = 0; i < P.length - 1; i++) { var a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (j = 0; j < n; j++) { var t = j / n, t2 = t * t, t3 = t2 * t; o.push([0, 1].map(function (q) { return 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t3); })); } } o.push(P[P.length - 1]); return o; }
function part_(P, a, b) { var o = [], i; for (i = 0; i <= 24; i++) o.push(along(P, lerp(a, b, i / 24))); return o; }
// قطعة أكل صغيرة
function bit(i, x, y, s, r) { return G(x, y, s, [circle(0, 0, 11, "#b5763a", false, 2), R(-10, -7, 20, 14, "#f0d9a0", 2, 4), shape("M-11 6 L0 -11 L11 6 Z", "#7fa04a", false, 2), circle(0, 0, 9, "#d8583c", false, 2), E(0, 0, 13, 7, "#f3e7c4", 2)][i % 5], r); }

// ── المعدة: مسار + سائل سطحه دايمًا أفقي مهما الجسم لف. o: lv (بُعد السطح عن النص، سالب = أملى)، rot، food، acid، sq (عصر)، t
function STOMA(path, cx, cy, t, o) {
  var rot = o.rot || 0, lv = o.lv == null ? -30 : o.lv, col = mix(MASH, ACID, o.acid == null ? 0.45 : o.acid), g = "", i, w = "M-260 " + f(lv);
  for (i = 0; i < 13; i++) w += " q10 " + f((i % 2 ? 1 : -1) * (4 + 2 * Math.sin(t * 3))) + " 20 0 t20 0"; w += " V320 H-260 Z";
  var liq = '<path d="' + w + '" fill="' + col + '" stroke="' + ACIDD + '" stroke-width="2.4" transform="translate(' + f(8 * Math.sin(t * 2)) + ' 0)"/>', n = Math.round(22 * (o.food == null ? 1 : o.food));
  for (i = 0; i < n; i++) { var x = (hash(i) - 0.5) * 210 + 9 * Math.sin(t * 1.7 + i * 2), y = lv + 16 + hash(i + 40) * (104 - lv) + 7 * Math.cos(t * 2.1 + i); liq += bit(i, x, y, 0.95 - 0.25 * hash(i + 9), i * 50 + t * 24 * (i % 2 ? 1 : -1)); }
  for (i = 0; i < 9; i++) { var p = wrap(t * 0.5 + hash(i + 5), 0, 1); liq += op((1 - p) * 0.9, circle((hash(i + 60) - 0.5) * 190, lerp(100, lv, p), 3 + 4 * hash(i), "#eef2a0", false, 1.3)); }
  g += '<path d="' + path + '" fill="' + WALLS + '" stroke="' + INK + '" stroke-width="30" stroke-linejoin="round"/><path d="' + path + '" fill="none" stroke="' + WALLS + '" stroke-width="24" stroke-linejoin="round"/><path d="' + path + '" fill="none" stroke="' + WALLSD + '" stroke-width="5" stroke-linejoin="round"/>';
  g += clipD(path, '<rect x="-400" y="-400" width="800" height="800" fill="#f7dccf"/>' + '<g transform="translate(' + cx + ' ' + cy + ') rotate(' + f(-rot) + ')">' + liq + '</g>') + '<path d="' + path + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  if (o.sq) { var k = o.sq * (1 + 0.035 * Math.sin(t * 6)); g = '<g transform="translate(' + cx + ' ' + cy + ') scale(' + f3(1 - 0.05 * k + 0.05 * k * Math.sin(t * 6)) + ' ' + f3(1 - 0.05 * k * Math.sin(t * 6)) + ') translate(' + -cx + ' ' + -cy + ')">' + g + '</g>'; }
  return g;
}
function f3(v) { return v.toFixed(4); }
// العضلة البوابة عند (0,0) والمريء رأسي: op 0 مقفولة .. 1 مفتوحة
function GATE(x, y, op_, t, hot) {
  var d = 14 + 12 * op_, g = hot ? '<circle r="' + f(62 + 6 * Math.sin(t * 7)) + '" fill="url(#glowO)" opacity="' + f(hot) + '"/>' : "";
  [-1, 1].forEach(function (s) { g += E(s * d, 0, 14, 25, "#c4503f", 2.6) + P_("M" + f(s * (d - 6)) + " -14 q" + 3 * s + " 14 0 28 M" + f(s * d) + " -18 q" + 4 * s + " 18 0 36 M" + f(s * (d + 6)) + " -14 q" + 4 * s + " 14 0 28", "#e99a8a", 1.9); });
  return G(x, y, 1, g);
}

// ══ القطاع الجنبي للجسم: واقف وشه لليمين، والأصل (0,0) عند البوابة. rot = -90 نايم على ضهره والراس شمال ══
var TOR = "M-58 -352 C-104 -334 -132 -280 -138 -196 C-142 -110 -126 -50 -122 30 C-118 110 -132 170 -128 262 L132 262 C142 210 158 160 158 100 C158 30 136 -30 128 -90 C126 -170 124 -250 96 -304 C82 -332 62 -348 40 -352 Z";
var CUTW = "M-46 -330 C-86 -312 -110 -264 -115 -190 C-119 -110 -103 -50 -99 30 C-96 100 -106 160 -104 226 L110 226 C120 190 134 150 134 100 C134 34 113 -26 105 -86 C103 -166 101 -240 76 -290 C66 -310 50 -326 30 -330 Z";
var ESOB = dense([[84, -430], [44, -432], [8, -420], [-12, -386], [-22, -330], [-34, -230], [-32, -120], [-28, -8]]);
var STB = "M-45 4 C-48 26 -62 40 -58 80 C-52 142 -14 186 34 190 C96 194 128 142 124 76 C120 10 82 -30 30 -24 C6 -20 -8 -10 -12 4 Z", STC_ = [35, 82];
function bigHead(o) { return G(8, -468, 6.3, thin(headR(Object.assign({ who: "sam" }, o), o.hr || 0), 0.4)); }
// o: rot, lv, food, acid, sq, gate, reflux (0..1 الحمض طالع في المريء), bolus (0..1 لقمة نازلة), spit (عدد نقط الريق), eyes, mouth, burn, hotG, noFluid
function HRT() { return P_("M-14 -26 V-62", INK, 15) + P_("M-14 -26 V-62", "#6f8fbf", 10.5) + P_("M4 -24 C0 -62 32 -66 36 -38", INK, 17) + P_("M4 -24 C0 -62 32 -66 36 -38", "#d8604f", 12) + shape("M-32 -10 C-36 -34 -10 -40 4 -30 C22 -40 44 -26 42 -2 C40 22 26 42 14 50 C-8 40 -28 18 -32 -10 Z", "#c4473d", true, 2.6) + P_("M2 -26 C10 -4 8 18 16 44 M8 0 q12 4 22 -4", "#8f2f29", 2.6); }
function BODY(x, y, s, t, o) {
  o = o || {}; var rot = o.rot || 0, br = Math.sin(t * 1.6) * 2, g = "", i, P, inn = "";
  g += shape("M-126 250 C-134 380 -120 560 -100 1500 L64 1500 C96 600 134 420 134 250 Z", NPA, true, 3.4) + P_("M10 330 C6 500 -4 700 -10 900", NPAD, 3);
  g += '<path d="M-58 -424 C-52 -390 -56 -360 -70 -336 L52 -336 C44 -356 40 -374 44 -400 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="3"/>';
  if (o.arm) g += limb2([62, -268], [170, -120], [186, 24], 62, 50, 38, GSHD) + G(186, 30, 3.7, thin(handR([0, 0], 88, SKINB), 0.55));
  g += bigHead({ eyes: o.eyes, mouth: o.mouth, hr: o.hr });
  g += shape(TOR, GSH, true, 3.6) + P_("M-60 -350 C-30 -334 14 -334 42 -350", GSHD, 9);
  // جوه الجسم
  inn += '<rect x="-300" y="-500" width="700" height="1000" fill="#f8dcc8"/><rect x="-300" y="-500" width="700" height="1000" fill="url(#hatch)" opacity=".35"/>';
  for (i = 0; i < 13; i++) inn += R(-100 + 5 * Math.sin(i * 0.5), -326 + i * 44, 30, 33, "#f6eed8", 2.2, 6) + R(-97 + 5 * Math.sin(i * 0.5), -292 + i * 44, 24, 9, "#a9c4c8", 1.4, 3);
  inn += shape("M22 -322 C74 -300 100 -220 98 -110 C98 -76 70 -60 26 -54 C2 -52 -6 -70 -4 -100 C-2 -180 -8 -300 22 -322 Z", "#eeb3ab", true, 2.6) + P_("M20 -270 C34 -220 36 -150 62 -110 M34 -200 q20 4 32 -14 M42 -150 q-16 10 -20 34", "#d28f88", 3);
  inn += G(48, -128, 1 + 0.04 * Math.sin(t * 7), HRT());
  inn += '<path d="M-110 24 C-90 -30 -60 -42 -28 -44 C30 -60 96 -44 118 0" stroke="' + INK + '" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M-110 24 C-90 -30 -60 -42 -28 -44 C30 -60 96 -44 118 0" stroke="#c65a4e" stroke-width="8" fill="none" stroke-linecap="round"/>';
  for (i = 0; i < 3; i++) inn += gutT([[-70, 196 + i * 26], [-20, 208 + i * 26], [50, 204 + i * 26], [118, 196 + i * 26]], 20, GUTC);
  inn += gutT([[24, 186], [-30, 196], [-64, 176], [-74, 204], [-40, 226]], 22, GUTC);
  g += clipD(CUTW, inn) + '<path d="' + CUTW + '" fill="none" stroke="' + INK + '" stroke-width="8"/><path d="' + CUTW + '" fill="none" stroke="#fbf4e4" stroke-width="4"/>';
  // المريء
  if (o.burn) g += '<ellipse cx="-20" cy="-190" rx="' + f(120 + 8 * Math.sin(t * 8)) + '" ry="190" fill="url(#zR)" opacity="' + f(clamp(o.burn) * 0.9) + '"/>';
  g += tube(ESOB, 34, WALLS) + P_(smooth(ESOB), WALLSD, 21) + P_(smooth(ESOB), "#f7dccf", 16);
  g += STOMA(STB, STC_[0], STC_[1], t, { rot: rot, lv: o.lv, food: o.food, acid: o.acid, sq: o.sq });
  var go = o.gate || 0;
  g += '<path d="M-28 -26 V20" stroke="#f7dccf" stroke-width="22" stroke-linecap="round"/>';
  if (o.reflux > 0) {
    P = part_(ESOB, 1, lerp(1, 0.16, clamp(o.reflux))); g += P_(poly(P), ACIDD, 15.5) + P_(poly(P), ACID, 12);
    for (i = 0; i < 12; i++) { var p = wrap((o.still ? 0.12 : 0.6) * t + i / 12, 0, 1), q = along(P, p); g += circle(q[0] + 3 * Math.sin(i * 4 + t * 4), q[1], 2.6 + (i % 3), "#f0f3a0", false, 1); }
    q = P[P.length - 1]; g += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + f(26 + 4 * Math.sin(t * 9)) + '" fill="url(#zG)"/>' + circle(q[0], q[1], 8.5, ACID, false, 2);
  }
  if (o.spit) for (i = 0; i < o.spit; i++) { p = wrap(t * (o.sps || 0.42) + i / o.spit, 0, 1); q = along(ESOB, p); g += op(Math.min(1, p * 8, (1 - p) * 8), dropZ(q[0], q[1], 0.46, SALV)); }
  if (o.bolus != null && o.bolus >= 0 && o.bolus <= 1) { q = along(ESOB, o.bolus); g += circle(q[0], q[1], 15, "#c98a45", true, 2.6) + circle(q[0] - 4, q[1] - 4, 4, "#f0d9a0", false, 0); }
  g += GATE(-28, -20, go, t, o.hotG);
  if (o.over) g += o.over;
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot) + ') scale(' + f3(s) + ')">' + g + '</g>';
}
function BP2(x, y, s, rot, p) { var a = rot * Math.PI / 180; return [x + s * (p[0] * Math.cos(a) - p[1] * Math.sin(a)), y + s * (p[0] * Math.sin(a) + p[1] * Math.cos(a))]; }

// ══ نفس الراجل من قدام، والأصل عند البوابة. rot = 90 نايم على جنبه الشمال والراس يمين ══
var STF = "M-9 4 C-6 34 16 52 6 92 C-4 122 -44 126 -78 120 L-78 156 C-34 178 62 190 114 134 C160 84 166 -20 122 -62 C86 -94 34 -70 24 -14 L23 4 Z";
var ESOF = dense([[0, -372], [0, -300], [3, -200], [7, -100], [7, -6]]);
var TOF = "M-46 -330 C-110 -318 -168 -304 -178 -250 C-170 -160 -150 -80 -146 0 C-142 90 -152 170 -150 262 L150 262 C152 170 142 90 146 0 C150 -80 170 -160 178 -250 C168 -304 110 -318 46 -330 Z";
var CUTF = "M-38 -304 C-90 -294 -132 -276 -138 -236 C-134 -150 -122 -80 -118 0 C-114 90 -120 160 -118 226 L124 226 C128 160 134 90 136 0 C138 -80 146 -150 146 -236 C132 -276 90 -294 38 -304 Z";
function FRONT(x, y, s, t, o) {
  o = o || {}; var rot = o.rot || 0, g = "", inn = "", i, sm = o.smile == null ? 1 : o.smile;
  g += shape("M-148 250 C-150 420 -120 700 -110 1500 L110 1500 C120 700 150 420 148 250 Z", NPA, true, 3.4) + P_("M0 330 V1200", NPAD, 4);
  g += '<path d="M-40 -390 C-38 -350 -44 -336 -62 -322 C-20 -300 20 -300 62 -322 C44 -336 38 -350 40 -390 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="3"/>';
  g += shape(TOF, GSH, true, 3.6);
  inn += '<rect x="-300" y="-500" width="700" height="1000" fill="#f8dcc8"/><rect x="-300" y="-500" width="700" height="1000" fill="url(#hatch)" opacity=".35"/>';
  [-1, 1].forEach(function (d) { inn += shape("M" + 22 * d + " -270 C" + 70 * d + " -300 " + 124 * d + " -220 " + 128 * d + " -110 C" + 126 * d + " -72 " + 80 * d + " -66 " + 34 * d + " -76 C" + 18 * d + " -120 " + 20 * d + " -220 " + 22 * d + " -270 Z", "#eeb3ab", true, 2.6); });
  inn += G(36, -136, 1 + 0.04 * Math.sin(t * 7), HRT());
  inn += '<path d="M-124 -26 C-90 -76 -30 -66 6 -48 C50 -80 110 -86 142 -40" stroke="' + INK + '" stroke-width="13" fill="none"/><path d="M-124 -26 C-90 -76 -30 -66 6 -48 C50 -80 110 -86 142 -40" stroke="#c65a4e" stroke-width="8" fill="none"/>';
  inn += shape("M-118 -14 C-90 -62 -30 -52 -8 -34 C-6 0 -40 40 -116 76 Z", LIVC, true, 2.8);
  for (i = 0; i < 2; i++) inn += gutT([[-90, 190 + i * 26], [-20, 204 + i * 26], [40, 196 + i * 26], [110, 204 + i * 26]], 21, GUTC);
  inn += gutT([[-78, 138], [-100, 160], [-90, 190]], 24, GUTC);
  g += clipD(CUTF, inn) + '<path d="' + CUTF + '" fill="none" stroke="' + INK + '" stroke-width="8"/><path d="' + CUTF + '" fill="none" stroke="#fbf4e4" stroke-width="4"/>';
  g += tube(ESOF, 32, WALLS) + P_(smooth(ESOF), WALLSD, 20) + P_(smooth(ESOF), "#f7dccf", 15);
  g += STOMA(STF, 60, 40, t, { rot: rot, lv: o.lv == null ? 6 : o.lv, food: o.food, acid: o.acid }) + '<path d="M7 -24 V18" stroke="#f7dccf" stroke-width="21" stroke-linecap="round"/>' + GATE(7, -18, 0, t, 0);
  // الراس من قدام
  var H = shape("M-72 -474 C-76 -424 -52 -376 0 -372 C52 -376 76 -424 72 -474 C72 -530 -72 -530 -72 -474 Z", SKINB, false, 3.4);
  H = E(-74, -462, 13, 21, SKINB, 3) + E(74, -462, 13, 21, SKINB, 3) + H + shape("M-78 -470 C-92 -540 -50 -584 6 -582 C64 -582 92 -536 78 -470 C70 -490 66 -508 52 -522 C20 -510 -20 -512 -44 -526 C-60 -512 -70 -492 -78 -470 Z", CHN, false, 3.2) + P_("M-40 -530 C-20 -556 20 -562 48 -528 M-60 -520 C-50 -556 -10 -574 26 -570", CHND, 3.4);
  var bl = o.eyes ? 1 : 0;
  [-1, 1].forEach(function (d) { H += P_("M" + (18 * d) + " -486 q" + (14 * d) + " -10 " + (30 * d) + " -2", CHND, 5.4); H += bl ? E(33 * d, -466, 12, 8, "#fff", 2.2) + circle(33 * d, -466, 5, "#3a2a20", false, 0) : P_("M" + (20 * d) + " -466 q" + (13 * d) + " 10 " + (27 * d) + " 0", INK, 3.4); H += E(44 * d, -434, 12, 7, "#f0a08e", 0, ' opacity=".6"'); });
  H += P_("M-2 -462 C-6 -446 -12 -440 -6 -434 q6 4 12 0", INK, 2.8) + shape("M0 -424 C-10 -430 -28 -426 -34 -414 C-20 -412 -8 -412 0 -416 C8 -412 20 -412 34 -414 C28 -426 10 -430 0 -424 Z", CHN, false, 2.2) + P_("M-15 -404 q15 " + f(14 * sm) + " 30 0", "#9a4a3a", 3.6);
  g += H;
  // الدراع اللي تحت: متني والإيد تحت الخد
  if (o.arm !== 0) g += limb2([-152, -258], [-182, -92], [-150, 66], 56, 47, 38, GSH) + G(-150, 72, 3.6, thin(handR([0, 0], 80, SKINB), 0.55)) + limb2([148, -270], [152, -392], [98, -452], 52, 44, 36, GSH) + G(92, -458, 2.9, thin(handR([0, 0], 222, SKINB), 0.55));
  if (o.over) g += o.over;
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot) + ') scale(' + f3(s) + (o.sy != null ? ' ' + f3(s) : '') + ')">' + g + '</g>';
}
// خلفية ليل وسرير كبير: Y سطح المرتبة، px مكان المخدة
function nightBed(t, Y, px, o) {
  o = o || {}; var s = zDefs() + '<rect x="-700" y="-700" width="2040" height="2600" fill="' + (o.wall || NW) + '"/>', i;
  for (i = 0; i < 16; i++) s += line(-700 + i * 130, -700, -700 + i * 130, 1200, "#fff", 2, ' opacity=".05"');
  if (o.win !== 0) s += skyWin(o.wx == null ? 390 : o.wx, 176, 170, 170, t, 0);
  s += R(-700, Y, 2040, 120, "#e9e4d6", 3.2, 10) + P_("M-700 " + (Y + 40) + " H1340", "#cfc8b4", 3) + R(-700, Y + 120, 2040, 90, "#8c6a4a", 3.2) + '<rect x="-700" y="' + (Y + 120) + '" width="2040" height="90" fill="url(#hatch)"/>' + R(-700, Y + 210, 2040, 900, NF, 0) + '<rect x="-700" y="' + (Y + 210) + '" width="2040" height="900" fill="url(#hatch)"/>';
  if (px != null) s += PILL(px, Y, o.pw || 200, o.ph || 66);
  return s;
}
function PILL(x, Y, w, h) { return shape("M" + f(x - w / 2) + " " + (Y + 3) + " C" + f(x - w * 0.6) + " " + f(Y - h * 0.8) + " " + f(x - w * 0.42) + " " + f(Y - h * 1.1) + " " + f(x) + " " + f(Y - h) + " C" + f(x + w * 0.42) + " " + f(Y - h * 1.1) + " " + f(x + w * 0.6) + " " + f(Y - h * 0.8) + " " + f(x + w / 2) + " " + (Y + 3) + " Z", "#f4efe0", true, 3) + P_("M" + f(x - w * 0.36) + " " + f(Y - h * 0.4) + " q14 10 34 8", "#c9c2ae", 3); }
function dayBg(col) { return roomZ(0, col); }
// ساعة بعقربين حقيقيين. h بالساعات
function clk(x, y, r, h, col) { var s = circle(x + 4, y + 5, r, INK, false, 0) + circle(x, y, r, "#fbf6e8", false, r * 0.07) + circle(x, y, r * 0.88, "none", false, 1.6), i, a; for (i = 0; i < 12; i++) { a = i / 12 * 6.283; s += line(x + Math.cos(a) * r * 0.74, y + Math.sin(a) * r * 0.74, x + Math.cos(a) * r * 0.84, y + Math.sin(a) * r * 0.84, INK, i % 3 ? 2 : 4.4); } a = h / 12 * 6.283 - 1.5708; s += line(x, y, x + Math.cos(a) * r * 0.45, y + Math.sin(a) * r * 0.45, col || ORANGE, r * 0.11); a = h * 6.283 - 1.5708; return s + line(x, y, x + Math.cos(a) * r * 0.68, y + Math.sin(a) * r * 0.68, INK, r * 0.07) + circle(x, y, r * 0.09, INK, false, 0); }
function okB(x, y, k) { return check(x, y, k); }
function xB(x, y, s, k) { k = pop(k); return k <= 0 ? "" : G(x, y, k * s, circle(0, 0, 46, ORANGE, false, 3) + P_("M-17 -17 L17 17 M17 -17 L-17 17", "#fff", 10)); }
function feast(x, y, t, eat) { return plateS(x, y, 150, chick(x - 60, y - 34, 0.78, 0) + (eat ? "" : chick(x + 58, y - 34, 0.78, 170)) + fries(x, y - 64, 0.7)) + steam(x, y - 130, t, 1); }
