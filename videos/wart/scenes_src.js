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
// 3: الكالو
shot(3, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var g = ease((u - 0.4) / 2.2), rb = cue(3, "مساحته") - 0.2, on = 1 - ease((u - rb) / 0.4), o = { type: "call", U: 30 * g, D: 66 * g, w: 300 }, sy = WS - 30 * g, dx = 70 * Math.sin(t * 7), S, w = nk(u, 3, "واسعة"), n = nk(u, 3, "مش");
  S = secW(t, o);
  if (on > 0) { S += '<g transform="translate(' + f(dx) + ' ' + f(-380 * (1 - on) + 5 * Math.abs(Math.cos(t * 7))) + ')">' + shape("M-160 " + f(sy - 96) + " H800 V" + f(sy - 6) + " H-160 Z", "#5b4a42", true, 4) + shape("M-160 " + f(sy - 250) + " H800 V" + f(sy - 94) + " H-160 Z", "#a5683c", true, 4) + P_("M-160 " + f(sy - 120) + " H800", "#f0dcb0", 6, ' stroke-dasharray="26 16"') + T("نعل الجزمة", 320, sy - 160, 40, "#fff3dc", 900) + '</g>' + op(on, arrow(320 - 150, sy + 6, 320 - 270, sy + 6, INK, 9, 1) + arrow(320 + 150, sy + 6, 320 + 270, sy + 6, INK, 9, 1)); }
  S += tag("جلد تخين", 320, 860, nk(u, 3, "تخين"), "#a8741a", 46);
  if (w > 0) S += op(clamp(w), P_("M" + f(320 - 250 * ease(w)) + " 400 H" + f(320 + 250 * ease(w)) + " M" + f(320 - 250 * ease(w)) + " 376 v48 M" + f(320 + 250 * ease(w)) + " 376 v48", INK, 13) + P_("M" + f(320 - 250 * ease(w)) + " 400 H" + f(320 + 250 * ease(w)) + " M" + f(320 - 250 * ease(w)) + " 376 v48 M" + f(320 + 250 * ease(w)) + " 376 v48", ORANGE, 7)) + tag("مساحة واسعة", 320, 320, w, ORANGE, 44);
  return S + xCard(320, 990, n, "مش بيوجع", 1);
});
// 4: مسمار القدم
shot(4, function (u, d) { var k = ease((u - 0.8) / 1.6); return [320, lerp(560, 580, k), lerp(1.0, 1.14, k)]; }, function (u, d, t) {
  var c = ease((u - 0.2) / 1.4), pr = cue(4, "فبيوجعك") - 0.1, k = u > pr ? 0.5 + 0.5 * Math.sin((u - pr) * 8 - 1.3) : 0, on = ease((u - pr + 0.35) / 0.35), S = secW(t, { type: "corn", U: 12, D: 0, w: 62, core: c * (1 + 0.1 * k), nerve: 0.25 + 1.0 * k, red: 0.75 * k }), in_ = clamp(nk(u, 4, "لجوه،"));
  if (on > 0) S += '<g transform="translate(0 ' + f(-330 * (1 - on) - 60 * (1 - k)) + ')">' + R(-300, 340, 1240, 124, "#9aa9ae", 4) + '<rect x="-300" y="340" width="1240" height="124" fill="url(#hatch)"/>' + T("الأرض", 180, 420, 42, "#fff", 900) + '</g>';
  if (in_ > 0) S += op(in_ * (1 - on), arrow(320, 380, 320, 462 + 8 * Math.sin(t * 8), INK, 22, 1) + arrow(320, 382, 320, 458 + 8 * Math.sin(t * 8), ORANGE, 13, 1));
  S += ouch(320, 742, 140, t, k);
  return S + mark(320, 600, 62, 450, 330, "قلب ناشف", "#a8741a", nk(u, 4, "قلب") * (on > 0.02 ? 0 : 1), 36) + tag("ضغط على العصب", 320, 900, nk(u, 4, "فبيوجعك"), RED_, 42);
});
// 5: الثؤلول وHPV
shot(5, function (u, d) { var k = ease(u / 1.6); return [320, lerp(600, 570, k), lerp(0.9, 1.0, k)]; }, function (u, d, t) {
  var z = ease((u - 0.3) / 1.2), S = plainW(mix("#d9e3dc", "#eeb58f", z * 2)), v = nk(u, 5, "فيروس"), i, sc = lerp(1.0, 3.45, z);
  S += soleF(320, 590, sc, t, { leg: 1, red: 0.25, w: {} });
  for (i = 0; i < 11; i++) { var a = i / 11 * 6.283 + t * (i % 2 ? 0.7 : -0.5), r = lerp(620, i % 2 ? 210 : 268, ease(v * 0.45 - i * 0.03)); if (v > 0) S += vir(320 + Math.cos(a) * r, 590 + Math.sin(a) * r * 0.95, 1.15 + 0.35 * hash(i), t * 50 + i * 40); }
  var h = nk(u, 5, "HPV."), ey = nk(u, 5, "عين");
  return S + tag("الثؤلول الأخمصي", 320, 270, nk(u, 5, "الأخمصي،") * (h > 0 ? 0 : 1), RED_, 46) + tag("«عين السمكة»", 320, 940, ey, "#a8741a", 46) + pbub(320, 278, h, R(-150, -66, 300, 124, INK, 0, 18) + R(-156, -74, 300, 124, VIO, 4, 18) + T("HPV", -6, 18, 84, "#fff", 900));
});
// 6: خطوط الجلد
shot(6, camMove([320, 600, 0.99], [320, 600, 1.03]), function (u, d, t) {
  var S = plainW("#e6dcc0"), a = nk(u, 6, "الكالو") + 0.6, b = nk(u, 6, "الثؤلول") + 0.6, cm = clamp(nk(u, 6, "بتفضل", 1.1)), ct = clamp(nk(u, 6, "بتقطع", 1.2)), BX = "M-270 -170 H270 V170 H-270 Z", i;
  var yl = function (y0, dv, x) { return y0 + dv * (y0 < 0 ? -1 : 1) * 70 * 0.92 * Math.exp(-x * x / 7350) * Math.exp(-Math.abs(y0) / 105) + 7 * Math.sin(x / 70 + (y0 - 12) / 96); };
  var hi = function (y0, dv, k, col, stop) { var x, e = "", up = 0, X1 = lerp(-270, 270, k); for (x = -270; x <= X1; x += 8) { if (stop && Math.abs(x) < 78) { up = 0; continue; } e += (up ? " L" : " M") + x + " " + f(yl(y0, dv, x)); up = 1; } return e ? P_(e, INK, 12) + P_(e, col, 7.5) : ""; };
  S += pbub(320, 420, u < 0.05 ? 0 : 1, card(-278, -178, 556, 430) + clipD(BX, patch(0, 0, 280, 180) + callT(0, 0, 1.35) + ridges(0, 0, 70, 0) + (cm > 0 ? hi(-36, 0, cm, BLUE) + hi(12, 0, cm, BLUE) + hi(60, 0, cm, BLUE) : "")) + '<path d="' + BX + '" fill="none" stroke="' + INK + '" stroke-width="3.4"/>');
  S = S.replace("height=\"430.0\"", "height=\"356\"").replace("height=\"430.0\"", "height=\"356\"");
  S += pbub(320, 836, b, card(-278, -178, 556, 356) + clipD(BX, patch(0, 0, 280, 180) + ridges(0, 0, 70, 1) + (ct > 0 ? hi(-60, 1, ct, RED_) + hi(-36, 1, ct, RED_) + hi(36, 1, ct, RED_) + hi(12, 1, ct, RED_) : "") + wartT(0, 0, 1.12, t)) + '<path d="' + BX + '" fill="none" stroke="' + INK + '" stroke-width="3.4"/>');
  return S + tag("الكالو: الخطوط مكمّلة", 320, 610, a - 0.4, BLUE, 32) + tag("الثؤلول: بتلف حواليه", 320, 1026, nk(u, 6, "وتلف") , RED_, 32);
});
// 7: القرصة والدوسة
shot(7, camMove([320, 590, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var c1 = cue(7, "القرصة"), c2 = cue(7, "الدوسة،"), sq = u < c2 - 0.25 ? ease((u - 0.3) / 0.7) : 1 - ease((u - c2 + 0.25) / 0.25), hurt = clamp((u - cue(7, "وجعك") + 0.1) / 0.25) * (u < c2 - 0.25 ? 1 : 0), ps = ease((u - c2 + 0.15) / 0.25), pu = 0.5 + 0.5 * Math.sin(t * 7), S = plainW("#f3bf9d"), q = sq * (0.88 + 0.12 * pu);
  S += ridges(320, 580, 118, 1) + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { return P_("M-100 " + (992 + i * 24) + " q105 -14 210 0 t210 0 t210 0 t210 0", "#cf8b66", 5.4) + P_("M-100 " + (176 - i * 24) + " q105 -14 210 0 t210 0 t210 0 t210 0", "#cf8b66", 5.4); }).join("") + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".4"/>';
  S += glowC(320, 580, 280 + 16 * Math.sin(t * 9), "gR", 0.8 * hurt + 0.25 * ps) + '<g transform="translate(320 580) scale(' + f(1 - 0.16 * q) + ' ' + f(1 + 0.12 * q) + ')">' + wartT(0, 0, 2.1, t) + '</g>' + ouch(320, 580, 290, t, hurt);
  if (sq > 0) S += fing(320 + 122 + 330 * (1 - q), 600, 1.05, 14) + G(320 - 122 - 330 * (1 - q), 600, 1, '<g transform="scale(-1 1)">' + fing(0, 0, 1.05, 14) + '</g>');
  if (ps > 0) S += fing(330 + 260 * (1 - ps), 610 + 330 * (1 - ps) - 10 * pu, 1.1, 58);
  var m = function (x, tx, k, v, col) { return pbub(x, 330, k, card(-128, -66, 256, 132) + T(tx, 0, -14, 36, INK, 900) + R(-100, 14, 200, 30, "#fff", 3, 15) + R(-100, 14, 200 * v, 30, col, 3, 15)); };
  S += m(470, "القرصة", (u - c1 + 0.15) / 0.3, 0.92 * ease((u - c1) / 0.5), RED_) + m(170, "الدوسة", (u - c2 + 0.15) / 0.3, 0.38 * ease((u - c2) / 0.5), "#f0a23c");
  return S + tag("غالبًا ثؤلول", 230, 960, nk(u, 7, "ثؤلول."), RED_, 52);
});
// 8: النقط السودا
shot(8, camMove([320, 580, 1.0], [320, 570, 1.12]), function (u, d, t) {
  var S = plainW("#dbe5e8"), c = cue(8, "نقط"), n = (u - c + 0.1) * 7, r = nk(u, 8, "جذور."), i, k = ease(u / 0.6);
  S += soleF(320, 560, 0.98, t, { w: { dots: n } }) + lens(320, 560, 218, '<g transform="translate(320 560)">' + patch(0, 0, 240, 240) + ridges(0, 0, 130, 1) + wartT(0, 0, 2.5, t, { dots: n }) + '</g>') + magn(320, 560, 220, t);
  for (i = 0; i < 9; i++) { var p = (n - i) / 4; if (p > 0 && p < 1) S += op(1 - p, '<circle cx="' + f(320 + WDOT[i][0] * 2.5) + '" cy="' + f(560 + WDOT[i][1] * 2.5) + '" r="' + f(12 + 34 * p) + '" fill="none" stroke="' + ORANGE + '" stroke-width="6"/>'); }
  S += tag("نقط سودا", 320, 275, nk(u, 8, "سودا"), INK, 48);
  return S + pbub(450, 800, r + 0.8, card(-118, -118, 236, 236, "#eef3df") + R(-118, 10, 236, 108, "#a87848", 2.6, 12) + P_("M0 10 C-6 -30 4 -50 0 -80 M0 -44 C-30 -50 -44 -70 -48 -92 M0 -30 C30 -36 44 -56 50 -80", "#4f7d3a", 9) + P_("M0 10 V92 M0 30 C-30 40 -50 60 -66 92 M0 34 C30 44 50 60 66 92 M0 56 l-22 44 M0 60 l24 42", "#f0dcb0", 8)) + tag("جذور؟", 450, 946, r, ORANGE, 42);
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
