// «ليه مراتك ممكن ترفضك النهارده»: مشهد لكل سطر (0 لـ21)، بستايل السكتش. العالم 640×1045، والنص (320, 522).
// الست رقم ٣ = w3()، والزوج = person() who "hub". سطور الهرمونات كلها على رسمة واحدة: chart().
var FY = 930, SKINB = "#e9b896", ES = "#d9642f", PR = "#3f74a8", HRT = "#c8474f", WALL = "#e9dfc6", WS = 1.28, MS2 = 3.9, HIP = 571;
function K(u, a, d) { return ease((u - a) / (d || 0.6)); }
function stroke(d, col, w, ex) { return '<path d="' + d + '" stroke="' + col + '" stroke-width="' + w + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function hatchBox(o) { return '<rect x="-600" y="-600" width="1840" height="2400" fill="url(#hatch)" opacity="' + (o || .15) + '"/>'; }
function roomW(col, t) { return paper() + R(-600, -600, 1840, 600 + FY, col, 0) + hatchBox(.13) + R(-600, FY, 1840, 800, "#cdb48c", 0) + '<rect x="-600" y="' + FY + '" width="1840" height="800" fill="url(#hatch)" opacity=".4"/>' + line(-600, FY, 1240, FY, INK, 3) + R(-600, FY - 22, 1840, 22, "#d8c9a6", 2); }
function pose(b, o) { var r = {}, k; for (k in POSE[b]) r[k] = POSE[b][k]; for (k in o || {}) r[k] = o[k]; return r; }
function reach(P, Tg) { var J = joints(P), S = J.S, dx = Tg[0] - S[0], dy = Tg[1] - S[1], d = Math.min(Math.hypot(dx, dy), LEN.ua + LEN.fa - 0.6), a0 = Math.atan2(dy, dx) * 180 / Math.PI, c = (LEN.ua * LEN.ua + d * d - LEN.fa * LEN.fa) / (2 * LEN.ua * d), al = Math.acos(Math.max(-1, Math.min(1, c))) * 180 / Math.PI, E1 = add(S, a0 + al, LEN.ua), o = {}; for (var k in P) o[k] = P[k]; o.ua1 = a0 + al; o.fa1 = Math.atan2(Tg[1] - E1[1], Tg[0] - E1[0]) * 180 / Math.PI; return o; }
// الزوج عند x، وشه شمال لو flip، وإيده عند نقطة W في العالم
function man(x, t, o) { o = o || {}; var fl = o.flip === false ? 1 : -1, P = pose("STAND", { hd: (o.hd || 0) + 2 * Math.sin(t * 1.7) }); if (o.to) P = reach(P, [(o.to[0] - x) / MS2 * fl, (o.to[1] - HIP) / MS2]); return person(x, HIP, MS2, P, { who: "hub", flip: fl < 0, eyes: o.eyes, mouth: o.mouth }); }
// الست واقفة عند x، والإيد عند نقطة في العالم
function wife(x, t, o) { o = o || {}; var q = { stand: 1 }, k; for (k in o) q[k] = o[k]; var m = o.flip ? -1 : 1; if (o.to) q.hand = [(o.to[0] - x) / WS * m, (o.to[1] - 945) / WS]; var g = w3(x, 945, WS, t, q); return o.flip ? flip(x, g) : g; }
// ══ الست رقم ٣ ══ o: smile, worry, shut, yawn, kneel (متربعة على الكنبة)، hand مكان إيدها (إحداثيات محلية)
var HR4 = "#9a4f2c", HR4D = "#6e3519", SWT = "#8e4a63", SWTD = "#6f3349", TR = "#7d8a55", TRD = "#626e40", SNK = "#f4efe0";
function w3(x, y, s, t, o) {
  o = o || {}; var g = "", b = Math.sin(t * 2.2) * 1.5, dy = o.kneel ? 182 : 0;
  if (o.kneel) g += limb3([[-6, -66], [92, -30], [-30, -16]], TRD, 40) + E(-44, -12, 22, 11, SNK, 2) + limb3([[0, -60], [100, -26], [-20, -14]], TR, 40) + E(-34, -10, 22, 11, SNK, 2) + line(30, -50, 90, -30, INK, 1.4, ' opacity=".4"');
  else {
    g += shape("M-30 -250 L-36 -14 L-4 -14 L2 -190 Z", TRD, true, 2.4) + shape("M-38 -14 C-40 -2 -6 -2 2 -10 L-4 -14 Z", SNK, false, 2);
    g += shape("M-16 -250 L30 -250 L36 -14 L2 -14 Z", TR, true, 2.4) + shape("M0 -14 C-2 -2 40 0 44 -8 L36 -14 Z", SNK, false, 2) + line(14, -236, 18, -30, INK, 1.4, ' opacity=".4"');
  }
  var u = limb3([[-6, -388], [-18, -310], [o.kneel ? 24 : -4, -240]], SWTD, 22) + circle(o.kneel ? 30 : -2, -234, 10, SKINB, false, 1.8);
  u += shape("M-28 -400 Q2 -414 32 -400 L42 -226 Q2 -212 -42 -222 Z", SWT, true, 2.4) + stroke("M-41 -238 Q2 -228 41 -242", INK, 1.8);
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
  h += (o.shut ? stroke("M23 -485 q7 6 14 0", INK, 2.6) : '<ellipse cx="30" cy="-484" rx="3.6" ry="' + f(4.4 * bl) + '" fill="' + INK + '"/>' + line(32, -489, 38, -492, INK, 1.6)) + (o.worry ? "" : line(22, -498, 40, -500, HR4D, 2.6));
  if (o.worry) h += line(20, -500, 36, -494, "#3a2418", 2.6);
  if (o.yawn) h += E(33, -456, 6, 4 + 5 * o.yawn, "#7a3a30", 1.8);
  else if (o.worry) h += stroke("M26 -453 q6 -7 13 -1", "#b8434f", 3);
  else if (o.smile) h += '<path d="M26 -458 q8 7 15 -1" stroke="#b8434f" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="20" cy="-466" r="7" fill="#f0a58e" opacity=".7"/>';
  else h += line(27, -456, 37, -457, "#b8434f", 3);
  var H = o.hand || [36, -226], sx = 12, sy = -386, hx = H[0], hy = H[1] - dy, L1 = 84, dx = hx - sx, dz = hy - sy, dd = Math.max(1, Math.hypot(dx, dz)), of = Math.sqrt(Math.max(0, L1 * L1 - dd * dd / 4)), ex = (sx + hx) / 2 - dz / dd * of, ey = (sy + hy) / 2 + dx / dd * of;
  if (ey < (sy + hy) / 2) { ex = (sx + hx) / 2 + dz / dd * of; ey = (sy + hy) / 2 - dx / dd * of; }
  u += h + limb3([[sx, sy], [ex, ey], [hx, hy]], SWT, 22) + circle(hx, hy, 11, SKINB, false, 2);
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '<g transform="translate(0 ' + f(dy + b) + ')">' + u + '</g></g>';
}
function calen(x, y, s, txt, t, fl) { var g = R(-62, -58, 124, 132, "#f8f2e4", 3, 8) + R(-62, -58, 124, 34, ORANGE, 3, 8) + circle(-30, -58, 6, INK, false, 0) + circle(30, -58, 6, INK, false, 0) + T(txt, 0, 44, 58, INK, 900); if (fl != null) g += '<g transform="translate(0 -24) scale(1 ' + f(Math.cos(fl * Math.PI)) + ')">' + R(-58, 0, 116, 94, "#fffaf0", 2.2, 3) + '</g>'; return G(x, y, s, g); }
function sofa(x, y) { return R(x - 220, y - 250, 440, 190, "#7d9a96", 3, 34) + R(x - 220, y - 250, 440, 190, "url(#hatch)", 0, 34) + R(x - 235, y - 112, 470, 82, "#92ada8", 3, 20) + R(x - 262, y - 180, 62, 156, "#6d8985", 3, 24) + R(x + 200, y - 180, 62, 156, "#6d8985", 3, 24) + R(x - 220, y - 26, 20, 28, WOOD, 2.4) + R(x + 200, y - 26, 20, 28, WOOD, 2.4); }
function plant(x, y, t) { var g = ""; for (var i = -2; i <= 2; i++) g += '<g transform="rotate(' + f(i * 22 + 3 * Math.sin(t * 1.5 + i)) + ')">' + shape("M0 0 C-22 -50 -16 -100 0 -130 C16 -100 22 -50 0 0 Z", OLIVE, true, 2.4) + '</g>'; return G(x, y - 76, 1, g) + shape("M" + (x - 38) + " " + (y - 80) + " H" + (x + 38) + " L" + (x + 28) + " " + y + " H" + (x - 28) + " Z", "#b9773f", true, 2.6); }
function frameP(x, y) { return R(x - 52, y - 64, 104, 128, WOOD, 3, 4) + R(x - 40, y - 52, 80, 104, "#dfe9ee", 2) + heart(x, y + 4, 1.1, HRT); }
function rise(x, y, w, h, t, n, col) { var s = ""; for (var i = 0; i < n; i++) { var p = (t * 0.32 + i / n) % 1; s += op(Math.sin(p * Math.PI), heart(x + w * Math.sin(i * 2.4) + 10 * Math.sin(t * 2 + i), y - h * p, 0.55 + 0.35 * ((i * 7) % 3) / 2, col || HRT)); } return s; }
function mol(x, y, s, col, t) { var hexa = function (a, b) { var P = []; for (var i = 0; i < 6; i++) { var q = Math.PI / 6 + i * Math.PI / 3; P.push([a + 20 * Math.cos(q), b + 20 * Math.sin(q)]); } return shape(poly(P) + " Z", col, false, 2.6); }; return G(x, y, s, hexa(-17, 0) + hexa(17.6, 0) + hexa(34.9, -30) + circle(-46, 14, 7, col, false, 2.2) + line(-34, 10, -40, 13, INK, 2.4), 8 * Math.sin(t * 1.3 + x)); }
function flash(x, y, s, t, a) { return G(x, y, s * (0.85 + 0.2 * Math.sin(t * 9 + x)), shape("M6 -34 L-16 6 L-2 6 L-8 34 L18 -8 L3 -8 L12 -34 Z", "#f0b429", false, 2.6), a || 0); }
function cloudG(x, y, s, col) { return G(x, y, s, shape("M-80 30 C-120 30 -118 -22 -76 -22 C-70 -64 -10 -70 4 -40 C30 -66 84 -44 74 -6 C112 -6 110 30 76 30 Z", col, true, 3)); }
function bulb(x, y, on) { return line(x, -200, x, y - 40, INK, 4) + (on ? '<circle cx="' + x + '" cy="' + y + '" r="' + f(130 * on) + '" fill="url(#glowW)"/>' : "") + shape("M" + (x - 50) + " " + (y) + " L" + (x - 22) + " " + (y - 42) + " H" + (x + 22) + " L" + (x + 50) + " " + y + " Z", "#c98f4a", true, 2.8) + circle(x, y + 8, 14, on ? "#fff0b0" : "#8b8478", false, 2.4); }
function dimR(k) { return '<rect x="-600" y="-600" width="1840" height="2400" fill="#141a2c" opacity="' + f(k) + '"/>'; }

// ══ رسمة الدورة المشتركة ══
var CE = [[1, .12], [4, .13], [8, .38], [11, .78], [13, 1], [14.5, .62], [16, .36], [19, .5], [21, .58], [24, .4], [27, .15], [28, .12]];
var CP = [[1, .05], [13, .05], [15, .16], [18, .62], [21, .92], [23, .78], [26, .26], [28, .06]];
function cv(C, d) {
  var n = C.length, i = 0, S = [], M = [], k; if (d <= C[0][0]) return C[0][1]; if (d >= C[n - 1][0]) return C[n - 1][1];
  for (k = 0; k < n - 1; k++) S.push((C[k + 1][1] - C[k][1]) / (C[k + 1][0] - C[k][0]));
  for (k = 0; k < n; k++) M.push(k === 0 || k === n - 1 || S[k - 1] * S[k] <= 0 ? 0 : 2 * S[k - 1] * S[k] / (S[k - 1] + S[k]));
  while (d > C[i + 1][0]) i++; var h = C[i + 1][0] - C[i][0], q = (d - C[i][0]) / h, q2 = q * q, q3 = q2 * q;
  return (2 * q3 - 3 * q2 + 1) * C[i][1] + (q3 - 2 * q2 + q) * h * M[i] + (3 * q2 - 2 * q3) * C[i + 1][1] + (q3 - q2) * h * M[i + 1];
}
var X0 = 78, X1 = 562, Y0 = 640, YH = 330;
function cx(d) { return lerp(X0, X1, (d - 1) / 27); }
function cy(C, d) { return Y0 - 14 - YH * cv(C, d); }
function curve(C, a, b, col, t, fade) {
  if (b <= a) return ""; var P = [], i, n = 70; for (i = 0; i <= n; i++) { var d = lerp(a, b, i / n); P.push([cx(d), cy(C, d) + 2.5 * Math.sin(t * 3 + d * 0.9)]); }
  var L_ = poly(P); return '<path d="' + L_ + ' L' + f(cx(b)) + ' ' + Y0 + ' L' + f(cx(a)) + ' ' + Y0 + ' Z" fill="' + col + '" opacity="' + (fade ? .06 : .2) + '"/>' + (fade ? stroke(L_, col, 4, ' opacity=".35" stroke-dasharray="4 12"') : stroke(L_, INK, 13) + stroke(L_, col, 8));
}
function bust(x, y, r, t, o) { var s = r / 62; return circle(x, y, r + 5, INK, false, 0) + clipD("M" + (x - r) + " " + y + " a" + r + " " + r + " 0 1 0 " + 2 * r + " 0 a" + r + " " + r + " 0 1 0 " + -2 * r + " 0 Z", R(x - r, y - r, 2 * r, 2 * r, "#dfe6dc", 0) + (o.back || "") + w3(x - 6 * s, y + 480 * s, s, t, { stand: 1, smile: o.smile, worry: o.worry, shut: o.shut, hand: [30, -330] })) + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="4"/>'; }
function meter(x, y, w, k, t) { k = clamp(k); var b = 1 + 0.07 * Math.sin(t * (3 + 5 * k)); return T("الرغبة", x + w / 2, y - 46, 30, INK, 900, "middle") + R(x, y - 14, w, 34, "#efe6d2", 3, 17) + (k > .03 ? R(x, y - 14, Math.max(34, w * k), 34, HRT, 3, 17) : "") + heart(x + Math.max(20, w * k), y + 5, (1.1 + 0.5 * k) * b, HRT); }
// o: d اليوم الحالي، eTo/pTo لحد فين مرسوم، mode 'all' مرسوم كله، desire، face
function chart(t, o) {
  var s = paper() + card(30, 220, 580, 505), i, d = o.d == null ? 0 : o.d;
  for (i = 0; i < 4; i++) s += line(X0, Y0 - 90 * (i + 1), X1, Y0 - 90 * (i + 1), "#d8ccb2", 1.6);
  s += line(X0 - 14, Y0, X1 + 16, Y0, INK, 3.4) + line(X0 - 14, Y0, X0 - 14, 262, INK, 3.4);
  if (o.band) s += '<rect x="' + f(cx(o.band[0])) + '" y="262" width="' + f(cx(o.band[1]) - cx(o.band[0])) + '" height="' + (Y0 - 262) + '" fill="#f2cf73" opacity="' + f(.35 + .12 * Math.sin(t * 3)) + '"/>';
  if (o.ghost !== 0) s += curve(CP, 1, 28, PR, t, 1) + curve(CE, 1, 28, ES, t, 1);
  s += curve(CP, 1, o.pTo == null ? d : o.pTo, PR, t) + curve(CE, 1, o.eTo == null ? d : o.eTo, ES, t);
  for (i = 1; i <= 28; i++) { var on = d && i <= d + .3; s += R(cx(i) - 7.4, Y0 + 14, 14.8, 24, i <= 5 ? (on ? "#c8474f" : "#e5b9b4") : on ? "#d9b34a" : "#efe6d2", 1.6, 3); }
  [1, 7, 14, 21, 28].forEach(function (q) { s += T(ar(q), cx(q), Y0 + 70, 26, INK, 800); });
  if (d) { s += line(cx(d), 262, cx(d), Y0, INK, 2.4, ' stroke-dasharray="6 7"') + [[CP, PR], [CE, ES]].map(function (q) { return circle(cx(d), cy(q[0], d), 13 + 2 * Math.sin(t * 6), q[1], false, 3.4); }).join(""); }
  if (o.desire != null) s += bust(130, 880, 88, t, o.face || {}) + meter(260, 905, 310, o.desire, t);
  return s;
}
function names(k1, k2) { return tag("الإستروجين", 180, 170, k1, ES, 32) + tag("البروجسترون", 450, 170, k2, PR, 32); }

// ══════════════ المشاهد ══════════════
// 0: في السرير (منظور من فوق): النهارده مدياله ضهرها، وبعد كام يوم هي اللي بتلف وتمسك إيده
function bedTop(t, mid, warm) {
  var s = R(-600, -600, 1840, 2400, "#b99a6c", 0) + hatchBox(.2), i, b = 4 * Math.sin(t * 1.6);
  s += R(8, 150, 624, 96, "#8a5f3a", 4, 26) + R(26, 168, 588, 60, "#a37547", 2.4, 16) + R(22, 232, 596, 1100, "#f4efe0", 4, 18);
  s += [170, 470].map(function (x) { return R(x - 136, 262, 272, 250, "#dfe9ee", 3.4, 46) + stroke("M" + (x - 104) + " 300 q20 14 14 40 M" + (x + 104) + " 300 q-20 14 -14 40 M" + (x - 104) + " 478 q22 -10 18 -34", "#a9bcc6", 3); }).join("") + mid;
  s += '<path d="M14 ' + f(664 + b) + ' C120 ' + f(636 - b) + ' 220 ' + f(652 + b) + ' 320 ' + f(676 - b) + ' C430 ' + f(650 + b) + ' 530 ' + f(640 - b) + ' 626 ' + f(664 + b) + ' L640 1400 L0 1400 Z" fill="#8d7aa8" stroke="' + INK + '" stroke-width="4"/>';
  s += '<path d="M14 ' + f(664 + b) + ' C120 ' + f(636 - b) + ' 220 ' + f(652 + b) + ' 320 ' + f(676 - b) + ' C430 ' + f(650 + b) + ' 530 ' + f(640 - b) + ' 626 ' + f(664 + b) + ' L630 724 C520 700 430 712 320 738 C220 712 120 698 10 724 Z" fill="#f8f2e4" stroke="' + INK + '" stroke-width="3"/>';
  for (i = 0; i < 9; i++) s += heart(70 + (i % 3) * 250 + (Math.floor(i / 3) % 2) * -40 + 20, 800 + Math.floor(i / 3) * 95, .8, "#a493bd");
  return s + stroke("M150 750 C190 860 170 960 200 1060 M470 750 C440 860 470 960 440 1060 M320 745 C316 860 326 960 320 1080", INK, 2.4, ' opacity=".35"');
}
shot(0, camMove([320, 522, .96], [320, 510, 1.0]), function (u, d, t) {
  var M = d * 0.43, k = K(u, M + .1, .5), dy = Math.max(0, Math.min(3.99, (u - M + .3) / .2)), q = lerp(-1, 1, k), h = K(u, M + .45, .5), HS = 4.6, mx = 482, hy = 772, br = 2 * Math.sin(t * 1.6);
  if (Math.abs(q) < .08) q = q < 0 ? -.08 : .08;
  var wx = 172, hand = [lerp(400, 338, h), lerp(610, 602, h)], P = pose("STAND", { hd: 2 + 2 * Math.sin(t * 1.5) }); P = reach(P, [-(hand[0] + 12 - mx) / HS, (hand[1] - hy) / HS]);
  var W = w3(0, 0, 1.52, t, { shut: k < .5, worry: k < .5, smile: k >= .5, hand: k < .5 ? [46, -372] : [lerp(60, (hand[0] - 10 - wx) / 1.52, h), lerp(-340, (hand[1] + 6 - 1130) / 1.52, h)] });
  var s = bedTop(t, person(mx, hy + br, HS, P, { who: "hub", flip: 1 }) + '<g transform="translate(' + wx + ' 1130) scale(' + f(q) + ' 1)">' + W + '</g>');
  s += dimR(lerp(.24, .0, k)) + calen(320, 178, 1.0, ar(4 + Math.floor(dy)), t, k > 0 && k < 1 ? (dy % 1) : null);
  if (u < M + .1) s += tag("النهارده", 320, 62, (u - .2) / .3, "#6b6258", 34) + qMark(560, 300, (u - .6) / .3, t, .6);
  else s += tag("بعد كام يوم", 320, 62, (u - M - .1) / .3, HRT, 34) + op(h, rise(328, 560, 46, 230, t, 6));
  return s;
});
// 1: إيه اللي اتغير؟
shot(1, camMove([320, 530, 1.02], [320, 480, 1.14]), function (u, d, t) {
  var s = roomW(WALL, t), i; for (i = 0; i < 5; i++) { var p = (t * .5 + i / 5) % 1; s += op(Math.sin(p * Math.PI) * 1.4, G(lerp(620, 20, p), 330 + 90 * Math.sin(i * 2.2 + p * 5), .75, calen(0, 0, 1, ar(4 + i), t), 24 * Math.sin(t * 2 + i))); }
  return s + man(320, t, { flip: false, to: [352 + 6 * Math.sin(t * 9), 262], hd: -10 }) + qMark(500, 260, (u - .1) / .3, t, 1) + qMark(140, 330, (u - .35) / .3, t, .7) + qMark(530, 520, (u - .5) / .3, t, .6);
});
// 2: الدورة، ٢٨ يوم
shot(2, camMove([320, 520, .96], [320, 520, 1.04]), function (u, d, t) {
  var s = paper(), n = clamp((u - .3) / (d * .72)) * 28, i; s += circle(320, 510, 292, "#f8f2e4", false, 3) + circle(320, 510, 222, "#e6e3cf", true, 3);
  s += clipD("M98 510 a222 222 0 1 0 444 0 a222 222 0 1 0 -444 0 Z", w3(300, 940, 1.12, t, { stand: 1, smile: 1, hand: [58, -330] }));
  s += '<circle cx="320" cy="510" r="222" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  for (i = 0; i < 28; i++) { var a = -Math.PI / 2 + i / 28 * 6.2832, on = i < n; s += circle(320 + 257 * Math.cos(a), 510 + 257 * Math.sin(a), on ? 25 : 21, on ? (i < 5 ? "#c8474f" : i > 10 && i < 15 ? "#e9a23b" : "#8fa8a0") : "#efe6d2", false, 2.4) + T(ar(i + 1), 320 + 257 * Math.cos(a), 519 + 257 * Math.sin(a), 24, on ? "#fff" : "#8b8274", 800); }
  return s + tag("حوالي ٢٨ يوم", 320, 900, (u - d * .55) / .4, ORANGE, 44) + tag("دورة الشهر", 320, 140, (u - .5) / .4, INK, 36);
});
// 3: هرمونين زي الموج
shot(3, camMove([320, 522, .94], [320, 522, .975]), function (u, d, t) {
  var k = clamp((u - .5) / (d * .75)) * 28, s = chart(t, { ghost: 0, eTo: Math.max(1, k), pTo: Math.max(1, k) }) + names((u - .9) / .4, (u - 1.3) / .4), i, j;
  for (j = 0; j < 2; j++) { var P = []; for (i = 0; i <= 40; i++) P.push([i * 19 - 60, 850 + j * 50 + 26 * Math.sin(i * .42 + t * (2.4 - j * .7) + j * 2)]); s += '<path d="' + poly(P) + ' L720 1300 L-60 1300 Z" fill="' + (j ? PR : ES) + '" opacity=".75"/>' + stroke(poly(P), INK, 3.4); }
  return s + G(320, 838 + 26 * Math.sin(16 * .42 + t * 2.4 + 1), 1, shape("M-60 -10 H60 L40 24 H-40 Z", WOOD, true, 3) + line(0, -10, 0, -92, INK, 5) + shape("M6 -90 L52 -24 H6 Z", "#f8f2e4", false, 2.6), 8 * Math.cos(t * 2.4));
});
// 4 و5: كل هرمون لوحده
function hormone(u, d, t, col, name, up) {
  var k = K(u, d * .45, 1.0), s = roomW(up ? "#f1dfc2" : "#d5dfe6", t), i; s += up ? sunS(520, 210, 52, t) : circle(520, 210, 54, "#f4efdc", false, 3) + circle(544, 194, 46, "#d5dfe6", false, 0) + star(420, 190, 12, "#f4efdc", 0) + star(600, 320, 10, "#f4efdc", 0);
  s += wife(190, t, up ? { smile: 1, hand: [40, -400] } : { shut: 1, hand: [34, -330] });
  for (i = 0; i < 7; i++) { var p = (t * .22 + i / 7) % 1; s += op(Math.sin(p * Math.PI) * 1.5, mol(330 + 120 * Math.sin(i * 1.9 + p * 2), lerp(up ? 860 : 330, up ? 330 : 860, p), .85, col, t)); }
  var v = up ? lerp(.25, .92, k) : lerp(.8, .25, k), hh = 420; s += R(505, 420, 74, hh, "#f8f2e4", 3.4, 37) + R(505, 420 + hh * (1 - v), 74, hh * v, HRT, 3, 37) + heart(542, 420 + hh * (1 - v), 2 * (1 + .08 * Math.sin(t * (up ? 8 : 3))), HRT) + T("الرغبة", 542, 890, 34, INK, 900);
  s += arrow(470, up ? 700 : 560, 470, up ? 560 : 700, col, 9, K(u, d * .5, .6));
  return s + tag(name, 250, 145, (u - .5) / .35, col, 46);
}
shot(4, camMove([320, 530, 1.0], [330, 520, 1.07]), function (u, d, t) { return hormone(u, d, t, ES, "الإستروجين", 1); });
shot(5, camMove([330, 520, 1.07], [320, 530, 1.0]), function (u, d, t) { return hormone(u, d, t, PR, "البروجسترون", 0); });
// 6: أول أيام الدورة
shot(6, camMove([320, 522, .94], [320, 522, .975]), function (u, d, t) {
  var q = lerp(1, 4, clamp(u / d)), s = chart(t, { d: q, band: [1, 5.5], desire: .16, face: { shut: 1, worry: 1 } });
  return s + tag("أول أيام الدورة", 320, 160, (u - .2) / .35, HRT, 38) + tag("أقل مستوى", 335, 480, (u - 1.4) / .35, INK, 36) + arrow(255, 520, 165, 590, INK, 6, K(u, 1.5, .4));
});
// 7: مغص وصداع وتعب
shot(7, camMove([320, 560, 1.0], [320, 600, 1.1]), function (u, d, t) {
  var s = roomW(WALL, t) + frameP(130, 280) + bulb(480, 210, .9) + sofa(320, FY + 10), sx = 285, sy = 838, S = 1.38;
  s += pillow(215, 760, 150, 70, -62, "#d9b34a") + w3(sx, sy, S, t, { kneel: 1, worry: 1, shut: 1, hand: [44, -100] });
  var bx = sx + 48 * S, by = sy - 92 * S; s += G(bx, by, 1.15, R(-10, -56, 20, 18, "#8c3a34", 2.4, 4) + R(-36, -42, 72, 88, HRT, 3, 18) + line(-20, -22, 20, -22, "#8c3a34", 3) + line(-20, 0, 20, 0, "#8c3a34", 3) + line(-20, 22, 20, 22, "#8c3a34", 3)) + circle(bx - 34, by + 8, 14, SKINB, false, 2.4);
  s += op(K(u, .9, .3), flash(bx + 78, by - 8, 1, t, 20) + flash(bx + 66, by + 62, .8, t, 60)) + op(K(u, 1.4, .3), flash(sx + 80, sy - 500, 1.0, t, 25) + flash(sx - 78, sy - 480, .9, t, -25));
  s += tag("مغص", 520, 600, (u - .9) / .3, HRT, 34) + tag("صداع", 480, 345, (u - 1.4) / .3, HRT, 34) + tag("تعب", 135, 520, (u - 1.9) / .3, HRT, 34);
  return s + tag("محتاجة ترتاح", 320, 990, (u - 3.1) / .35, OLIVE, 38);
});
// 8: الإستروجين بيعلى
shot(8, camMove([320, 522, .94], [320, 522, .975]), function (u, d, t) {
  var q = lerp(4, 11.4, ease(u / (d * .9))), s = chart(t, { d: q, desire: lerp(.18, .7, (q - 4) / 7.4), face: { smile: q > 8 } });
  return s + tag("الإستروجين بيعلى", 320, 160, (u - .3) / .35, ES, 38) + arrow(cx(q) - 75, cy(CE, q) + 60, cx(q) - 75, cy(CE, q) - 50, ES, 9, K(u, .5, .4));
});
// 9: القمة والتبويض
shot(9, camMove([320, 522, .94], [320, 522, .975]), function (u, d, t) {
  var q = lerp(11.4, 13, ease(u / 1.4)), s = chart(t, { d: q, band: [11, 15], desire: .9, face: { smile: 1 } }), k = K(u, 2.3, 1.1);
  s += tag("أعلى نقطة", 205, 160, (u - 1.3) / .35, ES, 40) + ring(cx(13), cy(CE, 13), 34, t, K(u, 1.4, .5));
  var ov = shape("M-96 10 C-100 -56 -40 -84 20 -76 C76 -68 92 -20 80 24 C66 74 -10 84 -52 68 C-82 58 -94 40 -96 10 Z", "#eec3b4", true, 3.4) + circle(-46, 26, 15, "#f6dcd0", false, 2.2) + circle(-8, 48, 11, "#f6dcd0", false, 2.2) + circle(-50, -22, 11, "#f6dcd0", false, 2.2) + circle(30, -14, 38 - 8 * k, "#f8e6c4", false, 3);
  ov += stroke("M112 -96 C92 -70 98 -40 118 -20 M126 -104 C140 -80 140 -50 126 -26", "#c97f70", 7) + G(lerp(30, 104, k), lerp(-14, -56, k), 1, circle(0, 0, 20, "#f0a04b", false, 3) + circle(4, -3, 7, "#c4532c", false, 1.6)) + (k > .1 && k < 1 ? sparkle(66, -40, t, 1, 5, 40) : "");
  return s + inset(450, 545, 142, ov, (u - 1.9) / .4) + tag("البويضة بتخرج", 450, 715, (u - 2.4) / .35, BLUE, 32);
});
// 10: هي اللي بتقرّب
shot(10, camMove([320, 540, 1.0], [320, 500, 1.1]), function (u, d, t) {
  var k = K(u, 1.9, .8), x = lerp(130, 215, k), H = [lerp(230, 352, k), lerp(640, 575, k)], s = roomW("#f1dfc2", t) + sunS(540, 200, 46, t) + frameP(95, 260) + plant(610, FY + 4, t);
  s += man(478, t, { to: [H[0] + 14, H[1] + 4], mouth: k > .5 }) + wife(x, t, { smile: 1, to: H });
  s += G(300, 130, 1, R(-90, -26, 180, 52, "#f8f2e4", 3, 10) + R(90, -12, 12, 24, INK, 0, 3) + [0, 1, 2, 3].map(function (i) { return op(K(u, .5 + i * .25, .2), R(-80 + i * 42, -17, 34, 34, OLIVE, 0, 4)); }).join("")) + T("طاقتها", 300, 88, 32, INK, 900);
  return s + op(k, rise(345, 480, 80, 230, t, 7)) + ring(H[0] + 6, H[1], 46, t, K(u, 2.9, .5));
});
// 11: دراسة ٦٨ ست و٢٤٪
shot(11, camMove([320, 530, .95], [320, 530, .975]), function (u, d, t) {
  var s = paper() + card(30, 120, 580, 270), i, C = ["#8e4a63", "#7d9a96", "#d9b34a", "#8d7aa8"]; for (i = 0; i < 68; i++) { var x = 70 + (i % 17) * 31.2, y = 165 + Math.floor(i / 17) * 52; s += op(K(u, .2 + i * .014, .15), G(x, y + 2 * Math.sin(t * 3 + i), 1, shape("M-11 30 L-5 8 H5 L11 30 Z", C[(i * 7) % 4], false, 1.6) + circle(0, 0, 9, SKINB, false, 1.6) + '<path d="M-9 2 C-12 -14 12 -14 9 2 C6 -6 -6 -6 -9 2 Z" fill="#2b1d16"/>')); }
  s += tag("٦٨ ست", 320, 395, (u - .9) / .35, INK, 38);
  var k = K(u, 1.7, .9), B = 940, h = 270; s += line(70, B, 570, B, INK, 4) + R(120, B - h * k, 140, h * k, "#a9a294", 3.4, 4) + R(380, B - h * 1.24 * k, 140, h * 1.24 * k, HRT, 3.4, 4) + '<rect x="380" y="' + f(B - h * 1.24 * k) + '" width="140" height="' + f(h * 1.24 * k) + '" fill="url(#hatchW)"/>';
  s += line(110, B - h * k, 530, B - h * k, INK, 2.6, ' stroke-dasharray="8 8"') + T("باقي الأيام", 190, B + 42, 32, INK, 900) + T("قرب التبويض", 450, B + 42, 32, HRT, 900) + heart(450, B - 130, 2.2 * (1 + .08 * Math.sin(t * 6)) * Math.max(.01, k), "#f8dcd6");
  return s + numBox("+٢٤٪", 450, B - h * 1.24 - 60, (u - 2.8) / .4, 52);
});
// 12: كانوا مانعين الحمل
shot(12, camMove([320, 530, 1.0], [325, 510, 1.06]), function (u, d, t) {
  var s = roomW("#dfe6dc", t) + wife(170, t, { smile: 1, hand: [66, -400 + 6 * Math.sin(t * 3)] }), k = pop((u - .5) / .4), i, g = R(-135, -120, 270, 250, "#f8f2e4", 3.4, 12) + R(-135, -120, 270, 54, BLUE, 3.4, 12);
  for (i = 0; i < 20; i++) { var X = -104 + (i % 5) * 52, Y = -40 + Math.floor(i / 5) * 42; g += T(ar(i + 5), X, Y + 9, 26, INK, 700); if (i > 5 && i < 10) g += op(K(u, 2.2 + i * .04, .2), '<circle cx="' + X + '" cy="' + Y + '" r="20" fill="none" stroke="' + ORANGE + '" stroke-width="3.4"/>'); }
  s += G(440, 700, Math.max(.01, k), g) + crossMark(440, 715, 2, (u - 2.9) / .3) + tag("محدش كان بيحسبها", 420, 880, (u - 3.1) / .35, ORANGE, 32);
  s += pbub(440, 330, (u - .9) / .35, shape("M0 -120 C40 -92 80 -88 108 -90 C112 10 84 86 0 128 C-84 86 -112 10 -108 -90 C-80 -88 -40 -92 0 -120 Z", BLUE, true, 4) + circle(0, -8, 58, "#f8f2e4", false, 3) + circle(0, -10, 30, SKINB, false, 2.6) + stroke("M-6 -40 q10 -12 14 2", INK, 3) + circle(-10, -14, 3.4, INK, false, 0) + circle(10, -14, 3.4, INK, false, 0) + stroke("M-7 0 q7 7 14 0", "#b8434f", 3) + line(-42, 34, 42, -50, ORANGE, 9));
  return s + tag("مانعين الحمل", 440, 165, (u - 1.1) / .35, BLUE, 36);
});
// 13: البروجسترون بيعلى
shot(13, camMove([320, 522, .94], [320, 522, .975]), function (u, d, t) {
  var k = ease(u / (d * .8)), q = lerp(14.5, 21, k), s = chart(t, { d: q, desire: lerp(.75, .34, k), face: { shut: k > .5 } });
  return s + tag("بعد التبويض", 320, 92, (u - .1) / .3, INK, 34) + tag("البروجسترون بيعلى", 320, 168, (u - .9) / .3, PR, 32) + arrow(cx(q) + 60, cy(CP, q) + 100, cx(q) + 60, cy(CP, q) - 10, PR, 9, K(u, .8, .4));
});
// 14: الاتنين بينزلوا والمزاج بيتقلب
shot(14, camMove([320, 522, .94], [320, 522, .975]), function (u, d, t) {
  var k = ease(u / (d * .7)), q = lerp(22, 27.6, k), c = K(u, 2.6, .5), s = chart(t, { d: q, band: [23, 28], desire: lerp(.4, .18, k), face: { worry: 1 } }), i;
  s += tag("قبل الدورة الجاية", 320, 160, (u - .2) / .35, INK, 38) + arrow(516, 285, 516, 385, ES, 9, K(u, 1.6, .4)) + arrow(550, 285, 550, 385, PR, 9, K(u, 1.8, .4));
  if (c > 0) { s += op(c, cloudG(140, 772 + 5 * Math.sin(t * 2), .85, "#8b93a0") + flash(222, 838, .8, t, 10)); for (i = 0; i < 6; i++) { var p = (t * 1.4 + i / 6) % 1; s += op(c * (1 - p), line(78 + i * 24, 804 + 60 * p, 74 + i * 24, 820 + 60 * p, PR, 4)); } }
  return s;
});
// 15: نفس الست ونفس الحب
shot(15, camMove([320, 520, 1.0], [320, 510, 1.05]), function (u, d, t) {
  var s = paper() + R(-600, -600, 920, 2400, "#f3d9b4", 0) + R(320, -600, 920, 2400, "#c9d8e4", 0) + hatchBox(.12), j, i;
  for (j = 0; j < 2; j++) { var P = [], x0 = j ? 320 : -80; for (i = 0; i <= 24; i++) P.push([x0 + i * (400 / 24), (j ? 800 : 520) + (j ? 12 : 46) * Math.sin(i * .5 + t * 2.4)]); s += '<path d="' + poly(P) + ' L' + (x0 + 400) + ' 1500 L' + x0 + ' 1500 Z" fill="' + (j ? PR : ES) + '" opacity=".45"/>' + stroke(poly(P), j ? PR : ES, 6); }
  s += w3(150, 1010, 1.3, t, { stand: 1, smile: 1, hand: [62, -400] }) + flip(490, w3(490, 1010, 1.3, t, { stand: 1, shut: 1, hand: [34, -330] })) + line(320, -100, 320, 1200, INK, 5);
  s += tag("من أسبوع", 160, 150, (u - 2.9) / .35, ES, 36) + tag("النهارده", 480, 150, (u - 2.2) / .35, PR, 36);
  return s + '<circle cx="320" cy="430" r="120" fill="url(#glowW)"/>' + heart(320, 432, 3.4 * (1 + .07 * Math.sin(t * 5)) * Math.max(.01, pop((u - .9) / .4)), HRT) + tag("نفس الحب", 320, 560, (u - 1.2) / .35, HRT, 34);
});
// 16: كل ست مختلفة
shot(16, camMove([320, 522, .94], [320, 522, .975]), function (u, d, t) {
  var s = roomW(WALL, t), W = [[110, "#8e4a63", 1.0, .5], [320, "#8fa47e", .35, .9], [528, "#d9a43a", 1.3, .3]], i, j;
  s += mama3(300, 945, 1.1, t, { smile: 1 }) + w3(90, 945, 1.1, t, { stand: 1, smile: 1, hand: [40, -330] }) + mom(495, 945, 1.1, t, { smile: 1 });
  for (i = 0; i < 3; i++) { var P = [], w = W[i]; for (j = 0; j <= 30; j++) P.push([-72 + j * 4.8, -36 * w[2] * Math.sin(j * .21 * (1 + w[3]) + i * 1.4 + t * 1.6) * (.5 + .5 * Math.sin(j * .1 + i))]); s += pbub(w[0], 225 + (i === 1 ? -20 : 0), (u - 1.5 - i * .3) / .35, R(-90, -66, 180, 132, "#f8f2e4", 3, 14) + line(-76, 46, 76, 46, INK, 2.4) + stroke(poly(P), INK, 10) + stroke(poly(P), w[1], 6)); }
  return s + tag("كل ست مختلفة", 320, 90, (u - 2.4) / .35, ORANGE, 38);
});
// 17: التعب وقلة النوم والزعل
function plates(t) { var g = ""; for (var i = 0; i < 5; i++) g += E(Math.sin(i * 2 + t * .8) * 3, 44 - i * 15, 56 - i * 3, 12, i % 2 ? "#dfe9ee" : "#f8f2e4", 2.6); return g + shape("M-26 -34 H22 L16 -66 H-20 Z", "#d9b34a", true, 2.6) + stroke("M22 -58 q20 2 0 18", INK, 4); }
function backs(t) { var one = function (c, hc) { return shape("M-8 60 C-10 16 4 -4 26 -4 C46 0 48 30 46 60 Z", c, true, 2.6) + circle(28, -30, 22, SKINB, false, 2.6) + '<path d="M8 -26 C2 -58 42 -62 48 -36 C36 -44 22 -42 14 -26 Z" fill="' + hc + '" stroke="' + INK + '" stroke-width="2"/>' + stroke("M40 -14 q-5 -5 -9 0", "#b8434f", 2.6); }; return G(14, 0, 1, one("#4f7f6b", "#3b271c")) + '<g transform="translate(-14 0) scale(-1 1)">' + one(SWT, HR4) + '</g>' + flash(0, -54, .7, t); }
shot(17, camMove([320, 522, .94], [320, 522, .975]), function (u, d, t) {
  var A = [.15, .9, 1.7], s = paper(), k = K(u, 2.9, .5), C = [["التعب", ORANGE], ["قلة النوم", BLUE], ["الزعل", HRT]], i;
  for (i = 0; i < 3; i++) { var x = 115 + i * 205, kk = (u - A[i]) / .35; s += pbub(x, 300, kk, card(-92, -130, 184, 270) + T(C[i][0], 0, 118, 36, C[i][1], 900) + G(0, -12, 1.15, i === 0 ? plates(t) : i === 1 ? circle(0, 0, 58, "#2f3b57", false, 3) + shape("M10 -36 A38 38 0 1 0 34 18 A30 30 0 1 1 10 -36 Z", "#f2d98a", false, 2.4) + star(-26 + 0, -26, 7, "#fff", t * 20) + zzz(40, -60, t, 1, INK) : backs(t))); s += stroke("M" + x + " 446 C" + x + " 540 320 520 320 " + f(600), C[i][1], 6, ' stroke-dasharray="14 12" stroke-dashoffset="' + f(-t * 60) + '" opacity="' + f(clamp(kk)) + '"'); }
  s += heart(320, 775, 6.2 * (1 + .03 * (1 - k) * Math.sin(t * 6)), k > .5 ? "#b98a86" : HRT);
  s += op(K(u, 2.6, .3), stroke("M" + (320 - 50) + " " + f(lerp(700, 735, k)) + " v-40 a50 50 0 0 1 100 0 v40", INK, 24) + stroke("M270 " + f(lerp(700, 735, k)) + " v-40 a50 50 0 0 1 100 0 v40", "#b9c0c4", 16) + R(245, 735, 150, 122, "#d9b34a", 4, 14) + circle(320, 782, 15, INK, false, 0) + R(313, 786, 14, 36, INK, 0, 4));
  return s + tag("الرغبة بتتقفل", 320, 975, (u - 3.3) / .35, INK, 36);
});
// 18: مش معناه إنها مش بتحبك
shot(18, camMove([320, 530, 1.0], [320, 510, 1.07]), function (u, d, t) {
  var y = u > .7 && u < 1.7 ? Math.sin((u - .7) * Math.PI) : 0, s = roomW(WALL, t) + plant(610, FY + 4, t), H = [330, 590];
  s += man(478, t, { to: [H[0] + 12, H[1] + 4], hd: 6 }) + wife(195, t, { shut: 1, yawn: y, smile: u > 1.8, to: H });
  s += bubble("مش قادرة النهارده", 215, 130, (u - .5) / .3, 32) + op(K(u, 1.9, .3), '<circle cx="345" cy="420" r="120" fill="url(#glowW)"/>') + heart(345, 420, 2.6 * (1 + .08 * Math.sin(t * 5)) * Math.max(.01, pop((u - 1.9) / .35)), HRT);
  return s + pbub(520, 100, (u - 2.1) / .3, card(-92, -66, 184, 132) + heart(0, 6, 2.1, "#b9b0a2") + stroke("M2 -34 L-10 -10 L12 6 L-4 34", "#f8f2e4", 7)) + crossMark(520, 103, 1.3, (u - 2.6) / .3);
});
// 19: احترم رفضها واسألها
shot(19, camMove([320, 530, 1.0], [330, 510, 1.07]), function (u, d, t) {
  var k = K(u, .3, .8), C = [lerp(390, 338, k), 592], s = roomW("#dfe6dc", t) + frameP(90, 270), i;
  s += wife(190, t, { smile: u > 1.2, to: [C[0] - 22, 606] }) + man(485, t, { to: [C[0] + 26, 604], hd: 4, mouth: u > 1.8 && Math.sin(t * 12) > 0 });
  s += G(C[0], C[1], 1, stroke("M22 -8 q20 2 0 22", INK, 6) + shape("M-26 -20 H26 L20 28 H-20 Z", "#f8f2e4", false, 3) + shape("M-23 -10 H23 L21 6 H-21 Z", "#a8562f", false, 0) + heart(0, 14, .45, HRT)); for (i = 0; i < 3; i++) s += stroke("M" + f(C[0] - 14 + i * 14) + " " + f(C[1] - 30) + " q" + f(8 * Math.sin(t * 3 + i)) + " -16 0 -32 q" + f(-8 * Math.sin(t * 3 + i)) + " -14 0 -26", "#9a9284", 3, ' opacity=".6"');
  return s + bubble("محتاجة إيه؟", 455, 140, (u - 1.9) / .3, 38);
});
// الست نايمة على السرير: راسها على المخدة شمال، ومتغطية
function bed(x, y, s, t) { var b = 5 * Math.sin(t * 1.6), g = R(-300, -215, 26, 235, WOOD, 3, 6) + R(270, -110, 24, 130, WOOD, 3, 6) + R(-280, -70, 560, 66, "#b98f5e", 3, 6) + R(-276, -112, 550, 50, "#f8f2e4", 3, 16);
  g += shape("M-262 -112 C-272 -160 -240 -172 -190 -168 C-130 -168 -108 -150 -112 -112 Z", "#dfe9ee", true, 3);
  g += '<path d="M-172 -196 C-222 -204 -238 -160 -230 -120 C-222 -92 -180 -88 -150 -100 L-140 -140 Z" fill="' + HR4 + '" stroke="' + INK + '" stroke-width="2.6"/>' + stroke("M-216 -168 C-222 -140 -212 -116 -190 -106 M-200 -180 C-206 -150 -196 -126 -176 -112", HR4D, 2);
  g += circle(-156, -156, 37, SKINB, false, 3) + '<path d="M-190 -146 C-196 -190 -150 -206 -124 -178 C-146 -184 -168 -176 -172 -146 Z" fill="' + HR4 + '" stroke="' + INK + '" stroke-width="2.2"/>' + stroke("M-150 -154 q7 6 14 0 M-133 -157 q6 5 11 -1", INK, 2.8) + stroke("M-145 -136 q9 7 17 -1", "#b8434f", 3.4) + '<circle cx="-154" cy="-142" r="7" fill="#f0a58e" opacity=".7"/>';
  g += shape("M-128 -112 C-122 -150 -80 " + f(-172 - b) + " -20 " + f(-170 - b) + " C80 " + f(-168 - b) + " 180 -166 240 -146 C272 -138 276 -90 274 -40 H-120 C-132 -60 -132 -90 -128 -112 Z", "#8d7aa8", true, 3) + stroke("M-124 -100 C-112 -130 -76 " + f(-150 - b) + " -30 " + f(-150 - b), "#f8f2e4", 9) + stroke("M20 " + f(-150 - b) + " C40 -110 36 -80 24 -48 M140 -148 C156 -110 150 -80 140 -48", INK, 2, ' opacity=".4"') + R(-290, -6, 20, 26, WOOD, 2.4) + R(268, -6, 20, 26, WOOD, 2.4);
  return G(x, y, s, g); }
// 20: ساعة نوم زيادة = ١٤٪
shot(20, camMove([320, 522, .94], [320, 522, .975]), function (u, d, t) {
  var s = roomW("#a9b3c6", t) + R(60, 150, 190, 220, "#24304a", 4, 6) + circle(190, 215, 30, "#f4e6b0", false, 2.4) + star(110, 210, 9, "#fff", t * 20) + star(140, 300, 7, "#fff", -t * 20) + star(210, 320, 6, "#fff", t * 15) + line(155, 150, 155, 370, INK, 4) + line(60, 260, 250, 260, INK, 4);
  s += bed(320, FY + 10, 1.0, t) + zzz(215, 720, t, 1, "#2f3b57"); var k = K(u, 2.4, 1.0), a = -60 + 30 * k; 
  var r = 92, X = 440, Y = 265, ang = function (q) { q = (q - 90) * Math.PI / 180; return [X + r * .8 * Math.cos(q), Y + r * .8 * Math.sin(q)]; }, A0 = ang(-60), A1 = ang(a), i; s += circle(X, Y, r, "#f8f2e4", false, 5); for (i = 0; i < 12; i++) { var q = i * Math.PI / 6; s += line(X + r * .82 * Math.cos(q), Y + r * .82 * Math.sin(q), X + r * .93 * Math.cos(q), Y + r * .93 * Math.sin(q), INK, 4); }
  if (k > .02) s += '<path d="M' + X + ' ' + Y + ' L' + f(A0[0]) + ' ' + f(A0[1]) + ' A' + f(r * .8) + ' ' + f(r * .8) + ' 0 0 1 ' + f(A1[0]) + ' ' + f(A1[1]) + ' Z" fill="' + ORANGE + '" opacity=".55"/>';
  s += line(X, Y, X + (A1[0] - X) * .75, Y + (A1[1] - Y) * .75, INK, 8) + line(X, Y, X + 66 * Math.sin(k * 6.283), Y - 66 * Math.cos(k * 6.283), INK, 5) + circle(X, Y, 8, INK, false, 0);
  s += tag("١٧١ ست", 155, 420, (u - .8) / .35, INK, 32) + tag("+ ساعة نوم", 440, 400, (u - 2.6) / .35, ORANGE, 36);
  return s + arrow(440, 440, 440, 505, HRT, 8, K(u, 4.4, .4)) + heart(300, 560, 1.9 * (1 + .08 * Math.sin(t * 5)) * Math.max(.01, pop((u - 4.6) / .35)), HRT) + numBox("+١٤٪", 455, 575, (u - 5.2) / .4, 54);
});
// 21: شيل عنها شوية وسيبها تنام
shot(21, camMove([320, 530, .95], [320, 530, .975]), function (u, d, t) {
  var off = K(u, 3.4, .4), s = roomW("#efe2c4", t), i, wx = 418 + 9 * Math.sin(t * 7), wy = 598 + 6 * Math.cos(t * 7);
  // باب مفتوح على أوضة النوم
  s += R(6, 380, 306, FY - 380, WOOD, 4, 4) + clipD("M20 394 H298 V" + FY + " H20 Z", R(20, 394, 278, 560, "#8f9bb5", 0) + R(20, 870, 278, 80, "#a78e69", 2) + R(180, 430, 90, 110, "#24304a", 3, 4) + circle(226, 474, 17, "#f4e6b0", false, 2) + bed(186, 888, .62, t) + zzz(120, 740, t, 1, "#2f3b57") + '<rect x="20" y="394" width="278" height="560" fill="#141a2c" opacity="' + f(.5 * off) + '"/>') + R(20, 394, 278, FY - 394, "none", 3);
  // المطبخ
  s += bulb(480, 170, 1) + R(360, 640, 160, FY - 640, "#b98f5e", 3.4, 4) + R(345, 622, 190, 24, "#dcd8cc", 3, 4) + line(440, 660, 440, FY - 14, INK, 2.6) + '';
  s = s + man(568, t, { to: [wx + 26, wy], hd: 10 });
  s += stroke("M380 622 V520 q0 -34 34 -34 q26 0 26 30", INK, 17) + stroke("M380 622 V520 q0 -34 34 -34 q26 0 26 30", "#b9c4c8", 11) + stroke("M440 524 V612", "#7fb0cf", 8, ' stroke-dasharray="18 7" stroke-dashoffset="' + f(-t * 160) + '"');
  s += G(wx, wy, 1, E(0, 0, 40, 30, "#f8f2e4", 3) + E(0, 0, 25, 18, "#dfe9ee", 2)); for (i = 0; i < 9; i++) { var p = (t * .5 + i / 9) % 1; s += op(1 - p, circle(400 + i * 13 + 8 * Math.sin(i + t), 618 - 60 * p, 6 + (i % 3) * 4, "#e8f3f8", false, 2)); }
  s += R(350, 604, 200, 44, "#9fb0b4", 3, 10);
  return s + tag("سيبها ترتاح", 160, 330, (u - 3.0) / .35, HRT, 36) + rise(160, 560, 50, 170, t, 4);
});
