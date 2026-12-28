// ══ المشاهد (نفس ترتيب script.txt) ══
function secIn(cx, cy, k, t, o) { return '<g transform="translate(' + f(cx - 320 * k) + ' ' + f(cy - 560 * k) + ') scale(' + f(k) + ')">' + secW(t, o) + '</g>'; }
function xCard(x, y, k, txt, ok, sz) { return pbub(x, y, k, card(-190, -52, 380, 104, ok ? "#e4edd2" : "#fbdcd0") + T(txt, 34, 14, sz || 42, INK, 900) + G(-146, 0, 0.72, circle(0, 0, 46, ok ? OLIVE : RED_, false, 3.4) + P_(ok ? "M-20 2 L-6 16 L22 -14" : "M-17 -17 L17 17 M17 -17 L-17 17", "#fff", 10))); }
var WMAX = { U: 34, D: 120 };
// 0: النتوء، الوجع مع المشي، والموس
shot(0, function (u, d) { var a = cue(0, "وبيوجعك") - 0.1, b = cue(0, "أوعى") - 0.12; if (u < a) { var k = ease(u / a); return [lerp(320, 320, k), lerp(600, 500, k), lerp(0.94, 1.5, k)]; } if (u < b) return [320, 620, lerp(1.0, 1.08, (u - a) / (b - a))]; return [320, lerp(560, 540, clamp((u - b) / 1.6)), lerp(1.12, 1.22, clamp((u - b) / 1.6))]; }, function (u, d, t) {
  var a = cue(0, "وبيوجعك") - 0.1, b = cue(0, "أوعى") - 0.12, S;
  if (u < a) { S = plainW("#cfe2ea") + soleF(320, 480, 0.98, t, { red: 0.35 * clamp((u - 1) / 0.6) }); var pk = ease((u + 0.15) / 0.6), tp = 7 * Math.sin(t * 9); return S + fing(320 + 58 + (1 - pk) * 330 + tp, 488 + (1 - pk) * 90, 0.62, 14); }
  if (u < b) { var w = u - a, st = 0.5 + 0.5 * Math.sin(w * 7 - 1.2), hh = 74 * st, hit = clamp(Math.sin(w * 7 - 1.2)); S = plainW("#dfe7dd") + R(-900, 860, 2440, 800, "#c99f6c", 0) + [0, 1, 2, 3].map(function (i) { return line(-900, 860 + i * 74, 1540, 860 + i * 74, "#a87f4e", 4); }).join("") + line(-900, 860, 1540, 860, INK, 4);
    S += glowC(380, 850, 190, "gR", 0.35 + 0.65 * hit) + footSide(360, 856, 1.42, hh, t, { ball: 0.4 + 0.6 * hit }) + ouch(380, 850, 150, t, hit) + E(382, 858, 20, 9, WY, 3); return S + tag("بيوجع مع كل خطوة", 320, 1010, 1, RED_, 40); }
  var v = u - b, bk = ease(v / 0.7), xk = (u - cue(0, "وتقصه!") + 0.35) / 0.3, sh = xk > 0 ? Math.sin(t * 40) * 3 * clamp(1 - xk * 0.3) : 0;
  S = plainW("#f1d5c8") + soleF(320, 520, 1.0, t, { red: 0.5 }); var bx = lerp(760, 452, bk) + sh, by = lerp(330, 500, bk) - 6 * Math.sin(t * 5);
  S += blade(bx, by, 0.85, -14) + fing(bx + 74, by - 30, 0.72, -20) + fing(bx + 70, by + 34, 0.72, 2, 0, 1);
  return S + noX(392, 520, 150, xk) + tag("أوعى!", 320, 270, (u - b) / 0.3, RED_, 66);
});
// 1: تلات احتمالات
function trio(t, k1, k2, k3, hl) {
  var S = plainW("#e8dcc2"), D = [[320, 410, "كالو", callT(0, 0, 0.92), k1], [168, 740, "مسمار قدم", cornT(0, 0, 1.3), k2], [472, 740, "ثؤلول", wartT(0, 0, 1.12, t), k3]];
  D.forEach(function (q, i) { S += G(q[0], q[1], 1, lens(0, 0, 132 * (hl === i ? 1.06 : 1), '<g transform="translate(-320 -560)">' + ridges(320, 560, 60, i === 2 ? clamp(q[4]) : 0) + '</g>' + pbub(0, 0, q[4], q[3]) + (q[4] <= 0 ? T("؟", 6 * Math.sin(t * 5 + i), 44, 130, "#a85a3a", 900) : ""), "#f3bf9d")) + tag(q[2], q[0], q[1] + 168, q[4] - 0.4, [OLIVE, "#a8741a", RED_][i], 38); });
  return S;
}
shot(1, camMove([320, 590, 1.0], [320, 600, 1.04]), function (u, d, t) {
  var c = nk(u, 1, "سببه"), S = trio(t, nk(u, 1, "كالو،") + 0.3, nk(u, 1, "مسمار"), nk(u, 1, "ثؤلول"), c > 0 ? 2 : -1), i;
  if (c > 0) for (i = 0; i < 6; i++) { var a = i / 6 * 6.283 + t * 0.9, r = lerp(330, 150, ease(c * 0.6)); S += op(c, vir(472 + Math.cos(a) * r, 740 + Math.sin(a) * r, 0.95, t * 40 + i * 30)); }
  return S;
});
// 2: عدسة بتعدّي عليهم
shot(2, camMove([320, 600, 1.04], [320, 600, 1.0]), function (u, d, t) {
  var P = [[320, 410], [168, 740], [472, 740], [320, 600]], p = clamp(u / 1.7) * 3, i = Math.min(2, Math.floor(p)), k = ease(p - i), x = lerp(P[i][0], P[i + 1][0], k), y = lerp(P[i][1], P[i + 1][1], k), S = trio(t, 1.5, 1.5, 1.5, i);
  if (u < 1.75) return S + magn(x, y, 142, t); return S + qMark(320, 610, (u - cue(2, "إزاي") + 0.15) / 0.3, t, 1.5) + magn(320, 610, 118, t);
});
// ── أدوات المشاهد من 4 لـ9 ──
function faceL(x, y, r, k, t, mood) { return pbub(x, y, k, lens(0, 0, r, manK(0, r * 0.12, r / 235, t, { mood: mood }), "#cfe0dc")); }
function ar2(x1, y1, x2, y2, col, w) { return arrow(x1, y1, x2, y2, INK, w + 8, 1) + arrow(x1, y1, x2, y2, col, w, 1); }
function shoeB(x, y, s) { return G(x, y, s, shape("M-206 14 C-214 -60 -206 -130 -186 -168 L-24 -150 C0 -96 50 -66 92 -50 C116 -40 120 -10 112 14 Z", "#8fb3c9", true, 3.4) + shape("M-190 8 C-196 -56 -190 -110 -174 -144 L-36 -130 C-12 -82 40 -54 84 -40 C100 -32 102 -10 96 8 Z", "#dfeaf0", false, 2.4)); }
function shoeS(x, y, s) { return G(x, y, s, shape("M-214 8 H122 C128 24 122 40 106 40 H-200 C-216 40 -220 24 -214 8 Z", "#f4f0e4", false, 3.4) + P_("M-206 30 H112", ORANGE, 5) + P_("M-206 14 C-214 -60 -206 -130 -186 -168 L-24 -150 C0 -96 50 -66 92 -50 C116 -40 120 -10 112 10", INK, 9) + P_("M-206 14 C-214 -60 -206 -130 -186 -168 L-24 -150 C0 -96 50 -66 92 -50 C116 -40 120 -10 112 10", "#4f7aa0", 5)); }
function callW(k) { return '<g transform="scale(' + f(1.42 * k + 0.001) + ' ' + f(0.98 * k + 0.001) + ')">' + callT(0, 0, 1) + '</g>'; }
function fishE(x, y, s, t) { return G(x, y, s, '<g transform="rotate(' + f(3 * Math.sin(t * 3)) + ')">' + shape("M100 0 L196 " + f(-74 + 12 * Math.sin(t * 8)) + " C172 -20 172 20 196 " + f(74 + 12 * Math.sin(t * 8)) + " Z", "#4f8fb8", true, 4) + shape("M-20 -78 C10 -130 70 -120 84 -56 Z", "#4f8fb8", true, 4) + shape("M-160 6 C-110 -96 50 -110 128 0 C50 110 -110 100 -160 6 Z", "#8cc4dd", true, 4.4) + P_("M-34 -62 C-8 -20 -8 24 -34 66", INK, 4) + [0, 1, 2, 3, 4].map(function (i) { return P_("M" + (14 + (i % 3) * 32) + " " + (-34 + Math.floor(i / 3) * 44) + " q16 16 0 32", "#4f8fb8", 5); }).join("") + P_("M-150 24 q18 12 34 4", INK, 5) + circle(-88, -14, 34, WY, false, 4.4) + circle(-88, -14, 20, CLOT, false, 0) + circle(-95, -21, 6, "#fff", false, 0) + '</g>'); }
function virF(x, y, s, t) { return G(x, y, s, vir(0, 0, 1, t * 14) + circle(0, 0, 17, VIO, false, 0) + E(-6.5, -2, 5, 5.6, "#fff", 1) + E(6.5, -2, 5, 5.6, "#fff", 1) + circle(-5.6, -1, 2.3, INK, false, 0) + circle(5.6, -1, 2.3, INK, false, 0) + P_("M-13 -10 L-3 -6 M13 -10 L3 -6", INK, 2.4) + P_("M-7 8 q7 -5 14 0", INK, 2.2)); }
function plantC(x, y, k, t) { return pbub(x, y, k, circle(118, -84, 13, "#fbf7ea", false, 3) + [[-70, -34, 52], [-10, -64, 60], [62, -36, 54], [78, 24, 50], [30, 66, 54], [-46, 62, 54], [-84, 18, 46]].map(function (c) { return circle(c[0], c[1], c[2], "#fbf7ea", false, 7); }).join("") + E(0, 6, 96, 70, "#fbf7ea", 0) + P_("M-84 4 H84", "#a87848", 9) + P_("M0 4 C-4 -24 4 -44 0 -70 M0 -30 C-22 -34 -34 -48 -36 -64 M0 -40 C22 -44 32 -58 36 -72", "#4f7d3a", 9) + P_("M0 6 V84 M0 20 C-26 30 -42 50 -54 80 M0 24 C26 34 42 50 54 80 M0 46 l-18 42 M0 48 l20 40", "#8a5a34", 8)); }
// خطوط جلد قليلة وتخينة: dv 0 بتعدّي، 1 بتتقطع وتلف. k بيمشي الخط الملوّن
function bigL(W, dv, k, col) {
  var Y = [-128, -86, -44, 0, 44, 86, 128], g = "", X = lerp(-W, W, k);
  var yy = function (y0, x) { return y0 + (dv && y0 ? (y0 < 0 ? -1 : 1) * Math.max(0, 104 - Math.abs(y0) * 0.72) * Math.exp(-x * x / 8200) * (Math.abs(y0) < 50 ? 1 : 0.62) : 0); };
  var pth = function (y0, a, b) { var d = "", x; for (x = a; x <= b; x += 8) d += (d ? " L" : "M") + f(x) + " " + f(yy(y0, x)); return d || "M0 0"; };
  Y.forEach(function (y0) { if (dv && !y0) g += P_(pth(0, -W, -92) + " " + pth(0, 92, W), "#c98560", 9); else g += P_(pth(y0, -W, W), "#c98560", 9); });
  if (k > 0) (dv ? [-44, 44, 0] : [-44, 0, 44]).forEach(function (y0) { var e = dv && !y0 ? Math.min(X, -96) : X, d = pth(y0, -W, Math.max(-W + 8, e)), y = yy(y0, e), sl = Math.atan2(yy(y0, e) - yy(y0, e - 8), 8) * 57.3, hd = '<g transform="translate(' + f(e) + ' ' + f(y) + ') rotate(' + f(sl) + ')">' + shape("M-6 -20 L26 0 L-6 20 Z", col, false, 4) + '</g>'; if (k > 0.96) hd = ""; g += P_(d, INK, 21) + P_(d, col, 13) + (dv && !y0 && X > -96 ? P_("M-98 -20 V20", INK, 16) + P_("M-98 -20 V20", col, 9) : hd); });
  return g;
}
// 3: الكالو: احتكاك الجزمة، بقعة عريضة، مش بيوجع
shot(3, function (u, d) { var c = cue(3, "مساحته") - 0.12; return u < c ? [320, lerp(620, 640, u / c), lerp(1.0, 1.06, u / c)] : [320, 610, lerp(1.0, 1.03, (u - c) / (d - c))]; }, function (u, d, t) {
  var c = cue(3, "مساحته") - 0.12, S, dx = 15 * Math.sin(t * 9), g = ease(u / 2), X = 370, Y = 830, s = 1.42;
  if (u < c) {
    S = plainW("#dfe7dd") + R(-900, 886, 2440, 800, "#c99f6c", 0) + [0, 1, 2].map(function (i) { return line(-900, 886 + i * 74, 1540, 886 + i * 74, i ? "#a87f4e" : INK, 4); }).join("") + shoeB(X, Y, s) + footSide(X + dx, Y + 6, s, 0, t, {}) + E(X + 24 + dx, Y + 6, 34 + 42 * g, 5 + 11 * g, "#edcf86", 3.4) + shoeS(X, Y, s);
    S += glowC(X + 24, Y, 120, "gR", 0.2 + 0.12 * Math.sin(t * 9)) + ar2(X + 10, 936, X - 90, 936, ORANGE, 12) + ar2(X + 40, 936, X + 140, 936, ORANGE, 12);
    return S + tag("احتكاك الجزمة", 320, 1016, nk(u, 3, "الضغط") + 0.4, ORANGE, 42) + tag("جلد تخين", 490, 470, nk(u, 3, "تخين"), "#a8741a", 42) + (nk(u, 3, "تخين") > 0 ? op(nk(u, 3, "تخين"), ar2(540, 520, 456, 822, "#a8741a", 9)) : "");
  }
  var w = ease((u - c) / 0.7), n = nk(u, 3, "مش");
  S = plainW("#cfe2ea") + soleF(320, 560, 0.98, t, { les: callW(0.25 + 0.8 * w) });
  S += (w > 0.4 ? ar2(320, 415, 320 - 160 * w, 415, ORANGE, 12) + ar2(320, 415, 320 + 160 * w, 415, ORANGE, 12) : "") + tag("بقعة واسعة", 320, 270, nk(u, 3, "واسعة"), ORANGE, 48);
  return S + faceL(488, 880, 116, n, t, "smile") + tag("غالبًا مش بيوجع", 428, 1030, n, OLIVE, 34);
});
// 4: مسمار القدم: أصغر من الكالو، قلب ناشف زي المسمار، بيدخل لجوه مع الدوسة
shot(4, function (u, d) { var c = cue(4, "وفي") - 0.12; return u < c ? [320, 600, lerp(1.0, 1.06, u / c)] : [320, 620, 1.0]; }, function (u, d, t) {
  var c = cue(4, "وفي") - 0.12, S;
  if (u < c) { S = plainW("#cfe2ea") + soleF(320, 560, 0.98, t, { les: '<g opacity=".5">' + callW(1.05) + '</g>' + cornT(0, 0, 1.02) }); return S + mark(320, 560, 54, 440, 320, "أصغر من الكالو", RED_, nk(u, 4, "أصغر"), 38); }
  var pr = cue(4, "فبيوجعك") - 0.15, on = ease((u - pr) / 0.25), inn = clamp(nk(u, 4, "بيضغط")), st = on * (0.5 + 0.5 * Math.cos((u - pr) * 6)), dn = on > 0 ? clamp(on * (0.78 + 0.22 * st)) : 0, y = 858 - 84 * (1 - on) - 14 * on * (1 - st), X = 236, s = 1.3, k = Math.max(dn, 0.35 * inn), q = 118 + 66 * inn + 16 * dn;
  S = plainW("#dfe7dd") + R(-900, 860, 2440, 800, "#c99f6c", 0) + [0, 1, 2, 3].map(function (i) { return line(-900, 860 + i * 74, 1540, 860 + i * 74, i ? "#a87f4e" : INK, 4); }).join("");
  S += glowC(X + 10, y - 14, 150, "gR", dn) + footSide(X, y, s, 0, t, { ball: 0.5 + 0.5 * dn }) + shape("M" + (X - 14) + " " + f(y + 6) + " H" + (X + 34) + " L" + (X + 10) + " " + f(y - 44) + " Z", "#e2bd72", false, 4);
  S += P_("M" + (X + 36) + " " + f(y - 40) + " L372 640 M" + (X + 36) + " " + f(y + 4) + " L430 690", INK, 5);
  var nl = shape("M-60 0 H60 V-30 H-60 Z", "#e2bd72", true, 4.6) + shape("M-34 -30 H34 L0 " + f(-q) + " Z", "#e2bd72", true, 4.6) + P_("M-12 -40 L-3 " + f(-q + 34), "#fff3cf", 7);
  var inr = R(-200, -240, 400, 480, "#ee9c86", 0) + R(-200, 40, 400, 60, "#f3dda0", 0) + P_("M-200 40 H200", INK, 4) + P_("M-200 100 H200", INK, 5) + glowC(0, 96 - q, 150, "gR", 0.3 + 0.7 * k) + G(0, 102, 1, nl) + '<g transform="translate(0 ' + f(60 * (1 - dn)) + ')">' + R(-200, 106, 400, 200, "#c99f6c", 4) + '</g>' + P_("M-200 -96 C-120 -70 -70 -128 0 " + f(-104 - 8 * dn) + " C70 -128 120 -70 200 -96", INK, 13) + P_("M-200 -96 C-120 -70 -70 -128 0 " + f(-104 - 8 * dn) + " C70 -128 120 -70 200 -96", "#f2c14e", 8) + T("عصب", 0, -124, 32, INK, 900) + ouch(0, 96 - q, 96, t, dn);
  S += lens(462, 530, 162, G(462, 530, 1, inr)) + (inn > 0 && on < 0.1 ? op(inn, ar2(556, 590, 556, 490 - 8 * Math.sin(t * 8), RED_, 13)) : "");
  return S + tag("قلب ناشف زي المسمار", 330, 285, nk(u, 4, "قلب"), "#a8741a", 38) + faceL(500, 940, 112, (u - pr) / 0.3, t, "ow") + tag("بيوجع!", 240, 1000, (u - pr) / 0.3, RED_, 48);
});
// 5: الثؤلول: شبه عين السمكة، وسببه فيروس
shot(5, camMove([320, 610, 1.0], [320, 610, 1.03]), function (u, d, t) {
  var fi = nk(u, 5, "عين"), v = nk(u, 5, "فيروس"), h = nk(u, 5, "HPV."), ou = clamp((v + 0.6) * 1.6), S = plainW("#d9e3dc"), X = lerp(320, 190, ease((fi + 0.3) / 1.2)), Y = 540, i;
  S += soleF(X, Y, 0.92, t, { red: 0.5, les: wartT(0, 0, 0.95, t) });
  S += tag("ثؤلول", X, 720, nk(u, 5, "الثؤلول") * 1, RED_, 46);
  if (fi > 0 && ou < 1) S += op(1 - ou, pbub(486, 560, fi, fishE(0, 0, 0.68, t)) + P_("M" + (X + 74) + " 532 C300 470 340 480 378 530", INK, 13) + P_("M" + (X + 74) + " 532 C300 470 340 480 378 530", ORANGE, 7, ' stroke-dasharray="16 11"') + tag("شبه عين السمكة", 450, 400, fi, "#a8741a", 34));
  if (v > 0) { S += pbub(478, 500, v, virF(0, 6 * Math.sin(t * 4), 4.4, t)) + op(clamp(v - 0.6), ar2(362, 520, X + 82, 538, RED_, 15)); for (i = 0; i < 6; i++) { var p = wrap(t * 0.8 + i / 6, 0, 1); S += op(clamp(v - 1) * Math.sin(p * 3.14), vir(lerp(400, X + 30, p), lerp(610 + (i % 3) * 26, 560, p), 0.7, t * 60)); } S += tag("فيروس", 478, 330, v, VIO, 46); }
  return S + pbub(470, 730, h, R(-124, -58, 260, 116, INK, 0, 18) + R(-130, -66, 260, 116, VIO, 4, 18) + T("HPV", 0, 20, 78, "#fff", 900));
});
// 6: خطوط الجلد: بتعدّي في الكالو، بتتقطع وتلف في الثؤلول
shot(6, function (u, d) { return [320, 610, 1.0]; }, function (u, d, t) {
  var c = cue(6, "الكالو") - 0.25, S, z = ease(u / 0.4);
  if (u < c) return plainW("#e6dcc0") + soleF(320, 560, 0.98, t, { les: "" }) + lens(320, 560, 150 * z + 1, G(320, 560, 1, patch(0, 0, 200, 200) + bigL(190, 0, 0))) + magn(320, 560, 150 * z + 1, t) + tag("خطوط الجلد", 320, 300, nk(u, 6, "خطوط"), INK, 50);
  var P = function (y, k, dv, kk, col, les, ti, bt, bk) { return pbub(320, y, k, card(-284, -190, 568, 396) + clipD("M-272 -178 H272 V194 H-272 Z", patch(0, 0, 290, 210) + '<g transform="translate(0 34)">' + (dv ? bigL(272, 1, kk, col) + les : les + bigL(272, 0, kk, col)) + '</g>') + P_("M-272 -178 H272 V194 H-272 Z", INK, 3.4) + tag(ti, 150, -168, 1.5, col, 42)) + tag(bt, 250, y + 196, bk, col, 38); };
  S = plainW("#e6dcc0") + P(430, (u - c) / 0.3, 0, clamp(nk(u, 6, "بتفضل", 0.9)), "#2f6f9f", callW(1.08), "كالو", "الخط مكمّل", nk(u, 6, "مكمّلة،"));
  return S + P(860, (u - c) / 0.3, 1, clamp(nk(u, 6, "بتقطع", 1.2)), RED_, wartT(0, 0, 1.12, t), "ثؤلول", "الخط بيتقطع ويلف", nk(u, 6, "وتلف"));
});
// 7: القرصة بتوجع أكتر من الدوسة
shot(7, function (u, d) { return [320, 610, 1.0]; }, function (u, d, t) {
  var a = cue(7, "الدوسة،") - 0.35, hp = clamp((u - cue(7, "وجعك") + 0.15) / 0.25), sq = ease((u - 0.35) / 0.6) * (0.86 + 0.14 * Math.sin(t * 7)), ps = ease((u - a - 0.15) / 0.3), pu = 0.5 + 0.5 * Math.sin(t * 7), S = plainW("#e8dcc2"), BX = "M-280 -192 H280 V192 H-280 Z";
  var P = function (y, k, inner, ti, col, face, fk, bt) { return pbub(320, y, k, card(-288, -200, 576, 400) + clipD(BX, R(-290, -200, 580, 400, "#cfe2ea", 0) + inner) + P_(BX, INK, 3.4) + tag(ti, -170, -150, 1.5, col, 44) + faceL(186, -84, 88, fk, t, face) + tag(bt, 186, 46, fk, col, 34)); };
  var so = function (red, w) { return soleF(-70, 40, 0.86, t, { leg: 0, red: red, les: w }); };
  var p1 = so(0.3 + 0.7 * hp, '<g transform="scale(' + f(1 - 0.18 * sq) + ' ' + f(1 + 0.1 * sq) + ')">' + wartT(0, 0, 1.05, t) + '</g>') + fing(-70 + 54 + 190 * (1 - sq), 52, 0.62, 24) + G(-70 - 54 - 190 * (1 - sq), 52, 1, '<g transform="scale(-1 1)">' + fing(0, 0, 0.62, 24) + '</g>') + ar2(-250, -30, -172, 10, RED_, 11) + ar2(96, -20, 30, 12, RED_, 11) + ouch(-70, 40, 140, t, hp);
  var p2 = so(0.3 * ps, wartT(0, 0, 1.05, t)) + fing(-64 + 120 * (1 - ps), 56 + 170 * (1 - ps) - 9 * pu * ps, 0.72, 62) + op(ps, ar2(-150, -70, -100, -4, "#c98a1c", 11));
  S += P(425, 1.5, p1, "القرصة", RED_, "ow", (u - cue(7, "وجعك") + 0.15) / 0.3, "وجع جامد") + P(850, 1.5, p2, "الدوسة", "#a8741a", "calm", (u - a - 0.3) / 0.3, "وجع أخف");
  return S + tag("يبقى غالبًا ثؤلول", 320, 1068, nk(u, 7, "ثؤلول."), RED_, 46);
});
// 8: النقط السودا، والناس بتفتكرها جذور
shot(8, camMove([320, 610, 1.0], [320, 610, 1.03]), function (u, d, t) {
  var n = (u - cue(8, "نقط") + 0.15) * 9, m = nk(u, 8, "ناس"), r = nk(u, 8, "بتفتكرها"), z = ease((u + 0.05) / 0.5), S = plainW("#dbe5e8"), X = 190, Y = 560, k = clamp(nk(u, 8, "سودا")), LX = 446, LY = 480, R0 = 156 * z + 1;
  S += soleF(X, Y, 0.92, t, { les: wartT(0, 0, 0.8, t, { dots: n }) }) + op(z, P_("M" + X + " " + (Y - 48) + " L" + (LX - 60) + " " + f(LY - R0 * 0.92) + " M" + X + " " + (Y + 48) + " L" + (LX - 60) + " " + f(LY + R0 * 0.92), INK, 5) + '<circle cx="' + X + '" cy="' + Y + '" r="60" fill="none" stroke="' + INK + '" stroke-width="7"/>');
  S += lens(LX, LY, R0, G(LX, LY, 1, patch(0, 0, 180, 180) + wartT(0, 0, 2.1, t, { dots: n })));
  if (k > 0) S += op(k, ar2(LX - 40, 316, LX + 8, LY - 74, RED_, 10) + ar2(LX + 60, 316, LX + 56, LY - 30, RED_, 10));
  S += tag("نقط سودا", LX, 290, nk(u, 8, "نقط"), INK, 46);
  return S + faceL(510, 900, 112, m, t, "worry") + G(262, 850, 1.22, plantC(0, 0, r, t)) + tag("جذور؟", 262, 1022, nk(u, 8, "جذور."), ORANGE, 46);
});
// 9: ندخل جوه الجلد
shot(9, function (u, d) { var k = ease(u / 1.5); return [320, 560, lerp(1.12, 1.0, k)]; }, function (u, d, t) {
  var o = { U: WMAX.U, D: WMAX.D, inf: 0.6, ves: 1, clot: 1 }, k = ease((u - 0.35) / 1.5), r = lerp(26, 820, k), S = plainW("#dbe5e8") + soleF(320, 560, lerp(0.98, 2.6, k), t, {});
  S = k > 0 ? S + lens(320, 560, r, secIn(320, 560, lerp(0.34, 1, ease(k * 1.25)), t, o)) : S; if (k >= 1) S = secW(t, o);
  S += k > 0.7 ? mark(326, 500, 118, 320, 300, "النقط السودا", INK, nk(u, 9, "النقط"), 40) : "";
  return S + qMark(520, 300, nk(u, 9, "إيه."), t, 1.05);
});
// 10: دخول الفيروس من جرح، وبعدين الحافي على الأرض المبلولة
shot(10, function (u, d) { var c = cue(10, "خصوصًا") - 0.1; return u < c ? [320, lerp(540, 570, ease(u / c)), lerp(1.0, 1.25, ease(u / c))] : [320, 620, lerp(1.0, 1.07, (u - c) / (d - c))]; }, function (u, d, t) {
  var c = cue(10, "خصوصًا") - 0.1, i, S;
  if (u < c) { S = secW(t, { type: "none", crack: ease((u - 0.1) / 0.6) }); for (i = 0; i < 9; i++) { var p = clamp((u - 0.35 - i * 0.16) / 1.1), q = along([[120 + i * 52, 260 + 34 * (i % 3)], [320, 400], [320, 480], [312 + (i % 2) * 8, 590], [250 + (i * 37) % 140, 560 + (i * 23) % 60]], p); S += vir(q[0] + 4 * Math.sin(t * 5 + i), q[1] + 4 * Math.cos(t * 4 + i), lerp(1.15, 0.5, p), t * 60 + i * 40); } return S + mark(320, 530, 78, 450, 340, "جرح صغير", RED_, nk(u, 10, "جرح"), 38); }
  var v = u - c, st = 0.5 + 0.5 * Math.sin(v * 4.4 - 1.4), lift = 90 * st, y = 850; S = poolB(y, t) + wetFloor(y, t);
  for (i = 0; i < 9; i++) S += vir(60 + i * 66, y + 52 + (i * 37) % 60 + 3 * Math.sin(t * 3 + i), 0.72, t * 30 + i * 50);
  S += footSide(370, y + 44, 1.42, lift, t, {});
  if (st > 0.3) for (i = 0; i < 6; i++) { var e = wrap(t * 1.4 + i / 6, 0, 1); S += op((st - 0.3) * 1.6 * (1 - e), dropS(190 + i * 34, y - lift * 1.1 + 40 + 110 * e * e, 0.42, "#bfe3f0")); }
  for (i = 0; i < 4; i++) { var j = clamp(v * 0.8 - 0.5 - i * 0.2); if (j > 0) S += vir(lerp(330 + i * 34, 352 + i * 16, j), lerp(y + 90, y + 34, j), 0.55, t * 40); }
  return S + tag("حافي", 160, 330, nk(u, 10, "حافي"), RED_, 48) + tag("أرض مبلولة", 320, 1070, nk(u, 10, "مبلول"), BLUE, 42);
});
// 11: بيستخبى في السطح ويخلي الخلايا تتكاثر
shot(11, function (u, d) { var k = ease(u / 1.8); return [320, lerp(560, 550, k), lerp(1.0, 1.22, k)]; }, function (u, d, t) {
  var m = cue(11, "تتكاثر") - 0.5, g = ease((u - m) / 1.9), nf = clamp((u - 1.2) / 2.2), i, o = { U: 40 * g, D: 60 * g, inf: 0.75 * nf, w: 150 }, S = secW(t, o), sf = clamp(nk(u, 11, "السطحية")) * (g > 0.1 ? 0 : 1);
  if (sf > 0) S += op(sf, '<rect x="-100" y="' + (WS - 6) + '" width="840" height="166" fill="none" stroke="' + INK + '" stroke-width="10"/><rect x="-100" y="' + (WS - 6) + '" width="840" height="166" fill="none" stroke="' + ORANGE + '" stroke-width="6" stroke-dasharray="18 10"/>');
  for (i = 0; i < 8; i++) { var a = i * 2.4, r = 24 + 10 * i; S += vir(320 + Math.cos(a) * r * 1.2 + 4 * Math.sin(t * 3 + i), 580 + 20 * g + Math.sin(a) * r * 0.5 + 4 * Math.cos(t * 4 + i), 0.55, t * 50 + i * 40); }
  return S + tag("الطبقة السطحية", 320, 340, nk(u, 11, "السطحية") * (u < m - 0.05 ? 1 : 0), ORANGE, 40) + tag("خلايا بتتكاثر بسرعة", 320, 340, nk(u, 11, "تتكاثر"), VIO, 38) + (g > 0 ? "" : tag("الفيروس", 320, 800, (u - 0.3) / 0.3, VIO, 38));
});
// 12: الوزن بيزقه لجوه
shot(12, camMove([320, 560, 1.0], [320, 580, 1.04]), function (u, d, t) {
  var c = 0.5, w = Math.max(0, u - c), st = u > c ? 0.5 + 0.5 * Math.sin(w * 6 - 1.57) : 0, n = clamp(w / 2.6), U = lerp(lerp(66, 26, n), 8, st), D = lerp(50, 120, n) + 14 * st, S = secW(t, { U: U, D: D, inf: 0.75, w: 150, red: 0.2 * st }), y = WS - U - 8 - 120 * (1 - st), out = nk(u, 12, "يطلع");
  S += '<g transform="translate(0 ' + f(y - 470) + ')">' + R(-400, 390, 1440, 80, "#9aa9ae", 4) + '<rect x="-400" y="390" width="1440" height="80" fill="url(#hatch)"/>' + G(320, 332, 0.72, shape("M-70 -60 H70 L104 80 H-104 Z", "#4a5560", true, 4) + '<circle cy="-74" r="26" fill="none" stroke="' + INK + '" stroke-width="16"/>' + T("وزنك", 0, 40, 52, "#fff", 900)) + '</g>';
  var ak = clamp(nk(u, 12, "بيتزق")); if (ak > 0) [-90, 0, 90].forEach(function (z, i) { var ay = 650 + 10 * Math.sin(t * 7 + i); S += op(ak, arrow(320 + z, ay, 320 + z, ay + 104, INK, 24, 1) + arrow(320 + z, ay + 2, 320 + z, ay + 99, ORANGE, 14, 1)); });
  return S + tag("لجوه", 320, 880, nk(u, 12, "لجوه"), ORANGE, 56) + xCard(320, 1010, out, "مش لبره", 0);
});
// 13: الباين والمستخبي
shot(13, camMove([320, 580, 1.06], [320, 570, 0.98]), function (u, d, t) {
  var S = secW(t, { U: 22, D: 134, inf: 0.75, w: 150 }), a = nk(u, 13, "باين"), b = nk(u, 13, "مستخبي"), L = function (y0, y1, k, col) { var m = lerp(y0, y1, ease(k)), p = "M530 " + y0 + " h-24 M530 " + y0 + " V" + f(m) + " M530 " + f(m) + " h-24"; return P_(p, INK, 14) + P_(p, col, 8); };
  S += op(clamp(a), P_("M-300 482 H940", "#fff", 11) + P_("M-300 482 H940", INK, 5, ' stroke-dasharray="18 12"'));
  if (a > 0) S += L(478, 452, a, BLUE) + tag("الباين", 320, 340, a, BLUE, 46) + arrow(320, 384, 320, 444 + 5 * Math.sin(t * 6), BLUE, 10, 1);
  if (b > 0) S += L(488, 760, b, RED_) + tag("المستخبي", 320, 880, b, RED_, 54) + op(0.35 + 0.2 * Math.sin(t * 6), '<path d="M' + ln(function () { return 486; }, 170, 470) + rl(function (x) { return secG({ U: 22, D: 134, w: 150 }).bot(x); }, 170, 470) + ' Z" fill="' + RED_ + '"/>');
  return S;
});
// 14: الأوعية والتجلط
shot(14, function (u, d) { var k = ease((u - 0.2) / 1.8); return [320, lerp(570, 575, k), lerp(1.0, 1.3, k)]; }, function (u, d, t) {
  var v = clamp(u / 1.7), c = cue(14, "الضغط"), pr = clamp((u - c + 0.3) / 0.3), cl = clamp((u - cue(14, "بيتجلط") + 0.35) / 1.1), S = secW(t, { U: 22 - 8 * pr, D: 130, inf: 0.35, w: 150, ves: v, clot: cl });
  if (pr > 0) [-110, 0, 110].forEach(function (z, i) { var y = 398 + 8 * Math.sin(t * 8 + i); S += op(pr, arrow(320 + z, y - 60, 320 + z, y + 44, INK, 22, 1) + arrow(320 + z, y - 58, 320 + z, y + 39, ORANGE, 13, 1)); });
  return S + tag("أوعية دموية دقيقة", 320, 830, nk(u, 14, "أوعية") * (cl > 0 ? 0 : 1), RED_, 32) + tag("الدم بيتجلط", 320, 830, nk(u, 14, "بيتجلط"), CLOT, 40);
});
// 15: دم متجلط مش جذور
shot(15, camMove([320, 580, 1.14], [320, 590, 1.0]), function (u, d, t) {
  var S = secW(t, { U: 22, D: 130, inf: 0.35, w: 150, ves: 1, clot: 1 }), k = nk(u, 15, "النقط"), i;
  if (k > 0) WVX.forEach(function (x, i) { var q = wrap(t * 0.8 + i * 0.14, 0, 1); S += op(clamp(k) * (1 - q), '<circle cx="' + x + '" cy="' + f(490 + (i % 3) * 9) + '" r="' + f(10 + 26 * q) + '" fill="none" stroke="' + ORANGE + '" stroke-width="5"/>'); });
  S += pbub(320, 306, k, lens(0, 0, 104, patch(0, 0, 110, 110) + ridges(0, 0, 60, 1) + wartT(0, 0, 1.2, t)));
  return S + xCard(320, 862, nk(u, 15, "دم"), "دم متجلط", 1) + xCard(320, 990, nk(u, 15, "جذور."), "جذور", 0);
});
// 16: لو قصيته
shot(16, function (u, d) { var k = ease((u - 2.2) / 1.2); return [320, lerp(540, 640, k), lerp(1.2, 1.0, k)]; }, function (u, d, t) {
  var S = plainW("#f0dcd0"), c = cue(16, "قصيته"), sl = ease((u - c + 0.1) / 0.6), bl = clamp((u - cue(16, "ينزف") + 0.35) / 0.5), rd = clamp(nk(u, 16, "ويلتهب،", 0.5)), sp = u - cue(16, "والفيروس"), i, N = [[-96, 74], [84, 98], [10, 420]], ov = "";
  if (bl > 0) { ov += shape("M-30 4 C-10 -12 20 -10 34 6 C20 20 -12 20 -30 4 Z", "#c8241c", false, 2.6) + P_("M0 14 C6 60 -6 100 2 " + f(30 + 150 * bl), INK, 17) + P_("M0 14 C6 60 -6 100 2 " + f(30 + 150 * bl), "#c8241c", 12) + dropS(2, 44 + 150 * bl + 6 * Math.sin(t * 5), 0.62, "#c8241c"); }
  N.forEach(function (n, i) { var g = pop((sp - 0.75 - i * 0.25) / 0.6); if (g > 0) ov += wartT(n[0], n[1], 0.4 * g, t); });
  S += soleF(320, 520, 1.0, t, { red: 0.35 + 0.65 * rd, over: ov });
  if (sp > -0.1) for (i = 0; i < 12; i++) { var n = N[i % 3], p = wrap(sp * 0.75 + (i / 12), 0, 1); S += op(clamp(sp * 3) * Math.min(1, (1 - p) * 5) * Math.min(1, p * 6), vir(320 + n[0] * p + 14 * Math.sin(i), 520 + n[1] * p - 40 * Math.sin(p * 3.14) + 8 * Math.cos(i * 2), 0.62, t * 80)); }
  var ex = u > cue(16, "ينزف") ? ease((u - cue(16, "ينزف")) / 0.5) : 0, bx = lerp(470, 350, sl) + 420 * ex, by = lerp(440, 508, sl) - 200 * ex; S += blade(bx, by, 0.7, -16) + fing(bx + 60, by - 26, 0.62, -22) + fing(bx + 56, by + 26, 0.62, 0, 0, 1);
  return S + tag("ممكن ينزف", 320, 275, nk(u, 16, "ينزف") * (sp < -0.1 ? 1 : 0), RED_, 46) + tag("الفيروس بينتشر", 320, 330, nk(u, 16, "يتنقل"), VIO, 44);
});
// 17: الدكتور بيشيل الجلد الميت
function clinic() { return plainW("#d6e6e2") + R(440, 170, 300, 300, "#f8f2e4", 3.4, 10) + P_("M560 230 V340 M505 285 H615", INK, 44) + P_("M560 230 V340 M505 285 H615", OLIVE, 36); }
shot(17, function (u, d) { var k = ease((u - 1.2) / 1.6); return [lerp(320, 330, k), lerp(560, 650, k), lerp(0.98, 1.1, k)]; }, function (u, d, t) {
  var S = clinic() + manK(230, 430, 1.05, t, { doc: 1, look: [8, 15], mood: "smile" }), c = cue(17, "يشيل"), on = ease((u - 0.9) / 0.6), k = clamp((u - c + 0.2) / 2.2), m = u > 1.6 ? Math.sin(t * 9) : 0, i, lx = 350, ly = 800;
  S += soleF(lx, ly, 0.86, t, { les: wartT(0, 0, lerp(0.95, 0.68, k), t, { dots: 9 * clamp((k - 0.4) / 0.5) }) });
  S += fing(lx - 190, ly + 190, 0.8, 180 - 24, 1);
  for (i = 0; i < 14; i++) { var p = wrap(t * 0.9 + i / 14, 0, 1); if (u > c - 0.2) S += op(clamp(2.4 - 2.4 * p), G(lx + (hash(i) - 0.7) * 200 * p, ly - 10 + 150 * p * p - 60 * p, 0.8, shape("M-10 -4 L6 -8 L12 4 L-4 8 Z", "#f3e0a8", false, 2), t * 200 + i * 60)); }
  var tx = lx + 26 + 16 * m + 330 * (1 - on), ty = ly - 14 + 5 * m - 120 * (1 - on); S += G(tx, ty, 0.82, shape("M-34 10 C-10 -8 20 -18 70 -16 L74 8 C40 12 0 16 -34 10 Z", "#dfe6ea", false, 3.2) + shape("M66 -20 H360 V14 H66 Z", "#aeb9c2", true, 3.4) + P_("M96 -10 H330", "#fff", 5), -28) + fing(tx + 120, ty - 92, 0.8, -32, 1) + fing(tx + 122, ty - 46, 0.8, -12, 1, 1);
  return S + tag("إزالة الجلد الميت", 320, 1030, nk(u, 17, "الميت"), OLIVE, 40);
});
// 18: حمض الساليسيليك
shot(18, camMove([320, 550, 1.0], [320, 570, 1.08]), function (u, d, t) {
  var c = cue(18, "بيقشّره") - 0.1, p = clamp((u - c) / 1.8), n = 4, st = (Math.floor(p * n) + ease((p * n % 1) * 1.6)) / n, U, S, dr = nk(u, 18, "حمض"), i; if (p >= 1) st = 1; U = lerp(56, 6, st); S = secW(t, { U: U, D: lerp(110, 70, st), inf: 0.6, w: 150, ves: 1, clot: 1 });
  for (i = 0; i < n; i++) { var q = clamp((p * n - i) / 1.6); if (q > 0 && q < 1) { var yy = WS - 56 + i * 12; S += op(1 - q, G(320 + (i % 2 ? 1 : -1) * 190 * q, yy - 150 * Math.sin(q * 2.2), 1, shape("M-130 6 C-80 -18 80 -18 130 6 C80 -2 -80 -2 -130 6 Z", "#edcf86", true, 3.2), (i % 2 ? 1 : -1) * 50 * q)); } }
  if (dr > -0.5) { var e = ease(dr * 0.7 + 0.35) * (1 - ease((u - c + 0.35) / 0.4)); S += '<g transform="translate(0 ' + f(-420 * (1 - e)) + ')">' + G(320, 300, 1, shape("M-14 60 L-22 6 H22 L14 60 Z", "#dff0f6", false, 3.4) + shape("M-34 -70 H34 V8 H-34 Z", "#8c5a3a", true, 3.6) + shape("M-96 -220 H96 V-70 H-96 Z", "#a8683c", true, 3.8) + R(-82, -190, 164, 92, "#f8f2e4", 3, 8) + T("ساليسيليك", 0, -134, 27, INK, 900)) + '</g>'; for (i = 0; i < 3; i++) { var z = wrap(t * 1.1 + i / 3, 0, 1); S += op(e, dropS(320, 372 + 44 * z * z, 0.5, "#cfe88a")); } }
  if (u > cue(18, "حمض")) for (i = 0; i < 16; i++) { var b = wrap(t * 0.9 + hash(i), 0, 1); S += op((1 - b) * 0.9, circle(200 + (i * 53) % 240, WS - U + 6 - 56 * b, 5 + 7 * hash(i + 4), "#f2f9d8", false, 2)); }
  return S + tag("طبقة ورا طبقة", 320, 860, nk(u, 18, "طبقة"), OLIVE, 46);
});
// 19: التجميد
shot(19, function (u, d) { var k = ease(u / 1.6); return [320, lerp(570, 590, k), lerp(0.98, 1.08, k)]; }, function (u, d, t) {
  var S = plainW("#c4dbe8"), c = cue(19, "بالنيتروجين"), on = ease(u / 0.6), sp = clamp((u - 0.6) / 0.3), fr = ease((u - c + 0.2) / 1.6), a = cue(19, "مية") - 0.5, n = Math.round(lerp(20, -196, ease((u - a) / 1.3))), i;
  S += soleF(280, 600, 1.0, t, { leg: 1, les: glowC(0, 0, 150, "gR", 0) + frost(0, 0, 150, fr) + wartT(0, 0, 0.78, t, { cold: fr }) });
  S += cryo(362 + 330 * (1 - on), 560 - 160 * (1 - on), 1.0, t, sp) + fing(520 + 330 * (1 - on), 520 - 170 * (1 - on), 0.95, -18, 1);
  for (i = 0; i < 9; i++) { var p = wrap(t * 0.3 + i / 9, 0, 1); S += op(sp * 0.55 * Math.sin(p * 3.14), E(280 + (hash(i) - 0.5) * 260 + 30 * Math.sin(t + i), 640 + 260 * p, 40 + 50 * p, 34 + 42 * p, "#ffffff", 0)); }
  var tk = (u - a + 0.5) / 0.3; if (tk > 0) S += pbub(130, 640, tk, R(-68, -236, 136, 510, "#f8f2e4", 3.4, 18) + thermo(-8, -6, lerp(0.75, 0.06, ease((u - a) / 1.3)))) + pbub(330, 290, tk, R(-190, -68, 380, 130, INK, 0, 18) + R(-196, -76, 380, 130, "#2f6f9f", 4, 18) + '<text x="-6" y="16" text-anchor="middle" direction="ltr" style="font:900 74px Noto Sans Arabic;fill:#fff;unicode-bidi:bidi-override">' + (n < 0 ? "−" : "") + ar(Math.abs(n)) + '°</text>');
  return S + tag("تجميد", 330, 285, nk(u, 19, "يجمّده") * (tk > 0 ? 0 : 1), "#2f6f9f", 54);
});
// 20: أكتر من جلسة
shot(20, camMove([320, 600, 0.98], [320, 600, 1.03]), function (u, d, t) {
  var S = plainW("#e6dcc0"), T0 = [0.1, cue(20, "أكتر") - 0.05, cue(20, "جلسة،") - 0.05], W = [1, 0.66, 0.34], i, Y = [370, 640, 910], n = ["١", "٢", "٣"], g = nk(u, 20, "كام");
  for (i = 0; i < 3; i++) { var k = (u - T0[i]) / 0.3; S += pbub(424, Y[i], k, lens(0, 0, 112, '<g>' + patch(0, 0, 120, 120) + ridges(0, 0, 50 * W[i], 1) + wartT(0, 0, 1.25 * W[i], t) + frost(0, 0, 92 * W[i], 0.5 + 0.5 * Math.sin(t * 2 + i)).replace("<g", '<g opacity=".55"') + '</g>')); S += calW(178, Y[i], 1.05, "جلسة", n[i], k, (u - T0[i] - 0.1) / 0.5); }
  if (g > 0) [505, 775].forEach(function (y, i) { S += tag("كام أسبوع", 178, y, g - i * 0.3, ORANGE, 30); });
  return S;
});
// 21: روح للدكتور
shot(21, function (u, d) { return [320, 590, lerp(1.0, 1.05, u / d)]; }, function (u, d, t) {
  var c = cue(21, "روح") - 0.12, S;
  if (u < c) { S = plainW("#ead9c6"); var C = [["سكر", "سكر،", 400, BLUE, G(-150, 0, 1, R(-62, -82, 124, 164, "#46698a", 3.6, 20) + R(-44, -62, 88, 66, "#dff0d8", 3, 8) + T(ar(Math.round(230 + 20 * Math.sin(t * 3))), 0, -14, 42, INK, 900) + circle(0, 42, 17, "#f2c14e", false, 3)) + dropS(-46, 20, 0.7, "#c8241c")], ["بينزف", "بينزف", 640, RED_, G(-130, -6, 1, wartT(0, 0, 1.0, t) + P_("M6 10 C12 40 0 56 6 74", "#c8241c", 11) + dropS(6, 74 + 6 * Math.sin(t * 6), 0.6, "#c8241c"))], ["شكله بيتغير", "شكله", 880, "#a8741a", G(-150, 0, 1, wartT(0, 0, 0.7, t)) + arrow(-100, 0, -66, 0, INK, 8, 1) + G(-18, 0, 0.7, shape(lobe(60, 9, 14, t * 1.5), "#8a5a44", true, 3.6) + circle(-14, -8, 14, "#4a2c24", false, 0) + circle(18, 14, 10, "#c4563c", false, 0))]];
    C.forEach(function (q, i) { S += pbub(320, q[2], nk(u, 21, q[1]) + (i ? 0 : 0.5), card(-262, -106, 524, 212) + q[4] + T(q[0], i === 2 ? 152 : 120, 14, i === 2 ? 35 : 56, q[3], 900)); }); return S; }
  var v = u - c, n = nk(u, 21, "ومتجربش"); S = clinic() + manK(320, 590, 1.2, t, { doc: 1, look: [2, 10], mood: n > 0 ? "firm" : "calm" }) + soleF(200, 960, 0.56, t, { red: 0.3 });
  return S + tag("روح للدكتور", 320, 222, v / 0.3, OLIVE, 50) + pbub(500, 880, n, card(-116, -116, 232, 232) + G(-14, 6, 0.8, blade(0, -30, 0.9, -20) + shape("M-50 40 H50 V104 H-50 Z", "#a8683c", true, 3.4) + shape("M-20 14 H20 V40 H-20 Z", "#8c5a3a", false, 3.2)) + noX(0, 0, 92, 1));
});
// 22: الشبشب
shot(22, camMove([320, 620, 1.0], [320, 640, 1.08]), function (u, d, t) {
  var y = 850, st = 0.5 + 0.5 * Math.sin(u * 4.4 - 1.2), h = 60 * st, S = poolB(y, t) + wetFloor(y, t), i, sh = nk(u, 22, "شبشب"), s = 1.36, up = 26;
  S += flopS(350, y + 60 - up * s, s, h, t, 0) + footSide(350, y + 60 - up * s, s, h, t, {}) + flopS(350, y + 60 - up * s, s, h, t, 1);
  for (i = 0; i < 9; i++) { var a = wrap(t * 0.7 + i / 9, 0, 1), jx = 50 + i * 66; S += vir(jx, y + 92 + (i * 29) % 50 - 20 * Math.sin(a * 3.14) * (sh > 0 ? 1 : 0.3), 0.7, t * 40 + i * 40); }
  if (sh > 0) S += pbub(490, 620, sh, shape("M0 -100 C40 -76 70 -72 92 -72 C96 10 66 70 0 104 C-66 70 -96 10 -92 -72 C-70 -72 -40 -76 0 -100 Z", OLIVE, true, 4.4) + P_("M-38 0 L-10 30 L42 -34", "#fff", 18));
  return S + tag("البس شبشب", 380, 300, sh, OLIVE, 52) + tag("حمام السباحة", 320, 1062, nk(u, 22, "وحوالين"), BLUE, 38);
});
// 23: التجميد بيدمر الخلايا وبينبه المناعة
shot(23, function (u, d) { var k = ease((u - 2.4) / 1.6); return [320, lerp(560, 600, k), lerp(1.12, 1.0, k)]; }, function (u, d, t) {
  var dd = clamp((u - cue(23, "بيدمّر") + 0.1) / 1.4), w = u - cue(23, "ينبّه"), at = clamp((u - cue(23, "تهاجمه.") + 0.5) / 0.9), S = secW(t, { U: 30, D: 120, inf: 0.95, dead: dd, cold: clamp(u / 0.8) * (1 - 0.5 * clamp(w)), w: 150 }), i, nx = nk(u, 23, "بيقتل") * (dd > 0 ? 0 : 1);
  S += op(1 - clamp((u - 1.6) / 0.6), cryo(330, 420, 0.9, t, 1));
  for (i = 0; i < 7; i++) { var a = i * 2.4, vx = 320 + Math.cos(a) * (30 + i * 12) + 5 * Math.sin(t * 4 + i), vy = 600 + Math.sin(a) * (20 + i * 7) + 5 * Math.cos(t * 5 + i); S += op(1 - 0.75 * at, vir(vx, vy, 0.72, t * 60 + i * 30)); }
  if (w > -0.2) for (i = 0; i < 9; i++) { var p = ease((w + 0.2 - i * 0.08) / 1.3), A = i / 9 * 6.283, q = along([[i % 2 ? 760 : -120, 826], [320 + (i - 4) * 60, 826], [320 + Math.cos(A) * 150, 640 + Math.sin(A) * 90], [320 + Math.cos(A) * lerp(150, 84, at), 610 + Math.sin(A) * lerp(90, 54, at)]], p); S += wbcW(q[0], q[1], 0.86, t, i); }
  if (dd > 0.1 && w < 0) for (i = 0; i < 6; i++) S += op(clamp(dd * 3), G(230 + i * 36, 560 + (i * 41) % 110, 1, P_("M-14 -14 L0 -2 L-6 6 L14 16", "#fff", 7) + P_("M-14 -14 L0 -2 L-6 6 L14 16", "#2f6f9f", 3.4)));
  return S + tag("الفيروس لسه عايش", 320, 300, nx, VIO, 42) + tag("الخلايا المصابة بتتدمر", 320, 300, nk(u, 23, "بيدمّر") * (w > -0.1 ? 0 : 1), "#2f6f9f", 34) + tag("المناعة بتهاجم", 320, 300, nk(u, 23, "ينبّه"), BLUE, 46);
});
// 24: المناعة لوحدها
shot(24, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var S = plainW("#dfe9d3"), k = ease((u - cue(24, "المناعة") + 0.1) / 1.5), i, kd = nk(u, 24, "الأطفال،") + 1.4, m = nk(u, 24, "شهور"), y = nk(u, 24, "سنين.");
  S += kidW(400, 420, 1.12, t) + soleF(230, 850, 0.74, t, { les: wartT(0, 0, 0.9 * (1 - k) + 0.001, t) });
  if (k < 1 && u > cue(24, "المناعة") - 0.4) for (i = 0; i < 8; i++) { var A = i / 8 * 6.283 + t * 1.2, r = lerp(190, 40, clamp((u - cue(24, "المناعة") + 0.4) / 1.2)); S += op(1 - clamp(k * 4 - 3), wbcW(230 + Math.cos(A) * r, 850 + Math.sin(A) * r, 0.6, t, i)); }
  if (k > 0.8) S += sparkle(230, 850, t, (k - 0.8) * 5, 6, 90) + check(230, 850, (k - 0.85) * 6);
  return S + calW(500, 800, 1.1, "شهور", ar(1 + Math.floor(wrap(t * 5, 0, 12))), m, wrap(t * 2.5, 0, 1)) + (y > 0 ? tag("أو سنين", 500, 970, y, ORANGE, 42) : "");
});
// 25: المتابعة
shot(25, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var lk = cue(25, "لايك") - 0.15, tap = cue(25, "وتابعنا") + 0.15, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35)), hp = ease((u - tap + 0.6) / 0.5) - ease((u - tap - 0.3) / 0.6), hx = lerp(620, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tap) < 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.3), 6, 170);
  s += likeIcon(130, 890, (u - lk) / 0.3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - lk) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
