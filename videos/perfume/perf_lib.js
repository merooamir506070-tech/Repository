// ══ فيديو البرفان: رسومات جديدة ══
KNIT = "#a8434f"; KNITD = "#86333d"; CURLH = "#2b2422"; CURLL = "#5f5049";
var GOLD = "#edb63a", GOLDD = "#b67a18", ALC = "#8ec3df", AMB = "#e2953a", WALLP = "#e9dcc0", CREAMC = "#f8f2e4";
function wall(c) { return defsN() + defsS() + bgCol(c || WALLP) + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".25"/>'; }
function disc(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (c || "#f7efdb") + '"/>'; }
// جزيء عطر
function mol(x, y, r, o_, c) { return o_ <= 0 ? "" : '<g opacity="' + f2(clamp(o_)) + '"><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + (c || GOLD) + '" stroke="' + INK + '" stroke-width="' + f(Math.min(2.4, r * 0.3)) + '"/><circle cx="' + f(x - r * 0.3) + '" cy="' + f(y - r * 0.35) + '" r="' + f(r * 0.28) + '" fill="#fff6d8"/></g>'; }
function f2(v) { return (+v).toFixed(2); }
// سحابة عطر ماشية على مسار: الانتشار بيزيد مع الطريق. o: n, sp, w0, w1 (عرض البداية والنهاية), r, k, c, seed
function scent(t, P, o) {
  o = o || {}; var n = o.n || 40, g = "", i, w0 = o.w0 == null ? 8 : o.w0, w1 = o.w1 == null ? 110 : o.w1, k = o.k == null ? 1 : o.k, s = o.seed || 0; if (k <= 0) return "";
  for (i = 0; i < n; i++) { var p = wrap(t * (o.sp || 0.22) + hash(i + s) , 0, 1), q = along(P, p), e = along(P, Math.min(1, p + 0.02)), b = along(P, Math.max(0, p - 0.02)), dx = e[0] - b[0], dy = e[1] - b[1], L = Math.hypot(dx, dy) || 1, d = (hash(i * 3 + 1 + s) - 0.5) * 2 * lerp(w0, w1, p) + 9 * Math.sin(t * 2 + i); g += mol(q[0] - dy / L * d, q[1] + dx / L * d, (o.r || 7) * (0.55 + 0.7 * hash(i * 5 + s)), k * Math.min(1, p * 9) * Math.min(1, (1 - p) * 3.2), o.c); }
  return g;
}
// سحابة ثابتة حوالين نقطة
function cloudM(t, x, y, rx, ry, n, r, k, s) { var g = "", i; s = s || 0; if (k <= 0) return ""; for (i = 0; i < n; i++) { var a = hash(i + s) * 6.283 + t * 0.25 * (i % 2 ? 1 : -1), q = Math.sqrt(hash(i * 7 + 2 + s)); g += mol(x + Math.cos(a) * rx * q + 5 * Math.sin(t * 2 + i), y + Math.sin(a) * ry * q + 5 * Math.cos(t * 1.7 + i), r * (0.5 + 0.8 * hash(i * 3 + s)), k * (1.1 - 0.6 * q)); } return g; }
function haze(x, y, rx, ry, k) { return k <= 0 ? "" : '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="url(#gY)" opacity="' + f2(k) + '"/>'; }
// رذاذ: مخروط من (0,0) ناحية الشمال
function mist(x, y, rot, L, W, t, k, col) { if (k <= 0) return ""; var g = '<path d="M0 0 L' + -L + ' ' + -W + ' Q' + (-L * 1.12) + ' 0 ' + -L + ' ' + W + ' Z" fill="' + (col || "#fff7dc") + '" opacity=".6"/>', i; for (i = 0; i < 46; i++) { var p = wrap(t * 2.2 + hash(i), 0, 1), d = (hash(i * 3 + 5) - 0.5) * 2 * W * p * 0.95; g += mol(-L * p, d, 3 + 5 * p * hash(i + 9), Math.min(1, 1.3 - p * 0.7), i % 3 ? GOLD : ALC); } return op(k, G(x, y, 1, g, rot)); }
// إزازة برفان: البخاخ عند (0,0) بيرش شمال
function botP(x, y, s, rot, lv, press) {
  var pr = 9 * (press || 0), g = R(-8, -18 + pr, 50, 34, "#d9a441", 3.6, 7) + R(-13, -5 + pr, 8, 9, INK, 0, 2) + P_("M0 " + f(-9 + pr) + " H34", "#fbe2a0", 5) + R(6, 14 + pr, 22, 22 - pr, "#b9822c", 3, 2) + R(-8, 34, 50, 18, "#d9a441", 3.6, 4);
  g += shape("M-50 52 H84 C98 52 104 60 104 74 V236 C104 250 96 258 82 258 H-48 C-62 258 -70 250 -70 236 V74 C-70 60 -64 52 -50 52 Z", "#eaf2f2", false, 4.4);
  var y0 = lerp(238, 78, lv == null ? 0.8 : lv);
  g += '<path d="M-56 ' + f(y0) + ' H90 V234 C90 241 87 244 80 244 H-46 C-53 244 -56 241 -56 234 Z" fill="' + AMB + '"/><path d="M-56 ' + f(y0) + ' H90" stroke="#b56a1c" stroke-width="3"/><path d="M-56 ' + f(y0) + ' H90 V234 C90 241 87 244 80 244 H-46 C-53 244 -56 241 -56 234 Z" fill="url(#hatch)" opacity=".5"/>';
  g += P_("M17 52 V230", "#fff", 3, ' opacity=".6"') + R(-30, 128, 94, 62, CREAMC, 3, 6) + P_("M-14 150 H48 M-4 168 H38", GOLDD, 5) + P_("M-54 82 V206", "#fff", 7, ' opacity=".85"');
  return G(x, y, s, g, rot);
}
// إيد ماسكة الإزازة: السبابة على الزرار، والدراع نازل
function handBot(x, y, s, rot, press, col) {
  var pr = 9 * (press || 0), back = shape("M70 330 C96 420 150 560 210 760 L420 700 C340 520 250 380 176 260 Z", col || KNIT, true, 4.4) + shape("M58 250 C70 330 90 380 118 430 L244 366 C214 320 190 262 172 196 Z", SK1, false, 4.2);
  var pal = shape("M100 70 C150 66 184 120 186 200 C186 262 150 300 96 292 C80 220 84 130 100 70 Z", SK1, false, 4.2);
  var idx = P_("M120 96 C112 30 70 -12 26 " + f(-22 + pr), INK, 48) + P_("M120 96 C112 30 70 -12 26 " + f(-22 + pr), SK1, 40) + P_("M12 " + f(-26 + pr) + " q8 -8 18 -6", "#fbe0d2", 11);
  var fg = ""; [96, 142, 188, 230].slice(0, 3).forEach(function (q, i) { fg += P_("M130 " + (q + 14) + " C70 " + (q + 12) + " 10 " + (q + 8) + " -36 " + (q + 12), INK, 48) + P_("M130 " + (q + 14) + " C70 " + (q + 12) + " 10 " + (q + 8) + " -36 " + (q + 12), SK1, 40) + P_("M-50 " + (q + 6) + " q-4 8 2 14", "#fbe0d2", 10) + P_("M40 " + (q - 2) + " q6 12 0 22", SK3, 3); });
  return G(x, y, s, back + pal, rot) + botP(x, y, s, rot, 0.8, press) + G(x, y, s, fg + idx, rot);
}
// راجل من قدام: راس + رقبة طويلة + تيشيرت بياقة واطية. o: mood, look, heat, inn (رسم على الجلد)، win (شباك شفاف على الصدر)، shirtOp
function bustM(x, y, s, t, o) {
  o = o || {}; var g = "", bd = "M-74 226 C-150 262 -262 272 -312 392 C-340 470 -352 700 -360 1200 H360 C352 700 340 470 312 392 C262 272 150 262 74 226 Z";
  g += shape("M-66 110 C-62 190 -70 226 -150 254 C-90 330 90 330 150 254 C70 226 62 190 66 110 Z", SK1, false, 3.8) + '<path d="M-64 150 C-34 214 40 214 64 150 L64 182 C36 236 -36 236 -66 182 Z" fill="' + SK2 + '" opacity=".75"/>' + P_("M-40 214 C-30 250 -16 270 -6 280 M40 214 C30 250 16 270 6 280", SK2, 5);
  g += (o.skin || "");
  var sh = shape(bd, KNIT, true, 3.8) + shape("M-112 240 C-70 330 70 330 112 240 C70 226 66 220 62 204 C40 262 -40 262 -62 204 C-66 220 -70 226 -112 240 Z", SK1, false, 0);
  // التيشيرت بفتحة الرقبة
  sh = '<path fill-rule="evenodd" d="' + bd + ' M-100 238 C-66 338 66 338 100 238 L74 222 H-74 Z" fill="' + KNIT + '" stroke="' + INK + '" stroke-width="3.8" stroke-linejoin="round"/>' + P_("M-104 238 C-68 344 68 344 104 238", INK, 24) + P_("M-104 238 C-68 344 68 344 104 238", KNITD, 17) + P_("M-232 470 C-218 560 -226 700 -236 900 M232 470 C218 560 226 700 236 900", KNITD, 5) + P_("M-150 420 q40 24 90 18 M150 460 q-36 30 -84 26", KNITD, 4);
  if (o.win) sh = '<g opacity="' + f2(1 - 0.78 * o.win) + '">' + sh + '</g>' + P_("M-104 238 C-68 344 68 344 104 238", KNITD, 6);
  if (o.win) g += shape("M-150 250 C-262 272 -300 340 -312 392 L-250 1200 H250 L312 392 C300 340 262 272 150 250 C90 322 -90 322 -150 250 Z", SK1, false, 0) + P_("M-150 480 C-90 530 -30 520 0 486 C30 520 90 530 150 480 M0 330 V480", SK2, 5);
  g += (o.under || "") + sh + G(0, 0, 1, headM(t, o));
  return G(x, y, s, g + (o.over || ""));
}
// جسم كامل من قدام
function bodyP(x, y, s, t, o) {
  o = o || {}; var g = "", SW = 3 * Math.sin(t * 1.6);
  g += shape("M-74 330 L-86 610 H-22 L0 390 L22 610 H86 L74 330 Z", "#5d6672", true, 4) + shape("M-92 606 H-20 V634 H-110 C-112 616 -104 608 -92 606 Z", "#3a3433", false, 4) + shape("M92 606 H20 V634 H110 C112 616 104 608 92 606 Z", "#3a3433", false, 4);
  [-1, 1].forEach(function (z) {
    var a = "M" + z * 98 + " 120 L" + z * 138 + " 236 L" + z * (150 + SW) + " 350"; g += P_(a, INK, 46) + P_(a, SK1, 38) + G(z * (152 + SW), 366, 1, circle(0, 6, 24, SK1, false, 3.6) + P_("M" + z * -14 + " 14 q" + z * -10 + " 14 " + z * -2 + " 24", SK1, 12) + P_("M-6 20 v14 M6 20 v14", SK3, 3));
    g += P_("M" + z * 92 + " 108 L" + z * 126 + " 200", INK, 62) + P_("M" + z * 92 + " 108 L" + z * 126 + " 200", KNIT, 54);
  });
  g += shape("M-26 40 V84 C-60 92 -98 92 -112 122 L-82 230 L-80 344 H80 L82 230 L112 122 C98 92 60 92 26 84 V40 Z", KNIT, true, 4) + shape("M-24 30 V84 C-34 90 -40 90 -44 90 C-24 122 24 122 44 90 C40 90 34 90 24 84 V30 Z", SK1, false, 3.4);
  g += G(0, -18, 0.42, headM(t, o)); return G(x, y, s, g + (o.over || ""));
}
var SPT = { neck: [0, 82], chest: [0, 168], elL: [-138, 236], elR: [138, 236], wrL: [-150, 336], wrR: [150, 336] };
function spot(x, y, r, t, k, n) { if (k <= 0) return ""; var p = 0.85 + 0.15 * Math.sin(t * 5 + x); return op(k, haze(x, y, r * 2.4 * p, r * 2.4 * p, 1) + circle(x, y, r * p, GOLD, false, 3.4) + (n ? T(n, x, y + r * 0.42, r * 1.2, INK, 900) : circle(x, y, r * 0.4, "#fff6d8", false, 0))); }
function lab(text, x, y, k, col, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 38; var w = text.length * sz * 0.7 + 44, h = sz * 1.6; return G(x, y, k, R(-w / 2 + 5, -h / 2 + 6, w, h, INK, 0, 12) + R(-w / 2, -h / 2, w, h, CREAMC, 3, 12) + T(text, 0, sz * 0.36, sz, col || INK, 900)); }
// ترمومتر
function thermP(x, y, s, k) { var h = 170 * k; return G(x, y, s, P_("M0 -190 V0", INK, 50) + circle(0, 26, 40, INK, false, 0) + P_("M0 -190 V0", CREAMC, 41) + circle(0, 26, 35, CREAMC, false, 0) + circle(0, 26, 25, "#d8392e", false, 0) + P_("M0 14 V" + f(-h), "#d8392e", 18) + [0, 1, 2, 3, 4].map(function (i) { return line(26, -20 - i * 38, 42, -20 - i * 38, INK, 4); }).join("")); }
// موجات حرارة طالعة
function heatW(x, y, w, h, t, k, n) { if (k <= 0) return ""; var g = "", i; n = n || 5; for (i = 0; i < n; i++) { var xx = x - w / 2 + w * (i + 0.5) / n, q = wrap(t * 0.5 + hash(i), 0, 1), yy = y - h * 0.5 * q, d = "M" + f(xx) + " " + f(yy) + " c-22 " + f(-h * 0.12) + " 22 " + f(-h * 0.2) + " 0 " + f(-h * 0.32) + " s22 " + f(-h * 0.2) + " 0 " + f(-h * 0.32); g += op(k * Math.sin(q * 3.14), P_(d, "#e8622e", 9)); } return g; }
// قطاع الجلد وعليه زيت العطر. o: warm, alc (الكحول بيطير)، oil، rise
function skinP(t, o) {
  o = o || {}; var g = secP(t, { red: 0.55 * (o.warm || 0), wide: 0.5 * (o.warm || 0) }), i, y = SS;
  if (o.oil) for (i = 0; i < 7; i++) { var x = 20 + i * 100, w = (38 + 12 * hash(i)) * o.oil; g += shape("M" + f(x - w) + " " + (y + 2) + " C" + f(x - w * 0.8) + " " + f(y - 40 * o.oil) + " " + f(x + w * 0.8) + " " + f(y - 40 * o.oil) + " " + f(x + w) + " " + (y + 2) + " Z", GOLD, false, 3.6) + E(x - w * 0.3, y - 18 * o.oil, 9 * o.oil, 5 * o.oil, "#fff6d8", 0); }
  if (o.alc) for (i = 0; i < 26; i++) { var p = wrap(t * 0.9 + hash(i), 0, 1); g += mol(20 + 620 * hash(i * 3) + 16 * Math.sin(t * 3 + i), y - 20 - 330 * p, 12 * (1 - 0.4 * p), o.alc * (1 - p), ALC); }
  if (o.rise) g += [70, 190, 320, 450, 570].map(function (x, j) { return scent(t, [[x, y - 26], [x + 14 * Math.sin(t + j), y - 180], [x - 20, y - 420]], { n: 12, w0: 10, w1: 60, sp: 0.3, r: 11, k: o.rise, seed: j * 31 }); }).join("");
  return g;
}
// دراع بكف مفتوح (الساعد نازل لتحت)، والكم عند الكوع
function armO(x, y, s, t, rot, o) { return G(x, y, s, (o && o.no ? "" : P_("M12 760 V1400", INK, 250) + P_("M12 760 V1400", KNIT, 240) + P_("M-108 760 H132", KNITD, 14)).replace(/^/, "") , rot) + G(x, y, s, handO(0, 0, 1, t, {}) + P_("M-62 306 q74 26 146 0 M-56 326 q70 22 136 0", SK3, 5) + (o && o.no ? "" : P_("M-74 690 q86 30 172 0", SK3, 5) + P_("M12 800 V1500", INK, 252) + P_("M12 800 V1500", KNIT, 244) + P_("M-104 690 H128", INK, 40) + P_("M-104 690 H128", KNITD, 32)) + ((o && o.over) || ""), rot); }
// بيت/أوضة فيها باب
function roomP(t, fy, dx) { var g = wall("#efe3c8") + R(-600, fy, 1840, 900, "#c9a274", 0) + line(-600, fy, 1240, fy, INK, 4.4) + R(-600, fy - 26, 1840, 24, "#f8f2e4", 3); [60, 130, 210].forEach(function (d) { g += line(-600, fy + d, 1240, fy + d, "#a57f55", 3); }); if (dx != null) g += R(dx - 92, fy - 400, 184, 400, "#7a5434", 4.4, 4) + R(dx - 74, fy - 382, 148, 382, "#39424d", 3.4, 2); return g; }
function person2(x, y, s, P, o) { return person(x, y, s, P, Object.assign({ who: "nw" }, o || {})); }
// مشي حقيقي: رجل ودراع متبادلين
function gait(t, sp, arm) { var a = Math.sin(t * (sp || 5)), b = Math.cos(t * (sp || 5)), A = arm || 26; return { tr: -87, th1: 90 - 24 * a, sh1: 92 - 24 * a + 24 * clamp(-b) + 8, th2: 90 + 24 * a, sh2: 92 + 24 * a + 24 * clamp(b) + 8, ua1: 92 + A * a, fa1: 80 + A * a, ua2: 92 - A * a, fa2: 80 - A * a, hd: 0 }; }
// إيد ومعصم مقفولة نص قفلة، الساعد على +x. المعصم عند (0,0)
function wristH(x, y, s, rot, fl) { var g = shape("M-20 -62 C60 -74 300 -96 900 -110 L900 110 C300 96 60 74 -20 62 Z", SK1, false, 4.2) + shape("M-10 -64 C-60 -92 -150 -96 -196 -66 C-220 -20 -216 40 -186 74 C-130 96 -60 84 -10 62 Z", SK1, false, 4.2) + '<path d="M-24 -56 L10 -58 V58 L-24 56 Z" fill="' + SK1 + '"/>'; [0, 1, 2, 3].forEach(function (i) { var y0 = -52 + i * 36; g += P_("M-170 " + y0 + " C-230 " + (y0 - 4) + " -270 " + (y0 + 8) + " -262 " + (y0 + 20), INK, 42) + P_("M-170 " + y0 + " C-230 " + (y0 - 4) + " -270 " + (y0 + 8) + " -262 " + (y0 + 20), SK1, 34); }); g += P_("M-60 -76 C-110 -130 -160 -130 -196 -108", INK, 46) + P_("M-60 -76 C-110 -130 -160 -130 -196 -108", SK1, 38) + P_("M6 -44 q14 44 0 88 M24 -44 q12 44 0 88", SK3, 5) + P_("M60 -20 C200 -30 340 -28 460 -34 M80 16 C220 14 330 20 420 16", "#9fb3c9", 5, ' opacity=".7"') + R(330, -130, 700, 260, KNIT, 4.2, 10) + R(330, -130, 46, 260, KNITD, 4.2, 8); return G(x, y, s, '<g transform="scale(' + (fl ? -1 : 1) + ' 1)">' + g + '</g>', rot); }
// كارت بيانات رأسي بيفضى
function tank(x, y, w, h, k, col, cap) { return R(x, y, w, h, "#fffaf0", 4, 14) + '<rect x="' + f(x + 6) + '" y="' + f(y + 6 + (h - 12) * (1 - k)) + '" width="' + f(w - 12) + '" height="' + f((h - 12) * k) + '" rx="9" fill="' + col + '"/>' + (cap ? T(cap, x + w / 2, y + h + 40, 30, INK, 900) : ""); }
// تيشيرت على شماعة
function teeP(x, y, s, o) { o = o || {}; var g = P_("M0 -196 V-216 C0 -240 34 -236 28 -258 C22 -278 -10 -274 -10 -256", INK, 9) + P_("M-150 -128 L0 -196 L150 -128", INK, 18) + P_("M-150 -128 L0 -196 L150 -128", "#a8794a", 11); g += shape("M-74 -170 C-120 -150 -190 -130 -224 -100 L-286 60 L-200 96 L-170 20 L-176 330 H176 L170 20 L200 96 L286 60 L224 -100 C190 -130 120 -150 74 -170 C50 -112 -50 -112 -74 -170 Z", o.col || "#7fa3b8", true, 4.4) + P_("M-74 -170 C-50 -106 50 -106 74 -170", INK, 20) + P_("M-74 -170 C-50 -106 50 -106 74 -170", "#5d8298", 13) + P_("M-120 60 q14 120 -4 240 M118 40 q-20 120 6 260 M-40 200 q10 60 -6 124", "#5d8298", 4); return G(x, y, s, g + (o.over || "")); }
// مركب من فوق، مقدمتها لفوق
function boatT(x, y, s, t) { return G(x, y, s, shape("M0 -170 C58 -110 74 -20 66 110 C62 138 40 146 0 146 C-40 146 -62 138 -66 110 C-74 -20 -58 -110 0 -170 Z", "#f8f2e4", false, 5) + shape("M0 -128 C38 -80 50 -10 46 90 C42 110 26 114 0 114 C-26 114 -42 110 -46 90 C-50 -10 -38 -80 0 -128 Z", "#b57f4c", true, 3.6) + R(-34, -34, 68, 74, "#c4532c", 4, 10) + R(-25, -24, 50, 24, "#a9d3e2", 3, 6) + R(-14, 122, 28, 40, "#3a3433", 3.4, 6), 2 * Math.sin(t * 1.4)); }
