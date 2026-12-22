// ══ بلع الضوافر: جسم واحد (bodyG) للرحلة كلها، والكاميرا ماشية مع حتة الضفر ══
var FY = 900, NAILC = "#f6e3d3", NAILW = "#fffaf0", NAILP = "#efb9a8", GERM = "#7d9a45", GERM2 = "#b0628a", ACID = "#d9d56a", GUTC = "#e39a8c", GUTL = "#f3c9bd", COLC = "#c98a72", STC = "#dd8d80", RED = "#c0392b";
var MS = 2.6, WHO = "nl";
function hb(u, d, a, b) { return ease((u - a * d) / ((b - a) * d)); }      // تقدّم بين نسبتين من طول المشهد
function view(cx, cy, z, inner) { return '<g transform="translate(320 522) scale(' + z.toFixed(3) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')">' + inner + '</g>'; }
function proj(p, cx, cy, z) { return [320 + (p[0] - cx) * z, 522 + (p[1] - cy) * z]; }
function P1(d, fill, w, ex) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (w == null ? 2.4 : w) + '" stroke-linejoin="round" stroke-linecap="round"' + (ex || "") + '/>'; }
function ln(d, col, w, ex) { return '<path d="' + d + '" fill="none" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
// اسم جزء: نقطة على الجزء وخط لكارت الاسم
function lab(px, py, x, y, text, col, k, sz) { if (k <= 0) return ""; var e = clamp(k * 1.6); return ln("M" + f(px) + " " + f(py) + " L" + f(lerp(px, x, e)) + " " + f(lerp(py, y, e)), INK, 2.6) + circle(px, py, 6.5, col, false, 2) + (k > 0.5 ? tag(text, x, y, (k - 0.5) / 0.5, col, sz || 28) : ""); }
var CAMS = camMove([320, 522, 1.0], [320, 522, 1.035]);
// حتة الضفر: هلال كريمي (عرضه ~100)
function chip(x, y, s, rot) { return G(x, y, s, P1("M-50 6 C-34 -34 34 -34 50 6 C34 -10 -34 -10 -50 6 Z", NAILC, 4) + ln("M-32 -12 C-14 -22 14 -22 32 -12", "#fff", 4) + ln("M-26 -4 C-10 -11 10 -11 26 -4", "#d9b49c", 2), rot); }
function halo(x, y, r, t) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * (1 + 0.1 * Math.sin(t * 5))) + '" fill="url(#glowO)" opacity=".75"/>'; }
// ── الجسم من قدام: راجل عادي بنسب حقيقية وأحشاء في مكانها ──
var ESOP = [[320, 158], [321, 184], [322, 215], [320, 260], [322, 310], [332, 345]];
var STO = "M326 340 C330 350 332 352 338 352 C346 334 384 332 392 362 C400 398 372 432 334 428 C318 426 308 420 300 416 L303 402 C316 406 328 402 334 390 C340 376 330 362 316 342 Z";
var STOP_ = [[338, 356], [364, 372], [368, 398], [344, 414], [304, 409]];
var DUO = [[304, 409], [288, 407], [279, 418], [282, 440], [300, 446]];
var SI = [[300, 446], [345, 448], [364, 456], [352, 467], [300, 464], [279, 471], [290, 483], [345, 480], [364, 489], [350, 500], [296, 496], [282, 505], [272, 514], [262, 508]];
var COL = [[262, 512], [256, 490], [256, 450], [262, 430], [290, 434], [322, 440], [356, 434], [384, 424], [388, 450], [386, 490], [374, 516], [346, 520], [326, 526], [320, 545], [320, 566]];
var JOUR = ESOP.concat(STOP_, DUO.slice(1), SI.slice(1), COL);
function lenTo(i) { var s = 0, a = 0; for (var k = 1; k < JOUR.length; k++) { s += Math.hypot(JOUR[k][0] - JOUR[k - 1][0], JOUR[k][1] - JOUR[k - 1][1]); if (k === i) a = s; } return a / s; }
var pST = lenTo(ESOP.length + 1), pSI = lenTo(ESOP.length + STOP_.length + 3), pCO = lenTo(ESOP.length + STOP_.length + 3 + SI.length);
function gutT(P, w, col, lum) { var d = smooth(P); return ln(d, INK, w + 2) + ln(d, col, w) + ln(d, lum, w * 0.42, ' opacity=".75"'); }
function half(inner) { return inner + '<g transform="translate(640 0) scale(-1 1)">' + inner + '</g>'; }
function bodyG(t, o) {
  o = o || {}; var br = Math.sin(t * 2) * 1.2, sk = SKINB, s = "";
  // رجلين وقدمين
  s += half(P1("M322 566 C318 640 308 700 300 750 C294 800 294 860 290 930 L262 930 C254 850 250 790 254 740 C250 680 236 620 236 540 Z", sk, 2.4) + ln("M268 742 q12 10 24 2", "#c98f6d", 2) + P1("M262 926 C252 944 236 960 238 970 C250 978 286 976 292 966 C296 950 292 938 290 926 Z", sk, 2.4) + ln("M246 964 v8 M256 966 v8 M266 967 v8", INK, 1.2));
  // دراعات وإيدين
  s += half(P1("M226 236 C204 240 192 262 190 300 C186 340 180 372 174 404 C168 440 164 480 164 512 L188 514 C196 478 204 444 208 408 C214 376 224 330 234 290 Z", sk, 2.4) + ln("M182 402 q12 8 24 2", "#c98f6d", 1.8) + P1("M164 508 C158 528 156 548 160 566 C164 580 176 584 182 574 C190 560 192 536 188 510 Z", sk, 2.4) + ln("M167 578 L168 556 M175 580 L175 556", INK, 1.3) + P1("M186 520 C198 530 200 546 196 554 C190 552 186 544 184 538 Z", sk, 2));
  // الجذع والرقبة
  s += P1("M298 176 L298 208 C288 224 250 226 226 236 C216 262 228 310 238 350 C246 392 246 430 240 470 C234 500 234 530 236 560 C260 580 300 584 320 572 C340 584 380 580 404 560 C406 530 406 500 400 470 C394 430 394 392 402 350 C412 310 424 262 414 236 C390 226 352 224 342 208 L342 176 Z", sk, 2.4);
  s += ln("M320 226 C296 224 268 232 246 236 M320 226 C344 224 372 232 394 236", "#c98f6d", 2);
  // شورت
  s += P1("M237 528 C262 540 378 540 403 528 C406 560 408 620 402 660 L332 662 L320 584 L308 662 L238 660 C232 620 234 560 237 528 Z", "#5f7f9c", 2.4) + '<path d="M237 528 C262 540 378 540 403 528 C406 560 408 620 402 660 L332 662 L320 584 L308 662 L238 660 C232 620 234 560 237 528 Z" fill="url(#hatch)" opacity=".6"/>';
  // نافذة جوه الجسم
  var win = "M300 190 L298 216 C286 236 262 240 252 250 C244 290 252 330 256 360 C258 396 252 440 250 480 C248 520 262 560 296 572 L344 572 C378 560 392 520 390 480 C388 440 382 396 384 360 C388 330 396 290 388 250 C378 240 354 236 342 216 L340 190 Z";
  s += '<path d="' + win + '" fill="#f7dccb" stroke="#c98f6d" stroke-width="1.6" stroke-dasharray="5 4"/>';
  // رئتين وقلب وحجاب حاجز
  s += half(P1("M306 256 C290 244 268 268 262 300 C258 322 260 336 266 338 C284 334 300 332 308 326 Z", "#e9b3aa", 1.6, ' opacity=".75"')) + G(334, 300 + br * 0.4, 1 + 0.03 * Math.sin(t * 7), P1("M-14 -14 C-4 -24 20 -18 18 0 C16 16 4 24 -2 26 C-14 18 -22 -2 -14 -14 Z", "#b8584e", 1.6), 0);
  s += ln("M256 350 C276 330 300 330 320 338 C344 328 366 330 384 350", "#a8604f", 3);
  // كبد
  s += P1("M258 352 C276 336 312 338 326 350 C318 366 304 378 286 392 C270 400 258 396 257 384 Z", "#9c5a48", 1.8) + '<path d="M258 352 C276 336 312 338 326 350 C318 366 304 378 286 392 C270 400 258 396 257 384 Z" fill="url(#hatch)" opacity=".5"/>';
  // قولون، أمعاء، اتناشر، مريء، معدة
  s += gutT(COL, 15, COLC, "#e8bfa8"); for (var i = 0; i < 26; i++) { var q = along(COL, i / 26), q2 = along(COL, i / 26 + 0.01), a = Math.atan2(q2[1] - q[1], q2[0] - q[0]) * 180 / Math.PI; s += G(q[0], q[1], 1, ln("M0 -7 Q3 0 0 7", INK, 0.8, ' opacity=".45"'), a); }
  s += gutT(DUO, 10, GUTC, GUTL) + gutT(SI, 10, GUTC, GUTL);
  s += gutT(ESOP.slice(1), 9, STC, GUTL);
  s += P1(STO, STC, 2) + ln("M322 312 C324 330 330 344 338 360", STC, 8.4) + ln("M322 312 C324 330 330 344 342 364", GUTL, 3.8, ' opacity=".75"') + '<path d="M344 358 C358 346 382 346 385 366 C390 396 366 420 334 418 C324 416 314 413 306 411 C322 412 340 404 344 386 C346 374 340 366 344 358 Z" fill="#f6d3c6" stroke="#b86a5e" stroke-width="1"/>';
  if (o.acid) { var wv = "M306 411 "; s += clipD("M344 358 C358 346 382 346 385 366 C390 396 366 420 334 418 C324 416 314 413 306 411 C322 412 340 404 344 386 C346 374 340 366 344 358 Z", '<path d="M300 ' + f(376 + Math.sin(t * 3)) + ' q12 ' + f(3 * Math.sin(t * 4)) + ' 24 0 t24 0 t24 0 t24 0 V430 H300 Z" fill="' + ACID + '" opacity=".85"/>'); }
  s += ln("M352 351 C348 366 354 376 350 390 M366 350 C364 366 370 380 362 400 M378 356 C378 372 380 384 374 396", "#b86a5e", 0.9, ' opacity=".6"');
  if (o.glow === "gut") s += op(0.35 + 0.2 * Math.sin(t * 5), ln(smooth(SI), "#ff8a3a", 12)); if (o.glow === "col") s += op(0.35 + 0.2 * Math.sin(t * 5), ln(smooth(COL), "#ff8a3a", 17));
  // راس: ودان، وش، شعر
  s += half(P1("M272 124 C262 118 258 132 263 144 C266 152 272 152 275 148 Z", sk, 2)) + P1("M272 112 C272 72 292 58 320 58 C348 58 368 72 368 112 C368 150 350 190 320 192 C290 190 272 150 272 112 Z", sk, 2.4);
  s += P1("M269 122 C262 70 288 44 322 44 C358 42 380 72 371 122 C366 108 364 96 356 88 C338 94 312 92 296 80 C284 92 274 104 269 122 Z", "#26211f", 2.2) + ln("M298 76 C308 62 330 56 346 62", "#5a504a", 2);
  var bl = Math.sin(t * 1.3) > 0.985 ? 0.1 : 1;
  s += half(E(301, 122, 8, 5 * bl, "#fff", 1.4) + (bl > 0.5 ? circle(302, 122, 3.6, "#3a2a20", false, 0) : "") + ln("M290 109 q11 -6 22 -1", "#26211f", 3.4)) + ln("M320 122 C318 134 312 140 316 143 q5 3 9 0", INK, 1.7);
  var mo = o.open || 0; s += mo > 0.05 ? E(320, 160, 13, 3 + 7 * mo, "#7a3a33", 1.8) + R(312, 158 - 6 * mo, 16, 4, "#fff", 0.6, 1) : ln("M307 160 q13 6 26 0", "#9a4a40", 2.6);
  if (mo > 0.05) s += "";
  return s;
}
function chipJ(p, z, t, px) { var q = along(JOUR, p); return halo(q[0], q[1], (px || 46) * 0.75 / z, t) + chip(q[0], q[1], (px || 46) / 100 / z, Math.sin(t * 2.2) * 35); }
// ── صباع من فوق: الضفر باين ── o: {bite, swell, red, w}
function finger(x, y, s, t, o) {
  o = o || {}; var sw = o.swell || 0, w = 78 + sw * 14, g = "";
  g += P1("M" + (-w) + " 460 C" + (-w - 6) + " 260 " + (-w - 8 - sw * 14) + " 120 " + (-w - sw * 18) + " 20 C" + (-w - sw * 12) + " -80 -52 -138 0 -138 C52 -138 " + (w + sw * 12) + " -80 " + (w + sw * 18) + " 20 C" + (w + 8 + sw * 14) + " 120 " + (w + 6) + " 260 " + w + " 460 Z", SKINB, 4);
  g += '<path d="M40 -120 C80 -80 82 40 74 200 L74 440 L50 440 C60 260 62 60 40 -120 Z" fill="#d99a78" opacity=".35"/>';
  g += ln("M-46 222 q46 20 92 0 M-52 240 q52 24 104 0 M-44 258 q44 18 88 0", "#b97a5a", 3);
  if (sw > 0) g += '<ellipse cx="0" cy="10" rx="' + f(100 + 6 * Math.sin(t * 6)) + '" ry="130" fill="#d8402e" opacity="' + f(sw * (0.42 + 0.12 * Math.sin(t * 6))) + '"/>';
  var top = o.bite ? "L-56 -70 L-44 -62 L-34 -76 L-20 -64 L-8 -78 L6 -66 L20 -80 L32 -64 L44 -74 L56 -66 " : "C-56 -168 56 -168 56 -80 ";
  g += P1("M-56 70 C-60 20 -58 -40 -56 -80 " + top + "C58 -40 60 20 56 70 C40 100 -40 100 -56 70 Z", NAILP, 3.6);
  if (!o.bite) g += P1("M-56 -80 C-56 -168 56 -168 56 -80 C36 -112 -36 -112 -56 -80 Z", NAILW, 2.6);
  g += '<path d="M-44 74 C-30 34 30 34 44 74 C30 92 -30 92 -44 74 Z" fill="#fbe3da" stroke="#d99a8a" stroke-width="1.6"/>' + ln("M-34 -70 C-40 -30 -40 10 -36 40", "#fff", 8, ' opacity=".6"') + ln("M-64 60 C-46 114 46 114 64 60", "#b97a5a", 4);
  if (sw > 0.3) g += P1("M56 40 q14 12 8 34 q-16 4 -18 -14 Z", RED, 2) + P1("M-62 20 q-10 14 -4 30 q12 -2 12 -14 Z", RED, 2);
  return G(x, y, s, g, o.rot);
}
function germ(x, y, s, t, i, col) { var a = Math.sin(t * 3 + i * 2) * 14; return G(x + Math.sin(t * 1.7 + i) * 5, y + Math.cos(t * 2.1 + i * 1.3) * 4, s, ln("M-26 0 q-10 " + f(8 * Math.sin(t * 9 + i)) + " -20 0 t-16 0", INK, 2.4) + R(-26, -13, 52, 26, col || (i % 3 ? GERM : GERM2), 2.6, 13) + circle(-9, 0, 3.4, "#fff", false, 0) + circle(9, 2, 2.6, "#fff", false, 0) + ln("M-14 -13 v-8 M2 -13 v-9 M14 -13 v-7 M-8 13 v8 M10 13 v8", INK, 2), a + i * 47); }
function egg(x, y, s, rot) { return G(x, y, s, E(0, 0, 24, 14, "#f7f0da", 3) + ln("M-13 2 q6 -9 12 0 t12 -2", "#a98a5a", 3.4), rot); }
function worm(x, y, s, t, i) { var P = []; for (var k = 0; k < 9; k++) P.push([k * 16 - 64, Math.sin(k * 0.8 + t * 5 + i) * 12]); return G(x, y, s, ln(smooth(P), INK, 12) + ln(smooth(P), "#fbf3e2", 8), i * 40); }
// غرفة معيشة
function living(t, tv) {
  var s = R(-600, -600, 1840, FY + 600, "#e6dcc3", 0) + '<rect x="-600" y="-600" width="1840" height="' + (FY + 600) + '" fill="url(#grid)"/>' + R(-600, FY, 1840, 700, "#cfae84", 0) + '<rect x="-600" y="' + FY + '" width="1840" height="700" fill="url(#hatch)" opacity=".5"/>' + line(-600, FY, 1240, FY, INK, 3);
  s += R(-600, FY - 26, 1840, 26, "#f3ead6", 2);
  return s;
}
function sofa(x, y) { return R(x - 210, y - 300, 110, 270, "#a65f4a", 3, 26) + R(x - 190, y - 150, 330, 120, "#bb6f57", 3, 18) + R(x - 190, y - 150, 330, 46, "#cc8069", 2.6, 18) + '<rect x="' + (x - 190) + '" y="' + (y - 150) + '" width="330" height="120" fill="url(#hatch)" opacity=".5"/>' + R(x - 176, y - 30, 18, 30, WOOD, 2.4) + R(x + 104, y - 30, 18, 30, WOOD, 2.4); }
function reachL(sx, sy, P, tx, ty) {   // زاويتين الدراع القريب علشان الكف يوصل لنقطة (بوحدات الجسم)
  var S = joints(P).S, dx = tx - S[0], dy = ty - S[1], d = Math.min(Math.hypot(dx, dy), LEN.ua + LEN.fa - 0.5), a0 = Math.atan2(dy, dx) * 180 / Math.PI, al = Math.acos(Math.max(-1, Math.min(1, (LEN.ua * LEN.ua + d * d - LEN.fa * LEN.fa) / (2 * LEN.ua * d)))) * 180 / Math.PI, ua = a0 + al, E1 = add(S, ua, LEN.ua), o = {}; for (var k in P) o[k] = P[k];
  o.ua1 = ua; o.fa1 = Math.atan2(ty - E1[1], tx - E1[0]) * 180 / Math.PI; return o;
}
function toMouth(P, dx, dy) { var C = joints(P).C; return reachL(0, 0, P, C[0] + 15 + (dx || 0), C[1] + 17 + (dy || 0)); }
var PSITS = { tr: -94, th1: 0, sh1: 88, th2: 6, sh2: 84, ua1: 60, fa1: 0, ua2: 64, fa2: 10, hd: 4 };
// بق من قريب وصباع بيتقرض
function mouthZoom(u, t) {
  var c = Math.sin(t * 9) * 4 * (u < 1.5 ? 1 : 0.2), s = R(-240, -240, 480, 480, SKINB, 0);
  s += ln("M-60 -190 q60 34 120 0", "#c98f6d", 5) + P1("M-150 0 C-100 -78 -40 -84 0 -64 C40 -84 100 -78 150 0 C100 84 -100 84 -150 0 Z", "#cf7a6c", 4) + P1("M-116 0 C-70 -46 70 -46 116 0 C70 " + f(50 + c) + " -70 " + f(50 + c) + " -116 0 Z", "#5d2620", 3);
  for (var i = -3; i < 3; i++) s += R(i * 27, -32 + Math.abs(i + 0.5) * 3, 27, 30, "#fffdf4", 2, 5);
  for (i = -2; i < 2; i++) s += R(i * 26, 18 + c, 26, 20, "#fffdf4", 2, 5);
  s += G(0, 0, 1, finger(0, 118 + c, 0.62, t, { bite: u > 1.0 }));
  return s;
}
// ٠: بيقرض ضوافره قدام التلفزيون والحتة بتطير في بقه
shot(0, CAMS, function (u, d, t) {
  var hy = FY - 168, P = toMouth(PSITS, Math.sin(t * 9) * 0.8, 0), s = living(t);
  s += R(40, 90, 150, 120, "#d8e4e2", 2.6, 4) + ln("M50 200 L90 150 L120 180 L150 140 L182 200", OLIVE, 4) + circle(150, 124, 12, "#e8b64a", false, 2);
  s += R(520, FY - 120, 160, 120, WOOD, 3, 6) + R(500, FY - 330, 190, 200, "#2b2a2a", 3, 10) + R(512, FY - 318, 178, 176, ["#8fb7c9", "#c9b88f", "#a9c98f"][Math.floor(t * 1.5) % 3], 2, 6);
  s += sofa(230, FY) + person(190, hy, MS, P, { who: WHO });
  var k = pop((u - 0.25) / 0.4); s += k > 0 ? line(250, 575, 380, 420, INK, 2.4, ' stroke-dasharray="7 6"') : "";
  s += inset(420, 270, 188, mouthZoom(u, t), (u - 0.25) / 0.4);
  var p = clamp((u - 1.2) / 0.9); if (u > 1.2) { var q = [lerp(462, 420, p), lerp(300, 268, p) - Math.sin(p * 3.14) * 110]; s += halo(q[0], q[1], 50, t) + chip(q[0], q[1], 0.62 - 0.12 * p, u * 260); }
  return s;
});
// ١: بتتهضم ولا بتفضل؟
function miniStom(x, y, s, t, inner) { return G(x, y, s, ln("M-30 -190 C-28 -160 -26 -140 -14 -120", INK, 32) + ln("M-30 -190 C-28 -160 -26 -140 -14 -120", STC, 26) + P1("M-30 -120 C10 -170 120 -150 120 -50 C120 60 20 120 -70 96 C-110 86 -130 70 -140 50 L-116 20 C-90 50 -40 40 -20 0 C0 -40 -20 -80 -30 -120 Z", STC, 4) + P1("M0 -108 C40 -136 98 -110 98 -50 C98 40 10 96 -66 74 C-20 66 14 30 18 -14 C20 -50 6 -80 0 -108 Z", "#f6d3c6", 2.4) + clipD("M0 -108 C40 -136 98 -110 98 -50 C98 40 10 96 -66 74 C-20 66 14 30 18 -14 C20 -50 6 -80 0 -108 Z", '<path d="M-140 ' + f(-20 + 4 * Math.sin(t * 3)) + ' q30 -10 60 0 t60 0 t60 0 t60 0 V140 H-140 Z" fill="' + ACID + '"/>') + inner); }
shot(1, CAMS, function (u, d, t) {
  var s = paper() + halo(320, 230, 140, t) + chip(320, 240, 1.9, Math.sin(t * 2) * 10), k1 = pop((u - 0.3) / 0.4), k2 = pop((u - 1.35) / 0.4), m = clamp((u - 0.7) / 1.3);
  if (k1 > 0) { var bits = op(1 - m, chip(52, 0, 0.7, 20)); for (var i = 0; i < 9; i++) bits += op(m, circle(52 + (hash(i + 5) - 0.6) * 84 * m, 8 + (hash(i + 21) - 0.25) * 62 * m, 4.5, NAILC, false, 1.6)); s += G(475, 650, k1, card(-140, -210, 280, 400) + miniStom(10, 10, 0.92, t, bits)) + tag("بتتهضم؟", 475, 910, (u - 0.5) / 0.4, OLIVE, 30); }
  if (k2 > 0) s += G(165, 650, k2, card(-140, -210, 280, 400) + miniStom(10, 10, 0.92, t, chip(52, 2 + Math.sin(t * 3) * 6, 0.75, 20 + Math.sin(t * 2) * 12))) + tag("بتفضل جواك؟", 165, 910, (u - 1.5) / 0.4, ORANGE, 30);
  s += qMark(320, 440, (u - 0.9) / 0.4, t, 0.8);
  return s;
});
// ٢: الضفر = كيراتين
shot(2, CAMS, function (u, d, t) {
  var s = paper() + finger(215, 560, 1.35, t, {}), z = "";
  for (var r = 0; r < 7; r++) for (var c = -4; c < 4; c++) z += P1("M" + f(c * 66 + (r % 2) * 33 + Math.sin(t * 1.5 + r) * 3) + " " + f(-128 + r * 38) + " q33 -15 66 0 v26 q-33 -13 -66 0 Z", ["#f6e3d3", "#efd3bf", "#fbeedd"][(r + c + 9) % 3], 2.4);
  s += line(230, 520, 380, 380, INK, 2.4, ' stroke-dasharray="7 6"') + circle(230, 520, 22, "none", false, 3) + inset(470, 320, 140, z, (u - 0.5) / 0.4);
  s += tag("طبقات ناشفة", 470, 510, (u - 0.9) / 0.4, OLIVE, 26) + nb("كيراتين", 470, 660, (u - 1.7) / 0.4, 34);
  s += lab(195, 620, 480, 820, "الضفر", ORANGE, ease((u - 0.2) / 0.6), 24);
  return s;
});
// ٣: نفس البروتين في الشعر وحافر الحصان
function horse(x, y, s, t) {
  var h = Math.max(0, Math.sin(t * 5)) * 26, B = "#a56a3f", BD = "#84522f", H = "#3a2f28", g = "";
  function leg(lx, up, col) { return G(lx, -up, 1, P1("M-15 -150 L-11 -70 L-13 -26 L13 -26 L11 -70 L17 -150 Z", col, 3) + P1("M-14 -28 L-20 0 L22 0 L14 -28 Z", H, 3)); }
  g += leg(-78, 0, BD) + leg(76, 0, BD) + leg(-108, 0, B) + leg(106, h, B);
  g += ln("M-128 -226 C-176 -216 -170 -140 -182 -96", INK, 26) + ln("M-128 -226 C-176 -216 -170 -140 -182 -96", H, 20);
  g += P1("M-130 -226 C-110 -262 -30 -244 40 -250 C76 -262 98 -310 116 -350 L122 -376 L136 -356 C160 -350 180 -318 204 -292 C212 -280 202 -264 186 -266 C168 -268 156 -278 146 -276 C146 -240 136 -200 118 -166 C90 -136 -80 -136 -112 -150 C-134 -166 -140 -200 -130 -226 Z", B, 3.4);
  g += P1("M118 -358 C90 -344 72 -300 50 -254 C70 -250 80 -260 88 -276 C98 -300 110 -320 122 -340 Z", H, 2.6) + circle(150, -322, 5, INK, false, 0) + circle(196, -282, 3, INK, false, 0);
  return G(x, y, s, g);
}
shot(3, CAMS, function (u, d, t) {
  var s = paper(), kh = (u - 1.4) / 0.4, z = R(-160, -160, 320, 320, SKINB, 0) + ln("M-160 60 Q0 20 160 60", "#c98f6d", 4);
  z += P1("M-160 -160 H160 V40 Q0 0 -160 40 Z", "#26211f", 0); for (var i = 0; i < 16; i++) z += ln("M" + (-150 + i * 20) + " -160 C" + f(-140 + i * 20 + Math.sin(t * 2 + i) * 8) + " -80 " + (-160 + i * 20) + " -40 " + f(-150 + i * 20 + Math.sin(t * 2 + i) * 12) + " " + (50 + (i % 3) * 14), i % 2 ? "#5a504a" : "#3a322e", 7);
  s += inset(170, 280, 145, z, (u - 0.2) / 0.4) + tag("شعرك", 170, 470, (u - 0.6) / 0.4, OLIVE, 32);
  s += R(-600, 900, 1840, 600, "#dcc79c", 0) + line(-600, 900, 1240, 900, INK, 3) + pbub(340, 900, kh, horse(0, 0, 1.12, t)) + (u > 1.8 ? lab(462, 886 - Math.max(0, Math.sin(t * 5)) * 29, 530, 975, "حافر", ORANGE, ease((u - 1.8) / 0.5), 26) : "");
  s += nb("كيراتين", 470, 280, (u - 0.9) / 0.4, 34) + arrow(380, 280, 325, 280, INK, 4, ease((u - 1.1) / 0.4)) + arrow(470, 330, 470, 450, INK, 4, ease((u - 1.9) / 0.4));
  return s;
});
// ٤: من البق للمعدة
shot(4, CAMS, function (u, d, t) {
  var p = hb(u, d, 0.12, 0.85) * pST, q = along(JOUR, p), k = hb(u, d, 0.0, 0.25), z = lerp(1.0, 2.5, k), cx = lerp(320, 322, k), cy = lerp(522, Math.max(230, q[1] + 10), k);
  var s = paper() + view(cx, cy, z, bodyG(t, { open: 1 - clamp((u - 0.5) / 0.4), acid: 1 }) + chipJ(p, z, t, 58));
  var e = proj([321, 270], cx, cy, z), m = proj([385, 385], cx, cy, z);
  if (u > 0.35 * d) s += lab(e[0], e[1], 120, e[1] - 90, "المريء", BLUE, hb(u, d, 0.36, 0.5), 26);
  if (u > 0.62 * d) s += lab(m[0], m[1], 530, m[1] + 170, "المعدة", ORANGE, hb(u, d, 0.62, 0.76), 26);
  return s + nb("ثواني!", 320, 960, (u - 0.8 * d) / 0.4, 30);
});
// ٥–٦: جوه المعدة (قطاع كبير)
function bigStom(t, o) {
  var D = "M250 210 C300 120 560 130 570 390 C580 660 400 850 170 800 C110 786 70 760 40 730 L78 640 C130 690 230 660 270 560 C310 450 250 330 215 210 Z", I = "M282 240 C340 170 524 180 532 390 C540 620 380 806 180 762 C140 752 112 740 92 724 C170 742 270 700 308 580 C344 460 312 330 282 240 Z", s = paper();
  s += '<path d="M205 -80 C206 40 200 130 232 216" stroke="' + INK + '" stroke-width="82" fill="none"/><path d="M205 -80 C206 40 200 130 232 216" stroke="' + STC + '" stroke-width="75" fill="none"/><path d="M205 -80 C206 40 205 140 250 230" stroke="#f6d3c6" stroke-width="34" fill="none"/>';
  s = s + ln("M66 690 C20 660 -10 620 -40 560", INK, 106) + ln("M66 690 C20 660 -10 620 -40 560", GUTC, 97) + P1(D, STC, 5) + ln("M204 60 C206 130 212 180 256 262", STC, 75) + '<path d="' + D + '" fill="url(#hatch)" opacity=".55"/>' + P1(I, "#f6d3c6", 3.4);
  s += '<path d="M205 -80 C206 40 206 140 246 226 C262 254 290 280 330 320" stroke="#f6d3c6" stroke-width="34" fill="none"/>';
  var folds = ln("M500 260 C480 300 514 330 496 380 C486 430 516 460 494 510 M456 220 C440 250 460 270 452 300", "#cf8f80", 5, ' opacity=".7"');
  var y0 = 430, w = "M0 " + f(y0 + 5 * Math.sin(t * 2.4)); for (var i = 0; i < 9; i++) w += " q40 " + f((i % 2 ? 1 : -1) * (12 + 4 * Math.sin(t * 3))) + " 80 0";
  var liq = '<path d="' + w + ' V900 H0 Z" fill="' + ACID + '" opacity=".88"/>' + ln(w, "#a8a13e", 4);
  for (i = 0; i < 16; i++) { var p = (t * 0.4 + hash(i)) % 1; liq += op(1 - p * 0.5, circle(150 + hash(i + 7) * 370, 800 - p * 370, 5 + hash(i + 3) * 9, "#f3f0b4", false, 2)); }
  return s + clipD(I, folds + liq + (o.inner || ""));
}
function meat(x, y, k, t) { var s = "", r = 1 - k; s += r > 0.03 ? G(x, y, 0.35 + r * 0.8, P1("M-70 10 C-84 -30 -40 -62 6 -54 C52 -58 86 -22 72 16 C60 52 -48 56 -70 10 Z", "#a9503c", 4) + ln("M-44 -10 C-20 -30 20 -34 48 -16 M-40 14 C-10 0 24 0 50 12", "#e8b09a", 6) + circle(-30, 24, 9, "#f4e6d2", false, 2), Math.sin(t * 2) * 8) : ""; for (var i = 0; i < 16; i++) { var a = i * 2.4, R0 = (40 + hash(i) * 95) * k; s += op(k, circle(x + Math.cos(a) * R0, y + Math.sin(a + t * 0.4) * R0 * 0.8, 9 - 4 * hash(i + 2), "#b8604a", false, 2)); } return s; }
shot(5, CAMS, function (u, d, t) {
  var k = hb(u, d, 0.42, 0.95), s = bigStom(t, { inner: meat(425, 590, k, t) + chip(300, 690, 0.6, Math.sin(t * 2) * 20) });
  s += lab(370, 480, 100, 440, "حمض", ORANGE, hb(u, d, 0.15, 0.35), 28) + lab(425, 590, 440, 925, "اللحمة بتتفكك", BLUE, hb(u, d, 0.5, 0.7), 26);
  return s;
});
shot(6, CAMS, function (u, d, t) {
  var b = Math.sin(t * 3) * 12, i2 = halo(400, 590, 130, t) + chip(400, 600 + b, 1.75, Math.sin(t * 1.8) * 14);
  for (var i = 0; i < 6; i++) { var p = (t * 0.9 + i / 6) % 1, a = i * 1.05; i2 += op(1 - p, circle(400 + Math.cos(a) * (120 - 30 * Math.sin(p * 3.1)), 600 + Math.sin(a) * (90 - 24 * Math.sin(p * 3.1)), 9, "#f3f0b4", false, 2.4)); }
  return bigStom(t, { inner: i2 }) + check(530, 480, (u - 1.0) / 0.4) + tag("ولا كأن حاجة حصلت!", 320, 930, (u - 1.2) / 0.4, ORANGE, 32);
});
// ٧–٨: خيوط الكيراتين تحت الميكروسكوب
function keratin(t, kb, o) {
  o = o || {}; var s = "", X = [170, 320, 470];
  X.forEach(function (x, j) { var A = [], B = []; for (var y = 100; y <= 900; y += 10) { var a = y * 0.052 + j * 1.3 + t * 0.5; A.push([x + Math.sin(a) * 34, y]); B.push([x - Math.sin(a) * 34, y]); }
    [[B, "#cf9f7a"], [A, "#e7c19a"]].forEach(function (q) { s += ln(poly(q[0]), INK, 21) + ln(poly(q[0]), q[1], 15); });
    for (var i = 0; i < A.length - 1; i++) { var c = Math.cos((100 + i * 10) * 0.052 + j * 1.3 + t * 0.5); if (c < -0.25) s += ln(poly([B[i], B[i + 1]]), "#cf9f7a", 15); } });
  var n = 0; for (var g = 0; g < 2; g++) for (var r = 0; r < 5; r++) { var yy = 180 + r * 155 + g * 60, x0 = X[g] + 28, x1 = X[g + 1] - 28, kk = clamp(kb * 10 - n++); if (kk > 0) { s += line(x0, yy, x1, yy, INK, 13) + line(x0, yy, x1, yy, "#f0c419", 7) + pbub(x0 + 26, yy, kk, circle(0, 0, 17, "#f0c419", false, 3) + T("S", 0, 8, 22, INK, 900)) + pbub(x1 - 26, yy, kk, circle(0, 0, 17, "#f0c419", false, 3) + T("S", 0, 8, 22, INK, 900)); } }
  return s;
}
shot(7, CAMS, function (u, d, t) {
  var s = paper() + keratin(t, hb(u, d, 0.55, 0.85)) + tag("خيوط كيراتين", 320, 70, (u - 0.2 * d) / 0.4, OLIVE, 30) + nb("روابط كبريت", 320, 965, (u - 0.72 * d) / 0.4, 30);
  return s;
});
shot(8, CAMS, function (u, d, t) {
  var at_ = Math.abs(Math.sin(t * 4)), ex = 400 + 16 * at_, sc = "", op1 = 14 + 16 * at_;
  // إنزيم على شكل مقص بيحاول يقص
  function blade(a) { return G(0, 0, 1, P1("M-150 -10 L0 -14 L14 0 L0 14 L-130 12 Z", "#c3cdd2", 3.6) + ln("M10 0 L70 0", INK, 20) + ln("M10 0 L70 0", BLUE, 13) + '<circle cx="104" cy="0" r="34" fill="none" stroke="' + INK + '" stroke-width="20"/><circle cx="104" cy="0" r="34" fill="none" stroke="' + BLUE + '" stroke-width="13"/>', a); }
  var s = paper() + op(0.95, keratin(t * 0.4, 1)) + G(ex + 60, 490, 1.15, blade(op1) + blade(-op1) + circle(0, 0, 10, INK, false, 0));
  for (var i = 0; i < 4; i++) { var a = i * 1.57 + 0.6; s += op(1 - at_, ln("M" + f(260 + Math.cos(a) * 26) + " " + f(490 + Math.sin(a) * 26) + " L" + f(260 + Math.cos(a) * 54) + " " + f(490 + Math.sin(a) * 54), ORANGE, 6)); }
  return s + tag("الإنزيم اللي يفكها", 320, 80, (u - 0.2) / 0.4, BLUE, 30) + crossMark(470, 490, 2.2, (u - 1.0) / 0.35) + tag("مش عندك!", 320, 965, (u - 1.3) / 0.4, ORANGE, 38);
});
// ٩: على الأمعاء الدقيقة
shot(9, CAMS, function (u, d, t) {
  var p = lerp(pST, lerp(pSI, pCO, 0.72), hb(u, d, 0.05, 0.98)), z = 3.3, cx = 322, cy = 436, s = paper() + view(cx, cy, z, bodyG(t, { glow: u > d * 0.35 ? "gut" : 0 }) + chipJ(p, z, t, 62));
  var a = proj([362, 489], cx, cy, z);
  return s + lab(a[0], a[1], 480, 960, "الأمعاء الدقيقة", OLIVE, hb(u, d, 0.4, 0.6), 28);
});
// ١٠: جوه الأمعاء: الأكل بيتمتص والضفر نايم
shot(10, CAMS, function (u, d, t) {
  var s = R(-600, -600, 1840, 2200, "#d98a7c", 0) + '<rect x="-600" y="-600" width="1840" height="2200" fill="url(#hatch)" opacity=".5"/>' + R(-600, 330, 1840, 400, "#f9e3d6", 0), i;
  s += ln("M-20 150 H700 M-20 910 H700", INK, 26) + ln("M-20 150 H700 M-20 910 H700", "#b8483e", 19) + flow([[-20, 150], [700, 150]], t, 9, "#e8756a", 0.12, 7) + flow([[-20, 910], [700, 910]], t, 9, "#e8756a", 0.12, 7);
  for (i = -1; i < 10; i++) { var x = i * 76 + 10, w = Math.sin(t * 2 + i) * 8; s += P1("M" + (x - 32) + " 318 C" + (x - 30) + " 380 " + f(x - 26 + w) + " 430 " + f(x + w) + " 432 C" + f(x + 26 + w) + " 430 " + (x + 30) + " 380 " + (x + 32) + " 318 Z", GUTC, 3) + P1("M" + (x - 32) + " 742 C" + (x - 30) + " 680 " + f(x - 26 - w) + " 630 " + f(x - w) + " 628 C" + f(x + 26 - w) + " 630 " + (x + 30) + " 680 " + (x + 32) + " 742 Z", GUTC, 3); s += ln("M" + x + " 322 L" + f(x + w * 0.8) + " 412 M" + x + " 738 L" + f(x - w * 0.8) + " 648", "#b8483e", 5, ' opacity=".6"'); }
  s += R(-600, 296, 1840, 26, GUTC, 0) + R(-600, 738, 1840, 26, GUTC, 0);
  for (i = 0; i < 26; i++) { var p = (t * 0.32 + hash(i)) % 1, up = i % 2 ? 1 : -1, xx = hash(i + 40) * 640, yy = 530 + up * (20 + p * 350); s += op(p > 0.9 ? (1 - p) * 10 : 1, circle(xx, yy, 9 - p * 3, ["#e0a03a", "#8fae4a", "#c86a4a"][i % 3], false, 2.2)); }
  var cx = lerp(120, 480, clamp(u / d)); s += halo(cx, 530, 120, t) + chip(cx, 536 + Math.sin(t * 2) * 6, 1.45, -8 + Math.sin(t * 1.5) * 5) + zzz(cx + 60, 480, t, ease((u - 1.8) / 0.5));
  if (u > 0.5 * d) s += pbub(240, 850, (u - 0.62 * d) / 0.4, line(0, 0, 0, 130, INK, 9) + card(-138, -72, 276, 84, "#f8f2e4") + T("محطة الامتصاص", 0, -20, 29, BLUE, 800));
  s += tag("الأكل بيتمتص", 320, 235, (u - 0.5) / 0.4, OLIVE, 30);
  return s;
});
// ١١: القولون والخروج
shot(11, CAMS, function (u, d, t) {
  var p = lerp(pCO, 1, hb(u, d, 0.0, 0.8)), z = 3.0, cx = 322, cy = 470, s = paper() + view(cx, cy, z, bodyG(t, { glow: "col" }) + chipJ(p, z, t, 60)), n = 1 + Math.min(2, Math.floor(clamp(u / (0.45 * d)) * 2.99));
  s += G(110, 150, 1, card(-80, -90, 160, 180) + R(-80, -90, 160, 46, "#b8483e", 2.6, 14) + T("يوم", 0, -56, 30, "#fff", 800) + T(ar(n), 0, 62, 92, INK, 900));
  s += lab(proj([387, 455], cx, cy, z)[0], proj([387, 455], cx, cy, z)[1], 530, 200, "القولون", BLUE, hb(u, d, 0.15, 0.3), 28);
  s += op(hb(u, d, 0.78, 0.9), arrow(314, 830, 314, 930, ORANGE, 9, hb(u, d, 0.78, 0.95))) + tag("مع الفضلات", 480, 960, (u - 0.7 * d) / 0.4, OLIVE, 30);
  return s;
});
// ١٢: غالبًا مفيش مشكلة
shot(12, CAMS, function (u, d, t) {
  var P = lerpPose2(POSE.STAND, { tr: -90, th1: 93, sh1: 90, th2: 86, sh2: 90, ua1: 40, fa1: -62, ua2: 96, fa2: 92, hd: -3 }, ease((u - 1.0) / 0.6)), s = living(t);
  s += R(420, 150, 170, 210, "#cfe3ea", 3, 4) + line(505, 150, 505, 360, INK, 3) + line(420, 255, 590, 255, INK, 3) + R(406, 360, 198, 16, "#f3ead6", 2.4);
  s += person(220, FY - 316, 3.45, P, { who: WHO });
  s += check(480, 500, (u - 1.8) / 0.4) + tag("غالبًا مفيش مشكلة", 455, 620, (u - 2.0) / 0.4, OLIVE, 27);
  s += pbub(480, 780, (u - 0.4) / 0.4, card(-90, -62, 180, 124) + chip(0, 10, 0.85, Math.sin(t * 2) * 8));
  return s;
});
function lerpPose2(A, B, k) { var o = {}; for (var j in A) o[j] = lerp(A[j], B[j], clamp(k)); return o; }
// ١٣: المشكلة في اللي تحته
shot(13, CAMS, function (u, d, t) {
  var k = hb(u, d, 0.45, 0.75), mx = lerp(540, 330, k), my = lerp(820, 330, k), s = paper() + finger(320, 540, 1.7, t, {}), z = R(-200, -200, 400, 400, "#e9b596", 0) + P1("M-200 -200 H200 V-60 C80 -96 -80 -96 -200 -60 Z", NAILW, 5);
  for (var i = 0; i < 12; i++) z += germ(-120 + (i % 4) * 80, -30 + Math.floor(i / 4) * 62, 0.95, t, i);
  s += crossMark(320, 600, 1.8, u < 0.6 * d ? (u - 0.25 * d) / 0.35 : 0);
  s += line(mx + 100, my + 100, mx + 230, my + 260, INK, 40) + line(mx + 100, my + 100, mx + 230, my + 260, WOOD, 31) + inset(mx, my, 152, z, 1) + '<circle cx="' + f(mx) + '" cy="' + f(my) + '" r="152" fill="none" stroke="' + INK + '" stroke-width="20"/><circle cx="' + f(mx) + '" cy="' + f(my) + '" r="152" fill="none" stroke="#c9b27a" stroke-width="13"/>';
  return s + tag("تحت الضفر!", 180, 940, (u - 0.75 * d) / 0.4, ORANGE, 34);
});
// ١٤: قطاع جنبي في طرف الصباع
shot(14, CAMS, function (u, d, t) {
  var s = paper(), sk = "M-80 380 C120 372 300 380 420 420 C540 450 600 520 590 610 C580 720 440 790 260 800 L-80 806 Z";
  s += P1(sk, SKINB, 4.5) + '<path d="' + sk + '" fill="url(#hatch)" opacity=".35"/>' + P1("M-80 560 C60 540 200 560 300 590 C360 612 360 660 300 676 C200 700 60 700 -80 696 Z", "#f1e9d4", 3.4);
  s += '<path d="M-80 366 C120 352 330 356 470 420 L430 432 C320 390 120 388 -80 396 Z" fill="' + NAILP + '"/>';
  s += '<ellipse cx="500" cy="440" rx="120" ry="60" fill="url(#glowO)" opacity="' + f(0.6 + 0.2 * Math.sin(t * 4)) + '"/>' + P1("M-80 326 C140 306 420 320 620 420 L612 440 C420 352 140 344 -80 362 Z", NAILC, 4.5) + ln("M-60 340 C140 324 380 334 560 404", "#fff", 5, ' opacity=".8"');
  var Q = [[455, 402], [500, 428], [545, 442], [478, 446], [528, 474], [572, 470], [560, 508], [588, 452]]; Q.forEach(function (q, i) { var k = pop((u - 1.0 - i * 0.12) / 0.3); if (k > 0) s += germ(q[0], q[1], 0.52 * k, t, i); });
  s += lab(180, 328, 120, 190, "الضفر", BLUE, ease((u - 0.2) / 0.5), 28) + lab(505, 440, 460, 230, "المكان الضيق", ORANGE, ease((u - 0.6) / 0.5), 28) + lab(200, 640, 150, 900, "عضم الصباع", OLIVE, ease((u - 0.4) / 0.5), 24) + tag("بكتيريا مستخبية", 440, 800, (u - 1.9) / 0.4, ORANGE, 29);
  return s;
});
// ١٥–١٦: الدراسة
function crowd(x, y, w, n, k, col, sc) { var s = ""; for (var i = 0; i < 100; i++) { var on = i < n * k; s += personIcon(x + (i % 10) * w, y + Math.floor(i / 10) * w * 1.28, sc, on ? col : "#d8d1c0"); } return s; }
function personIcon(x, y, s, col) { return G(x, y, s, circle(0, -44, 14, col, false, 2.4) + P1("M-20 0 L-16 -26 C-14 -32 14 -32 16 -26 L20 0 Z", col, 2.4)); }
shot(15, CAMS, function (u, d, t) {
  var k = hb(u, d, 0.55, 0.82), s = paper() + nb("دراسة على ناس بتقرض ضوافرها", 320, 70, (u - 0.1) / 0.4, 23);
  s += crowd(110, 352, 47, 76, k, ORANGE, 0.8 * pop((u - 0.3) / 0.4));
  s += pbub(150, 215, (u - 0.32 * d) / 0.4, dropS(0, 12, 2.5, "#cfe6ee") + germ(-10, 22, 0.55, t, 1) + germ(16, 44, 0.5, t, 3) + germ(14, 4, 0.42, t, 5)) + tag("بكتيريا في اللعاب", 420, 215, (u - 0.38 * d) / 0.4, BLUE, 29);
  if (k > 0) s += T(ar(Math.round(76 * k)) + "٪", 320, 1000, 82, ORANGE, 900);
  return s;
});
shot(16, CAMS, function (u, d, t) {
  var k = hb(u, d, 0.35, 0.8), s = paper() + line(320, 180, 320, 900, INK, 3, ' stroke-dasharray="9 9"');
  s += tag("بيقرضوا", 480, 215, 1, ORANGE, 32) + tag("مش بيقرضوا", 160, 215, (u - 0.2) / 0.4, OLIVE, 32) + crowd(362, 340, 27, 76, 1, ORANGE, 0.5) + crowd(40, 340, 27, 26, k, OLIVE, 0.5 * pop((u - 0.2) / 0.4));
  s += T("٧٦٪", 484, 800, 76, ORANGE, 900) + (k > 0 ? T("~" + ar(Math.round(26 * k)) + "٪", 160, 800, 76, OLIVE, 900) : "") + tag("حوالي الربع بس", 160, 890, (u - 0.6 * d) / 0.4, OLIVE, 28);
  s += germ(420, 140, 0.8, t, 1) + germ(490, 120, 0.8, t, 2) + germ(560, 145, 0.8, t, 4) + germ(160, 130, 0.8, t, 5);
  return s;
});
// ١٧: بويضات الدبابيس
shot(17, CAMS, function (u, d, t) {
  var z = 1.42, cx = 320, cy = 355, s = paper() + view(cx, cy, z, bodyG(t, { open: u < d * 0.4 ? 0.7 : 0, glow: u > d * 0.5 ? "gut" : 0 }) + (function () { var g = ""; for (var i = 0; i < 6; i++) { var p = clamp((u - 0.3 - i * 0.16) / (d * 0.48)) * lerp(pSI, pCO, 0.6), q = along(JOUR, p); if (p > 0 && p < lerp(pSI, pCO, 0.59)) g += egg(q[0], q[1], 0.42, i * 50 + t * 60); } return g; })());
  var e = "", w = ""; for (var i = 0; i < 6; i++) e += egg(-55 + (i % 3) * 55, -26 + Math.floor(i / 3) * 56, 1.25, i * 37 + Math.sin(t * 2 + i) * 10);
  for (i = 0; i < 4; i++) w += worm(-10 + (i % 2) * 20, -70 + i * 46, 0.95, t, i);
  s += inset(112, 210, 100, R(-150, -150, 300, 300, "#e9c9b0", 0) + e, (u - 0.6) / 0.4) + tag("بويضات", 112, 350, (u - 0.9) / 0.4, OLIVE, 26);
  var gq = proj([345, 482], cx, cy, z); if (u > 0.45 * d) s += line(gq[0], gq[1], 530, 800, INK, 2.6, ' stroke-dasharray="8 7"');
  s += inset(518, 800, 104, R(-150, -150, 300, 300, "#f3c9bd", 0) + w, (u - 0.45 * d) / 0.4) + tag("ديدان الدبابيس", 478, 950, (u - 0.5 * d) / 0.4, ORANGE, 26);
  s += pbub(108, 820, (u - 0.8 * d) / 0.4, circle(0, 0, 92, "#2e3a55", false, 4) + '<path d="M22 -52 A44 44 0 1 0 46 26 A36 36 0 0 1 22 -52 Z" fill="#f3dc8c" stroke="' + INK + '" stroke-width="2.6"/>' + star(48, -24, 9, "#fff", t * 20) + star(-52, -30, 7, "#fff", 10)) + tag("هرش بالليل", 122, 950, (u - 0.84 * d) / 0.4, ORANGE, 26);
  return s;
});
// ١٨: التهاب الجلد
shot(18, CAMS, function (u, d, t) {
  var k = hb(u, d, 0.35, 0.95), j = 1 + 0.02 * k * Math.sin(t * 6), s = paper(), i;
  s += '<circle cx="320" cy="500" r="' + f(330 + 14 * Math.sin(t * 6)) + '" fill="url(#glowO)" opacity="' + f(k * 0.8) + '"/>' + finger(320, 520, 1.75 * j, t, { bite: 1, swell: k });
  for (i = 0; i < 6; i++) s += op(k * (0.5 + 0.5 * Math.sin(t * 6)), ln("M" + f(320 + Math.cos(-0.35 - i * 0.49) * 262) + " " + f(500 + Math.sin(-0.35 - i * 0.49) * 290) + " L" + f(320 + Math.cos(-0.35 - i * 0.49) * 300) + " " + f(500 + Math.sin(-0.35 - i * 0.49) * 330), RED, 9));
  return s + lab(424, 610, 530, 800, "جرح", RED, hb(u, d, 0.3, 0.5), 30) + tag("التهاب وورم", 180, 940, (u - 0.7 * d) / 0.4, ORANGE, 34);
});
// ١٩: إمتى تروح للدكتور
shot(19, CAMS, function (u, d, t) {
  var s = R(-600, -600, 1840, 1500, "#dfe8e4", 0) + '<rect x="-600" y="-600" width="1840" height="1500" fill="url(#grid)" opacity=".7"/>' + R(-600, FY, 1840, 700, "#c9cfc8", 0) + line(-600, FY, 1240, FY, INK, 3);
  var ache = { tr: -72 + Math.sin(t * 5) * 1.5, th1: 84, sh1: 98, th2: 96, sh2: 92, ua1: 92, fa1: -6, ua2: 76, fa2: 4, hd: 16 }, doc = hb(u, d, 0.6, 0.78), w0; ache = reachL(0, 0, ache, 21, -26); w0 = joints(ache); var a2 = reachL(0, 0, ache, 24, -18); ache.ua2 = a2.ua1; ache.fa2 = a2.fa1;
  s += person(200, FY - 226, 2.48, ache, { who: WHO, pale: 1 });
  s += '<ellipse cx="240" cy="628" rx="62" ry="54" fill="url(#glowO)" opacity="' + f(0.8 + 0.2 * Math.sin(t * 7)) + '"/>';
  s += person(lerp(860, 500, doc), FY - 226, 2.48, { tr: -88, th1: 90, sh1: 90, th2: 86, sh2: 90, ua1: 52, fa1: 6, ua2: 80, fa2: 60, hd: 6 }, { who: "dr3", coat: 1, flip: 1 });
  function ic(i, k, txt, inner) { return pbub(490 - i * 170, 300, k, card(-78, -84, 156, 172) + inner + T(txt, 0, 64, 25, INK, 800)); }
  s += pbub(320, 78, (u - 0.1 * d) / 0.4, card(-250, -64, 500, 156) + chip(130, 6, 1.3, 0) + T("حتة كبيرة", 130, 70, 27, INK, 800) + G(-120, 0, 1, P1("M-90 -8 C-90 -42 60 -52 96 -18 C104 -8 104 -2 96 6 C60 34 -90 26 -90 -8 Z", "#d5487a", 4) + ln("M-66 -20 C-30 -32 30 -32 62 -20", "#fff", 5, ' opacity=".7"')) + T("ضفر صناعي", -120, 70, 27, INK, 800));
  s += ic(0, (u - 0.36 * d) / 0.4, "وجع شديد", G(0, -20, 1.5, P1("M4 -34 L-20 6 L-2 6 L-8 34 L20 -8 L2 -8 Z", ORANGE, 2.4), Math.sin(t * 8) * 6));
  s += ic(1, (u - 0.47 * d) / 0.4, "ترجيع", G(0, -26, 1, circle(0, 0, 32, "#cbd68a", false, 3) + ln("M-16 -10 l10 6 l-10 5 M16 -10 l-10 6 l10 5", INK, 3.4) + E(0, 14, 10, 8, "#7a3a33", 2.4) + ln("M0 16 V" + f(42 + 4 * Math.sin(t * 8)), "#8fae4a", 12)));
  s += ic(2, (u - 0.55 * d) / 0.4, "صعوبة بلع", G(0, -26, 1, P1("M-30 -40 C-14 -20 -14 20 -26 42 L26 42 C14 20 14 -20 30 -40 Z", GUTC, 3) + chip(0, 0 + Math.sin(t * 7) * 2, 0.42, 80)));
  s += tag("للدكتور فورًا!", 330, 975, (u - 0.78 * d) / 0.4, RED, 38);
  return s;
});
// ٢٠: نيوزيلندا
function nz(s) { return G(0, 0, s, P1("M36 -150 C44 -132 50 -112 62 -98 C70 -84 92 -78 112 -80 C108 -62 94 -56 88 -40 C82 -16 66 4 52 14 C44 8 46 -8 38 -14 C26 -14 14 -22 14 -34 C30 -38 40 -56 42 -76 C46 -96 34 -124 24 -146 Z", OLIVE, 3.4) + P1("M34 22 C42 34 34 48 22 62 C8 80 -4 88 -12 108 C-24 128 -46 146 -74 142 C-92 138 -96 124 -84 112 C-58 92 -30 72 -8 46 C4 30 18 18 34 22 Z", OLIVE, 3.4) + ln("M20 38 C-4 74 -36 98 -66 124", "#f4efe0", 5, ' stroke-dasharray="5 7"')); }
shot(20, CAMS, function (u, d, t) {
  var s = R(-600, -600, 1840, 2200, "#cfdfe4", 0) + '<rect x="-600" y="-600" width="1840" height="2200" fill="url(#grid)" opacity=".5"/>', k = ease((u - 0.3) / 0.8);
  s += globe(lerp(320, 170, k), lerp(480, 230, k), lerp(230, 130, k), t * 4) + (k > 0.2 ? line(lerp(320, 230, k), lerp(480, 320, k), 300, 470, INK, 2.6, ' stroke-dasharray="8 7"') : "");
  if (k > 0.2) s += inset(370, 610, 250, R(-300, -300, 600, 600, "#8fbccb", 0) + ln("M-220 -120 q20 -12 40 0 t40 0 M120 90 q20 -12 40 0 t40 0 M-190 40 q20 -12 40 0 t40 0", "#d6e9ee", 5) + nz(1.35), (u - 0.5) / 0.4);
  var b = Math.abs(Math.sin(t * 4)) * 14; s += pbub(425, 560 - b, (u - 1.0) / 0.4, P1("M0 0 C-14 -30 -34 -44 -34 -70 A34 34 0 0 1 34 -70 C34 -44 14 -30 0 0 Z", RED, 3.4) + circle(0, -70, 13, "#fff", false, 2.4));
  return s + nb("نيوزيلندا", 370, 935, (u - 1.1) / 0.4, 36);
});
// طفل من قدام: a عمره (0 صغير، 1 كبير)، mouthHand 0..1 صباعه في بقه
function kid(x, y, h, t, o) {
  var a = o.a || 0, hr = lerp(0.135, 0.075, a), H = h, r = H * hr, neck = -H + r * 2.05, hip = -H * lerp(0.36, 0.48, a), sw = H * lerp(0.115, 0.1, a), g = "", c = o.col || "#d98a4a", hc = o.hair || "#4a3020", lw = H * lerp(0.075, 0.062, a), aw = H * 0.05, k = o.mh || 0, w = 3;
  [-1, 1].forEach(function (m) { g += ln("M" + f(m * sw * 0.5) + " " + f(hip) + " V" + f(-H * 0.03), INK, lw + 6) + ln("M" + f(m * sw * 0.5) + " " + f(hip) + " V" + f(-H * 0.03), o.pants || "#50647c", lw) + E(m * sw * 0.62, -H * 0.012, lw * 0.75, H * 0.022, "#f4efe0", 2.6); });
  var sy = neck + H * 0.05; g += ln("M" + f(-sw) + " " + f(sy) + " L" + f(-sw * 1.35) + " " + f(hip + H * 0.02), INK, aw + 6) + ln("M" + f(-sw) + " " + f(sy) + " L" + f(-sw * 1.35) + " " + f(hip + H * 0.02), SKINB, aw) + ln("M" + f(-sw) + " " + f(sy) + " L" + f(-sw * 1.16) + " " + f(lerp(sy, hip, 0.45)), c, aw + 3);
  g += R(-r * 0.25, neck - r * 0.2, r * 0.5, r * 0.5, SKINB, w) + P1("M" + f(-sw) + " " + f(neck + H * 0.05) + " C" + f(-sw * 0.95) + " " + f(neck + H * 0.01) + " " + f(-sw * 0.6) + " " + f(neck) + " " + f(-sw * 0.3) + " " + f(neck - 2) + " H" + f(sw * 0.3) + " C" + f(sw * 0.6) + " " + f(neck) + " " + f(sw * 0.95) + " " + f(neck + H * 0.01) + " " + f(sw) + " " + f(neck + H * 0.05) + " L" + f(sw * 1.02) + " " + f(hip + 6) + " H" + f(-sw * 1.02) + " Z", c, w + 0.4) + '<path d="M' + f(-sw) + ' ' + f(neck + H * 0.05) + ' H' + f(sw) + ' V' + f(hip + 4) + ' H' + f(-sw) + ' Z" fill="url(#hatch)" opacity=".5"/>';
  var hy = -H + r; g += circle(-r, hy + r * 0.1, r * 0.2, SKINB, false, 2.4) + circle(r, hy + r * 0.1, r * 0.2, SKINB, false, 2.4) + E(0, hy, r, r * 1.05, SKINB, w);
  g += P1("M" + f(-r * 1.05) + " " + f(hy) + " C" + f(-r * 1.3) + " " + f(hy - r * 1.5) + " " + f(r * 1.3) + " " + f(hy - r * 1.5) + " " + f(r * 1.05) + " " + f(hy) + " C" + f(r * 0.7) + " " + f(hy - r * 0.6) + " " + f(-r * 0.2) + " " + f(hy - r * 0.4) + " " + f(-r * 1.05) + " " + f(hy) + " Z", hc, w);
  if (o.girl) g = P1("M" + f(-r * 1.15) + " " + f(hy - r * 0.3) + " C" + f(-r * 1.6) + " " + f(hy + r) + " " + f(-r * 1.2) + " " + f(hy + r * 1.8) + " " + f(-r * 0.7) + " " + f(hy + r * 1.7) + " H" + f(r * 0.7) + " C" + f(r * 1.2) + " " + f(hy + r * 1.8) + " " + f(r * 1.6) + " " + f(hy + r) + " " + f(r * 1.15) + " " + f(hy - r * 0.3) + " Z", hc, w) + g;
  g += circle(-r * 0.38, hy + r * 0.08, r * 0.11, INK, false, 0) + circle(r * 0.38, hy + r * 0.08, r * 0.11, INK, false, 0) + ln("M" + f(-r * 0.28) + " " + f(hy + r * 0.5) + " q" + f(r * 0.28) + " " + f(r * 0.22) + " " + f(r * 0.56) + " 0", "#9a4a40", 3);
  var hx = lerp(sw * 1.35, r * 0.12, k), hyy = lerp(hip + H * 0.02, hy + r * 0.72 + Math.sin(t * 8) * 1.5 * k, k), ex = lerp(sw * 1.15, sw * 1.75, k), ey = lerp((sy + hip) / 2, sy + H * 0.12, k), dA = "M" + f(sw * 0.95) + " " + f(sy) + " L" + f(ex) + " " + f(ey) + " L" + f(hx) + " " + f(hyy);
  g += ln(dA, INK, aw + 6) + ln(dA, SKINB, aw) + circle(hx, hyy, aw * 0.62, SKINB, false, 0) + ln("M" + f(sw * 0.95) + " " + f(sy) + " L" + f(lerp(sw * 0.95, ex, 0.45)) + " " + f(lerp(sy, ey, 0.45)), c, aw + 3);
  return G(x, y, 1, g);
}
// ٢١: ألف طفل بيكبروا
shot(21, CAMS, function (u, d, t) {
  var s = paper() + R(-600, 800, 1840, 800, "#dcc79c", 0) + line(-600, 800, 1240, 800, INK, 3), A = [[545, 230, 0, "٥ سنين"], [385, 340, 0.45, "١٣ سنة"], [190, 480, 1, "٣٢ سنة"]];
  A.forEach(function (q, i) { var k = pop((u - 0.3 - i * 0.6) / 0.4); if (k > 0) s += G(q[0], 800, k, kid(0, 0, q[1] * (1 + 0.006 * Math.sin(t * 4 + i)), t, { a: q[2], mh: i < 1 ? 1 : 0, col: "#d98a4a" })) + tag(q[3], q[0], 870, (u - 0.5 - i * 0.6) / 0.4, BLUE, 26); });
  s += arrow(580, 945, 90, 945, ORANGE, 8, hb(u, d, 0.15, 0.85));
  s += nb("حوالي " + ar(Math.max(10, Math.round(100 * hb(u, d, 0.05, 0.5)) * 10)) + " طفل", 400, 130, (u - 0.1) / 0.4, 34);
  return s;
});
// ٢٢: اختبار الجلد
function forearm(x, y, n, t, k, sw) {
  var g = P1("M-78 330 C-84 180 -70 40 -52 -90 L52 -90 C70 40 84 180 78 330 Z", SKINB, 4) + '<path d="M30 -90 C52 40 58 180 54 330 L78 330 C84 180 70 40 52 -90 Z" fill="#d99a78" opacity=".35"/>';
  g += P1("M-54 -86 C-66 -120 -64 -160 -54 -190 L54 -190 C64 -160 66 -120 54 -86 Z", SKINB, 4); [-42, -14, 14, 42].forEach(function (fx, i) { var L_ = [64, 84, 78, 54][i]; g += R(fx - 13, -190 - L_, 26, L_ + 16, SKINB, 3.4, 13); }); g += R(-52, -192, 104, 26, SKINB, 0) + P1("M52 -120 C84 -136 96 -168 92 -190 C80 -198 68 -188 62 -170 Z", SKINB, 3.4) + ln("M-40 -88 q40 14 80 0", "#b97a5a", 3);
  for (var i = 0; i < 8; i++) { var px = i % 2 ? 28 : -28, py = -30 + Math.floor(i / 2) * 82, on = i < n; g += on && k > 0 ? E(px, py, (19 + 1.5 * Math.sin(t * 5 + i)) * k, 16 * k, "#e2665a", 2.6) + E(px, py, 9 * k, 7 * k, "#f6c9bb", 0) : ""; g += circle(px, py, 3.4, "#46698a", false, 0); }
  return G(x, y, 1, g);
}
shot(22, CAMS, function (u, d, t) {
  var k = hb(u, d, 0.5, 0.8), s = paper() + nb("اختبار حساسية الجلد", 320, 65, (u - 0.5 * d) / 0.4, 26);
  s += forearm(470, 560, 3, t, k) + forearm(170, 560, 4, t, k);
  s += pbub(470, 215, 1, tag("قرض أو مصّ", 0, 0, 1, OLIVE, 30)) + tag("لا ده ولا ده", 170, 215, (u - 0.4) / 0.4, ORANGE, 30);
  s += line(320, 150, 320, 900, INK, 3, ' stroke-dasharray="9 9"') + (k > 0 ? T(ar(Math.round(38 * k)) + "٪", 470, 975, 70, OLIVE, 900) + T(ar(Math.round(49 * k)) + "٪", 170, 975, 70, ORANGE, 900) : "") + pbub(585, 950, (u - 0.85 * d) / 0.4, arrow(0, -40, 0, 30, OLIVE, 10, 1));
  return s;
});
// ٢٣: مش معناه تشجع ابنك
shot(23, CAMS, function (u, d, t) {
  var s = living(t), wag = Math.sin(t * 7) * 12, mh = 1 - hb(u, d, 0.6, 0.85);
  s += R(60, 330, 210, 150, "#5c7a68", 3, 4) + ln("M84 380 h110 M84 410 h150 M84 440 h80", "#eef3ea", 4, ' opacity=".8"');
  s += person(180, FY - 316, 3.45, { tr: -88, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 20, fa1: -70 + wag, ua2: 96, fa2: 88, hd: 10 }, { who: "dr3", coat: 1 });
  s += kid(490, FY, 330, t, { a: 0.1, mh: mh, col: "#d98a4a" }) + crossMark(575, 485, 1.3, (u - 0.5 * d) / 0.35);
  s += bubble("ده مش معناه تشجعه!", 370, 175, (u - 0.35 * d) / 0.4, 32, -90);
  return s;
});
