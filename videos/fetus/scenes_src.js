// الجنين أثناء الجماع: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// الرسمة المشتركة: قطاع جانبي لست حامل momSec() (من draw_src.js) عند الأسبوع ~٣٠ (g = GG)، والكاميرا بتتحرك بين الكيس والجدار والعنق.

var GG = 0.82;
// نقطة من إحداثيات الرحم (العنق عند 0,0 والقاع لفوق) للعالم
function uW(g, x, y) { var U = UG(g); return wp.apply(null, uPt(U, x, y)); }
function sacInfo(g) { var U = UG(g), kc = lerp(0.2, 0.86, clamp(g * 1.6)), ty = -U.ry * 1.05 * (1 - kc) - 10; return { U: U, kc: kc, ty: ty, c: uW(g, U.rx * kc * 0.05, ty - U.ry * kc * 1.08), rx: U.rx * kc, ry: U.ry * kc }; }
var SI = null; function S() { return SI || (SI = sacInfo(GG)); }
function cvW(g) { return uW(g == null ? GG : g, 0, 4); }
// موجات بتتوزع جوه الكيس
function ripples(cx, cy, t, k, r0, r1, col) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 4; i++) { var p = (t * 0.9 + i / 4) % 1; s += op(k * (1 - p), '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(lerp(r0, r1, p)) + '" fill="none" stroke="' + (col || "#5d9fc4") + '" stroke-width="' + f(5 * (1 - p) + 1) + '"/>'); } return s; }
// أسهم للداخل حوالين الرحم (انقباض)
function squeezeArrows(cx, cy, rx, ry, k, t) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 8; i++) { var a = i / 8 * 6.283 + 0.2, pp = 0.5 + 0.5 * Math.sin(t * 3), x1 = cx + Math.cos(a) * (rx + 70), y1 = cy + Math.sin(a) * (ry + 70), x2 = cx + Math.cos(a) * (rx + 30 - pp * 10), y2 = cy + Math.sin(a) * (ry + 30 - pp * 10); s += arrow(x1, y1, x2, y2, ORANGE, 5, 1); } return op(k, s); }
function note(x, y, s, col) { return T("♪", x, y, 40 * (s || 1), col || BLUE, 900); }
function notes(P, t, k, n, col) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < (n || 4); i++) { var p = (t * 0.4 + i / (n || 4)) % 1, q = along(P, p); s += op(k * Math.sin(p * Math.PI), note(q[0], q[1] + Math.sin(t * 5 + i) * 6, 0.8 + 0.3 * (i % 2), col)); } return s; }
// قفل صغير
function lock(x, y, s, k) { return pbub(x, y, k, R(-30, -6, 60, 48, "#e8c25a", 3, 8) + '<path d="M-18 -6 V-24 A18 18 0 0 1 18 -24 V-6" stroke="' + INK + '" stroke-width="7" fill="none"/>' + circle(0, 16, 6, INK, false, 0)) ; }
// ── رحم صغير لوحده (كروت الحالات): o.prev مشيمة نازلة، o.open عنق مفتوح، o.leak مية نازلة
function miniUterus(t, o) {
  o = o || {}; var g = "", D = pearD(90, 100, 22);
  g += '<path d="' + D + '" fill="' + MUS + '" stroke="' + INK + '" stroke-width="3"/><path d="' + D + '" fill="url(#hatch)" opacity=".2"/>';
  g += '<g transform="translate(0 -24) scale(.78)"><path d="' + pearD(90, 100, 6) + '" fill="' + AMN + '" stroke="' + INK + '" stroke-width="2"/></g>';
  g += G(4, -118, 52, fetus(t));
  if (o.prev) g += shape("M-50 -30 C-40 -6 40 -6 50 -30 C40 -10 30 -2 0 -2 C-30 -2 -40 -10 -50 -30 Z", PLAC, false, 2.4) + E(0, -20, 46, 16, PLAC, 2.4);
  else g += shape("M-60 -200 C-40 -224 20 -226 50 -200 C30 -190 -30 -190 -60 -200 Z", PLAC, false, 2.4);
  var w = o.open ? 14 : 0; g += R(-22, -4, 44, 30, MUS, 2.4, 4) + (o.open ? R(-w / 2, -4, w, 30, AMN, 1.6, 2) : line(0, -2, 0, 24, MUSD, 3));
  if (o.leak) for (var i = 0; i < 3; i++) { var p = (t * 0.8 + i / 3) % 1; g += op(1 - p, dropS(0, 40 + p * 80, 0.45, "#9fd0e8")); }
  return g;
}
// دكتور (فكري): بورتريه بالبالطو والسماعة
function doctor(x, y, s, t) {
  var g = "", bl = (t % 3.3) < 0.12 ? 0.2 : 1;
  g += shape("M-120 170 C-120 70 -70 40 0 40 C70 40 120 70 120 170 Z", "#f4f1ea", true, 2.8) + shape("M-26 40 L0 96 L26 40 Z", "#6f9f94", false, 2) + line(0, 96, 0, 170, INK, 2);
  g += '<path d="M-40 50 C-50 110 -10 130 10 120" stroke="' + INK + '" stroke-width="4" fill="none"/>' + circle(12, 120, 9, "#c9ccd0", false, 2);
  g += R(-16, 10, 32, 34, SKINB, 2.2) + E(0, -40, 50, 60, SKINB, 2.4);
  g += '<path d="M-52 -50 C-62 -110 50 -120 52 -54 C46 -86 20 -70 0 -92 C-20 -70 -40 -84 -52 -50 Z" fill="#2f2a26" stroke="' + INK + '" stroke-width="2"/>';
  g += circle(-20, -44, 14, "none", false, 2.4) + circle(20, -44, 14, "none", false, 2.4) + line(-6, -44, 6, -44, INK, 2.4);
  g += '<ellipse cx="-20" cy="-44" rx="3.5" ry="' + f(4.5 * bl) + '" fill="' + INK + '"/><ellipse cx="20" cy="-44" rx="3.5" ry="' + f(4.5 * bl) + '" fill="' + INK + '"/>';
  g += '<path d="M-14 -6 Q0 2 14 -6" stroke="#b5524f" stroke-width="3" fill="none" stroke-linecap="round"/>' + R(44, -70, 8, 40, "#f2c14e", 1.6, 2);
  return G(x, y, s, g);
}
// ست نايمة على جنبها (منظر من جنب السرير): الوش لليمين، ركبها متنية، ومخدة بين الركب
function sideSleeper(x, y, s, t, o) {
  o = o || {}; var g = "", br = 1 + 0.015 * Math.sin(t * 1.6);
  g += R(-300, 20, 600, 60, "#d9c4a0", 3, 10) + R(-300, 80, 600, 30, WOODC, 2.6, 4) + pillow(220, 0, 150, 60, 0, PILLA);
  g += shape("M-170 10 C-210 -10 -240 -40 -210 -64 C-180 -86 -120 -60 -80 -50 C-60 -44 -30 -44 -10 -50 L20 -50 C40 -90 120 -110 160 -60 C176 -40 170 0 150 10 Z", JEANS, false, 2.6);   // الرجلين متنية
  g += pillow(-120, -40, 80, 50, -20, PILLB);
  g += G(60, -40, br, shape("M-90 50 C-100 -30 -40 -90 30 -96 C110 -100 170 -60 170 -10 C170 30 140 50 100 50 Z", CARDG, true, 2.6));   // الجسم
  g += G(10, 10, br, E(0, 0, 90, 66, TOPC, 2.6) + '<path d="M-60 10 q60 30 120 0" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".4"/>');   // البطن
  g += '<path d="M200 -100 C160 -110 120 -60 60 -40 C100 -30 160 -20 210 -30 Z" fill="#2b1d16" stroke="' + INK + '" stroke-width="2.4"/>' + E(240, -64, 46, 42, SKINB, 2.6) + '<path d="M196 -64 C190 -110 250 -120 280 -98 C262 -96 240 -92 230 -80 C222 -90 206 -84 196 -64 Z" fill="#2b1d16" stroke="' + INK + '" stroke-width="2.2"/>' + circle(226, -52, 4, "#f6f1e6", false, 1.4) + shape("M262 -96 C292 -90 300 -62 292 -40 C284 -26 266 -26 258 -40 Z", SKINB, false, 2.2) + '<path d="M272 -68 q8 -2 12 2" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';   // الراس بالحجاب عيونها مقفولة
  g += R(-310, -6, 140, 30, "#efe4cc", 2.4, 8);
  g += zzz(300, -110, t, o.z == null ? 1 : o.z, BLUE);
  return G(x, y, s, g);
}
// بيبي مولود بسماعات وبيمص بزازة الاختبار
function newbornPhones(x, y, s, t, rate) {
  var g = bundle(0, 0, 1, t), sk = Math.sin(t * rate * 6.283);
  g += '<path d="M28 -66 C40 -96 80 -96 88 -60" stroke="' + INK + '" stroke-width="7" fill="none"/>' + E(28, -40, 10, 14, "#5b8ab0", 2) + E(86, -36, 10, 14, "#5b8ab0", 2);
  g += G(84, -22 + sk * 1.5, 1, E(0, 0, 10, 6, "#f2c14e", 2) + R(6, -3, 18, 6, "#e9d7a0", 1.6, 3));
  return G(x, y, s, g);
}
function book(x, y, s, t) { return G(x, y, s, shape("M0 0 L-60 -14 L-60 50 L0 64 Z", "#f8f2e4", false, 2.4) + shape("M0 0 L60 -14 L60 50 L0 64 Z", "#f8f2e4", false, 2.4) + line(-50, 4, -10, 12, GREY, 2) + line(-50, 18, -10, 26, GREY, 2) + line(10, 12, 50, 4, GREY, 2) + line(10, 26, 50, 18, GREY, 2) + shape("M-64 -16 L-64 54 L0 70 L64 54 L64 -16 L60 -14 L60 50 L0 64 L-60 50 L-60 -14 Z", "#c4532c", false, 2), Math.sin(t * 1.5) * 2); }
function swingIcon(x, y, s, t) { var a = Math.sin(t * 2.2) * 18; return G(x, y, s, line(-70, -110, 70, -110, WOODC, 8) + G(0, -110, 1, line(-40, 0, -40, 120, INK, 3) + line(40, 0, 40, 120, INK, 3) + R(-54, 116, 108, 14, WOODC, 2.4, 4) + G(0, 92, 30, fetus(t)), a)); }
function bpm(x, y, val, k) { return pbub(x, y, k, card(-90, -46, 180, 92, "#f8f2e4") + heart(-50, 4, 0.9, "#e0424b") + T(ar(val), 20, 16, 40, INK, 900) + T("نبضة", 60, 40, 16, GREY, 700)); }
// الوريد الكبير جنب العمود الفقري (إحداثيات الجسم)
var VC = [[-80, -460], [-74, -330], [-66, -200], [-74, -90], [-96, -10]];
function veinBody(k, t) { var w = lerp(14, 4, k), col = k > 0.5 ? "#7a4a8a" : "#4a78c4"; return tube(VC, w, col) + (k < 0.5 ? flow(VC.slice().reverse(), t, 6, "#cfe0f6", 0.4 * (1 - k * 1.6), 4) : ""); }

// ══════════════ المشاهد ══════════════
var MO = function (t, o) { o = o || {}; o.g = o.g == null ? GG : o.g; o.t = t; return o; };
// 0: ست حامل إيدها على بطنها، وقلبين وعلامة استفهام، والبطن بتبقى شفافة
shot(0, camMove([320, 500, 0.92], [320, 505, 0.96]), function (u, d, t) {
  var xr = ease((u - 1.6) / 0.9), s = paper() + momSec(BX, BY, BS, MO(t, { xr: xr, hand: 1 - xr }));
  s += op(1 - xr, heart(470, 230, 1.1 + 0.08 * Math.sin(t * 5), "#e0424b") + heart(520, 200, 0.7, "#e0424b"));
  s += qMark(500, 330, (u - 0.6) / 0.4, t, 0.8);
  return s;
});
// 1: البيبي جوه… عارف اللي بره؟
shot(1, camMove([320, 560, 1.1], [S().c[0], S().c[1], 1.45]), function (u, d, t) {
  var c = S().c, s = paper() + momSec(BX, BY, BS, MO(t, { dim: 0.3 }));
  for (var i = 0; i < 5; i++) { var a = i / 5 * 6.283 + t * 0.3, k = ease((u - 0.6) / 0.6); s += op(k * 0.8, arrow(c[0] + Math.cos(a) * 80, c[1] + Math.sin(a) * 80, c[0] + Math.cos(a) * 190, c[1] + Math.sin(a) * 190, BLUE, 4, k)); }
  s += tag("بره؟", c[0] + 150, c[1] - 170, (u - 1.4) / 0.4, ORANGE, 24) + qMark(c[0] - 150, c[1] - 160, (u - 1.9) / 0.4, t, 0.55);
  return s;
});
// 2: الكيس الأمنيوسي
shot(2, camMove([S().c[0], S().c[1], 1.45], [S().c[0], S().c[1] + 10, 1.6]), function (u, d, t) {
  var I = S(), s = paper() + momSec(BX, BY, BS, MO(t, { dim: 0.45 }));
  s += op(ease((u - 0.3) / 0.5) * (0.5 + 0.3 * Math.sin(t * 5)), '<ellipse cx="' + f(I.c[0]) + '" cy="' + f(I.c[1]) + '" rx="' + f(I.rx + 6) + '" ry="' + f(I.ry * 1.02) + '" fill="none" stroke="' + BLUE + '" stroke-width="6" transform="rotate(' + f(I.U.a) + ' ' + f(I.c[0]) + ' ' + f(I.c[1]) + ')"/>');
  s += label(I.c[0] + I.rx * 0.7, I.c[1] - I.ry * 0.5, I.c[0] + 120, I.c[1] - I.ry - 60, "الكيس الأمنيوسي", BLUE, ease((u - 1.4) / 0.7), 18);
  return s;
});
// 3: مليان مية: لحد حوالي لتر
shot(3, camMove([S().c[0], S().c[1] - 40, 1.45], [S().c[0], S().c[1] - 60, 1.4]), function (u, d, t) {
  var I = S(), s = paper() + momSec(BX, BY, BS, MO(t, { dim: 0.45 }));
  s += ripples(I.c[0], I.c[1], t, ease((u - 0.2) / 0.5) * 0.6, 30, I.rx * 0.9);
  var lv = ease((u - 1.0) / 2.0); s += pbub(I.c[0] - 100, I.c[1] - 250, (u - 0.6) / 0.4, card(-70, -95, 140, 190) + jug(0, 0, 0.45, lv, t));
  s += nb(lv > 0.95 ? "١ لتر" : ar(Math.round(lv * 10) * 100) + " مل", I.c[0] + 70, I.c[1] - 250, (u - 1.0) / 0.4, 18);
  return s;
});
// 4: المية زي مخدة: الضغط بيتوزع
shot(4, camMove([S().c[0] + 20, S().c[1] - 40, 1.35], [S().c[0] + 30, S().c[1] - 40, 1.4]), function (u, d, t) {
  var I = S(), s = paper() + momSec(BX, BY, BS, MO(t, { dim: 0.4 })), B = momBody(MO(t)), fx = BX + B.Bx, fy = BY + B.Bcy;
  var hit = 0.5 + 0.5 * Math.sin(t * 3), ka = ease((u - 0.4) / 0.4);
  s += op(ka, arrow(fx + 130 - hit * 20, fy, fx + 26 - hit * 10, fy, ORANGE, 8, 1));
  s += ripples(fx - 20, fy, t, ka, 20, I.rx * 1.6, "#5d9fc4");
  s += pbub(I.c[0] - 90, I.c[1] - 250, (u - 1.6) / 0.4, card(-80, -55, 160, 110) + pillow(0, 0, 120, 64, 0, PILLA)) + tag("مخدة", I.c[0] + 60, I.c[1] - 250, (u - 1.9) / 0.4, BLUE, 20);
  s += check(I.c[0] - 120, I.c[1] + 150, (u - 3.4) / 0.4);
  return s;
});
// 5: جدار الرحم: عضلة سميكة وقوية
shot(5, camMove([S().c[0], S().c[1], 1.45], [S().c[0], S().c[1] - 10, 1.25]), function (u, d, t) {
  var I = S(), U = I.U, s = paper() + momSec(BX, BY, BS, MO(t, { dim: 0.4, hot: ease((u - 0.5) / 0.5) })), w = uW(GG, U.rx * 0.95, -U.ry * 1.2);
  s += label(w[0], w[1], w[0] + 70, w[1] - 170, "جدار الرحم", OLIVE, ease((u - 0.6) / 0.6), 18);
  s += tag("عضلة سميكة", I.c[0] - 60, I.c[1] + 250, (u - 1.8) / 0.4, ORANGE, 20);
  return s;
});
// 6: عنق الرحم: الباب بين المهبل والرحم
shot(6, camMove([S().c[0], S().c[1], 1.25], [cvW()[0] + 10, cvW()[1] + 10, 1.7]), function (u, d, t) {
  var c = cvW(), s = paper() + momSec(BX, BY, BS, MO(t, { dim: 0.4 }));
  s += label(c[0] - 4, c[1] + 50, c[0] - 40, c[1] + 25, "المهبل", BLUE, ease((u - 0.5) / 0.6), 13);
  s += ring(c[0], c[1] + 2, 24, t, ease((u - 1.6) / 0.6)) + label(c[0] + 6, c[1] - 6, c[0] + 30, c[1] - 140, "عنق الرحم", OLIVE, ease((u - 2.0) / 0.6), 14);
  return s;
});
// 7: مقفول طول الحمل، وعليه سدادة بتمنع الميكروبات
shot(7, camMove([cvW()[0] + 10, cvW()[1] + 10, 1.7], [cvW()[0] + 10, cvW()[1] + 20, 1.8]), function (u, d, t) {
  var c = cvW(), pk = ease((u - 1.2) / 0.6), s = paper() + momSec(BX, BY, BS, MO(t, { dim: 0.4, plug: pk }));
  s += label(c[0] + 6, c[1] - 4, c[0] - 20, c[1] - 130, "سدادة مخاطية", OLIVE, ease((u - 1.6) / 0.6), 13);
  for (var i = 0; i < 4; i++) { var p = ((t * 0.5 + i / 4) % 1), yy = lerp(c[1] + 150, c[1] + 18, p < 0.6 ? p / 0.6 : 1 - (p - 0.6) / 0.4 * 0.6); s += op(ease((u - 3.0) / 0.4), microbe(c[0] + 14 + (i - 1.5) * 10, yy, 0.32, t, i)); }
  s += lock(c[0] + 120, c[1] - 90, 0.6, (u - 0.4) / 0.4);
  return s;
});
// 8: اللي بيحصل كله بره الرحم
shot(8, camMove([cvW()[0] + 10, cvW()[1] + 20, 1.8], [S().c[0], S().c[1] + 80, 1.15]), function (u, d, t) {
  var c = cvW(), I = S(), s = paper() + momSec(BX, BY, BS, MO(t, { dim: 0.4, plug: 1 }));
  var k = ease((u - 0.3) / 0.6); s += op(k, line(c[0] - 120, c[1] + 6, c[0] + 120, c[1] + 6, ORANGE, 4, ' stroke-dasharray="12 8" stroke-dashoffset="' + f(-t * 30) + '"'));
  s += tag("بره", c[0] - 90, c[1] + 70, (u - 0.8) / 0.4, ORANGE, 18) + tag("جوه", c[0] - 90, c[1] - 60, (u - 1.1) / 0.4, BLUE, 18);
  s += check(I.c[0] + 150, I.c[1] - 150, (u - 2.4) / 0.4);
  return s;
});
// 9: طب البيبي بيحس بإيه؟
shot(9, camMove([S().c[0], S().c[1] + 80, 1.15], [S().c[0], S().c[1] + 30, 1.6]), function (u, d, t) {
  var I = S(), s = paper() + momSec(BX, BY, BS, MO(t, { dim: 0.45 }));
  s += ring(I.c[0], I.c[1] + 30, 80, t, ease((u - 0.2) / 0.5)) + qMark(I.c[0] + 150, I.c[1] - 120, (u - 0.6) / 0.4, t, 0.6);
  return s;
});
// 10: هزة خفيفة زي المرجيحة
shot(10, camMove([S().c[0], S().c[1] - 60, 1.3], [S().c[0], S().c[1] - 60, 1.35]), function (u, d, t) {
  var I = S(), a = Math.sin(t * 2.2) * 3 * ease((u - 0.3) / 0.5), s = paper() + '<g transform="rotate(' + f(a) + ' ' + f(I.c[0]) + ' ' + f(I.c[1]) + ')">' + momSec(BX, BY, BS, MO(t, { dim: 0.4 })) + '</g>';
  s += pbub(I.c[0] - 80, I.c[1] - 260, (u - 1.4) / 0.4, card(-90, -110, 180, 190) + swingIcon(0, 40, 0.7, t)) + tag("مرجيحة", I.c[0] + 90, I.c[1] - 230, (u - 1.9) / 0.4, OLIVE, 20);
  return s;
});
// 11: بيسمع دقات قلب أمه بتسرع
shot(11, camMove([S().c[0], S().c[1] - 40, 1.1], [S().c[0] - 10, S().c[1] - 120, 1.15]), function (u, d, t) {
  var I = S(), s = paper() + momSec(BX, BY, BS, MO(t, { dim: 0.35 })), hp = wp(10, -516), rate = lerp(7, 13, ease((u - 0.4) / 1.4)), hb = 1 + 0.18 * Math.max(0, Math.sin(t * rate));
  s += G(hp[0], hp[1], hb * 1.25, shape("M0 34 C-40 10 -42 -26 -18 -30 C-6 -32 0 -24 0 -18 C0 -24 8 -34 22 -30 C44 -22 38 12 0 34 Z", HEARTC, false, 2.4));
  for (var i = 0; i < 3; i++) { var p = (t * rate / 6.283 + i / 3) % 1; s += op(0.8 * (1 - p), '<path d="M' + f(lerp(hp[0], I.c[0], p) - 40) + ' ' + f(lerp(hp[1] + 40, I.c[1] - 40, p)) + ' q40 24 80 0" stroke="#e0424b" stroke-width="4" fill="none"/>'); }
  s += bpm(I.c[0] + 170, hp[1] + 30, counter(u, 0.4, 1.8, 80, 120), (u - 0.3) / 0.4);
  return s;
});
// 12: انقباضات خفيفة، المكان بيضيق
shot(12, camMove([S().c[0], S().c[1], 1.2], [S().c[0], S().c[1], 1.4]), function (u, d, t) {
  var I = S(), k = ease((u - 1.0) / 0.6), sq = k * (0.5 + 0.5 * Math.sin(t * 2.6)), s = paper() + momSec(BX, BY, BS, MO(t, { dim: 0.35, sq: sq }));
  s += squeezeArrows(I.c[0], I.c[1], I.rx * 1.1, I.ry * 1.15, k, t) + tag("انقباضات خفيفة", I.c[0], I.c[1] - I.ry - 130, (u - 1.4) / 0.4, ORANGE, 20);
  return s;
});
// 13: طبيعية وبتهدى، ومش ولادة
shot(13, camMove([S().c[0], S().c[1], 1.4], [S().c[0], S().c[1] + 20, 1.25]), function (u, d, t) {
  var I = S(), k = 1 - ease((u - 0.3) / 1.6), sq = k * (0.5 + 0.5 * Math.sin(t * 2.6)), s = paper() + momSec(BX, BY, BS, MO(t, { dim: 0.35, sq: sq }));
  s += squeezeArrows(I.c[0], I.c[1], I.rx * 1.1, I.ry * 1.15, k, t) + check(I.c[0] + 160, I.c[1] - 200, (u - 1.0) / 0.4);
  s += pbub(I.c[0] - 150, I.c[1] + 220, (u - 2.4) / 0.4, card(-100, -40, 200, 80) + T("ولادة", 0, 14, 30, INK, 900)) + crossMark(I.c[0] - 150, I.c[1] + 220, 1, (u - 2.9) / 0.4);
  return s;
});
// 14: البيبي ممكن يتحرك أكتر أو يهدى
shot(14, camMove([S().c[0], S().c[1] + 20, 1.5], [S().c[0], S().c[1] + 20, 1.6]), function (u, d, t) {
  var I = S(), s = paper() + momSec(BX, BY, BS, MO(t, { dim: 0.4 })), fp = uW(GG, I.rx * 0.3, I.ty - I.ry * 1.6), kick = u < 2.6 ? ease((u - 0.4) / 0.3) : 1 - ease((u - 2.6) / 0.3);
  for (var i = 0; i < 3; i++) { var p = Math.abs(Math.sin(t * 5 + i)); s += op(kick * p, '<path d="M' + f(fp[0] + 30 + i * 14) + ' ' + f(fp[1] - 20 + i * 18) + ' l20 -6" stroke="' + ORANGE + '" stroke-width="5" stroke-linecap="round"/>'); }
  s += tag("بيتحرك", I.c[0] + 110, I.c[1] - 170, (u - 0.6) / 0.4, ORANGE, 18);
  s += zzz(I.c[0] + 40, I.c[1] - 40, t, ease((u - 3.0) / 0.4)) + tag("هِدي", I.c[0] - 100, I.c[1] - 170, (u - 3.2) / 0.4, BLUE, 18);
  return s;
});
// 15: حالات الدكتور بيمنع فيها
shot(15, camMove([320, 520, 1.25], [320, 520, 1.3]), function (u, d, t) {
  var s = paper() + pbub(320, 470, (u - 0.1) / 0.5, card(-170, -220, 340, 440) + doctor(0, -10, 1.0, t));
  s += warnSign(500, 300, 1.0 * pop((u - 0.9) / 0.4), t) + tag("الدكتور بيمنع", 320, 780, (u - 1.2) / 0.4, ORANGE, 24);
  return s;
});
// 16: نزيف، أو مشيمة نازلة على العنق
shot(16, camMove([320, 500, 1.12], [320, 500, 1.16]), function (u, d, t) {
  var s = paper() + pbub(170, 470, (u - 0.2) / 0.4, card(-130, -170, 260, 340) + dropS(0, -10, 2.4, BLOOD)) + tag("نزيف", 170, 690, (u - 0.5) / 0.4, ORANGE, 22);
  s += pbub(470, 470, (u - 1.3) / 0.4, card(-130, -170, 260, 340) + G(0, 110, 0.95, miniUterus(t, { prev: 1 })));
  s += tag("مشيمة نازلة", 470, 690, (u - 1.8) / 0.4, OLIVE, 20) + op(ease((u - 2.2) / 0.4), ring(470, 560, 46, t, 1));
  return s;
});
// 17: المية نزلت، ولادة مبكرة قبل كده، أو عنق ضعيف
shot(17, camMove([320, 600, 1.08], [320, 600, 1.12]), function (u, d, t) {
  var s = paper();
  s += pbub(160, 360, (u - 0.1) / 0.4, card(-110, -130, 220, 260) + G(0, 80, 0.7, miniUterus(t, { leak: 1 }))) + tag("المية نزلت", 160, 530, (u - 0.4) / 0.4, BLUE, 18);
  s += pbub(480, 360, (u - 1.0) / 0.4, card(-110, -130, 220, 260) + clockC(0, 0, 80, ((t * 0.2) % 1), t, ORANGE)) + tag("ولادة مبكرة", 480, 530, (u - 1.3) / 0.4, ORANGE, 18);
  s += pbub(320, 730, (u - 2.2) / 0.4, card(-110, -130, 220, 260) + G(0, 80, 0.7, miniUterus(t, { open: 1 }))) + tag("عنق ضعيف", 320, 900, (u - 2.6) / 0.4, OLIVE, 18);
  return s;
});
// 18: النص التاني من الحمل: النوم على الضهر بيضغط الوريد الكبير
var LX = 390, LY = 600, LS = 0.5;
function lyingBack(t, vc, o) {
  var inner = momSec(0, 0, 1, MO(t, o)) + clipD(momBody(MO(t)).d, veinBody(vc, t));
  return paper() + R(-200, LY + 108, 1040, 40, "#d9c4a0", 3, 10) + R(-200, LY + 148, 1040, 30, WOODC, 2.6, 4) + R(-30, LY + 30, 120, 50, PILLA, 2.4, 20) + '<g transform="translate(' + LX + ' ' + LY + ') rotate(-90) scale(' + LS + ')">' + inner + '</g>';
}
shot(18, camMove([320, 560, 1.0], [300, 560, 1.15]), function (u, d, t) {
  var vc = ease((u - 2.4) / 1.4), s = lyingBack(t, vc, { dim: 0.45, xr: ease((u - 0.8) / 0.8) });
  s += nb("بعد الأسبوع ٢٠", 320, 250, (u - 0.2) / 0.4, 20);
  var vw = [LX - 260 * LS, LY + 72 * LS]; s += label(vw[0], vw[1], 200, 840, "الوريد الكبير", BLUE, ease((u - 2.2) / 0.6), 18);
  s += op(ease((u - 3.0) / 0.4), arrow(LX - 160, LY - 200, LX - 160, LY - 60, ORANGE, 7, 1) + arrow(LX - 60, LY - 200, LX - 60, LY - 60, ORANGE, 7, 1));
  return s;
});
// ست نايمة على جنبها الشمال، متشافة من فوق: نفس momSec لابسة، بس متقلوبة بمصفوفة (x,y)←(y,x)، فالراس شمال والبطن لتحت، والرجلين متنية ومخدة بين الركب
function sideLying(X, Y, sc, t) {
  var o = MO(t, { xr: 0, hand: 1, sleep: 1 }), br = 1 + 0.01 * Math.sin(t * 1.6);
  var legs = function (dx, dy, col, dark) { return limb3([[-40 + dx, 190 + dy], [170 + dx, 320 + dy]], col, 92) + limb3([[170 + dx, 320 + dy], [70 + dx, 500 + dy]], col, 62) + G(64 + dx, 540 + dy, 1, E(0, 0, 26, 40, SKINB, 2.4), -20); };
  var body = legs(-26, -16, TROUSD) + G(170, 330, 1, pillow(0, 0, 150, 70, 40, PILLB)) + clipD("M-400 -900 L400 -900 L400 230 L-400 230 Z", momSec(0, 0, 1, o)) + E(-50, 200, 92, 70, TROUS, 0) + legs(0, 0, TROUS);
  return '<g transform="matrix(0 ' + f(sc * br) + ' ' + f(sc) + ' 0 ' + f(X) + ' ' + f(Y) + ')">' + body + '</g>';
}
function bedTop(t) { return paper() + R(20, 400, 600, 330, "#e9dcc2", 3, 18) + '<rect x="20" y="400" width="600" height="330" fill="url(#hatch)" opacity=".2"/>' + R(30, 410, 130, 310, "#f8f2e4", 2.6, 26) + R(380, 400, 240, 330, "#9fb7c9", 2.6, 0) + line(380, 400, 380, 730, INK, 3); }
// 19: النوم على الجنب أريح وأأمن
shot(19, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = bedTop(t) + sideLying(345, 575, 0.38, t) + zzz(110, 420, t, 1, BLUE) + check(520, 280, (u - 0.8) / 0.4) + tag("على الجنب", 240, 280, (u - 0.4) / 0.4, OLIVE, 24);
  s += pbub(320, 860, (u - 1.2) / 0.4, card(-150, -50, 300, 100) + tube([[-110, 0], [-40, -6], [40, 6], [110, 0]], 12, "#4a78c4") + flow([[-110, 0], [-40, -6], [40, 6], [110, 0]], t, 5, "#cfe0f6", 0.5, 4));
  return s;
});
// 20: مش فاهم… بس بيحفظ صوت أمه
shot(20, camMove([320, 500, 0.94], [S().c[0], S().c[1] - 120, 1.1]), function (u, d, t) {
  var I = S(), s = paper() + momSec(BX, BY, BS, MO(t, { dim: 0.3 })), mo = wp(50, -652);
  s += notes([[mo[0] + 20, mo[1]], [mo[0] + 80, mo[1] + 160], [I.c[0] + 60, I.c[1] - 100], [I.c[0] + 10, I.c[1]]], t, ease((u - 1.6) / 0.5), 5, BLUE);
  s += op(1 - ease((u - 1.6) / 0.3), qMark(I.c[0] - 160, I.c[1] - 60, (u - 0.3) / 0.4, t, 0.5));
  s += tag("صوت أمه", I.c[0] + 150, I.c[1] - 250, (u - 2.4) / 0.4, ORANGE, 20) + op(ease((u - 2.4) / 0.4), heart(I.c[0] + 150, I.c[1] - 320, 0.7, "#e0424b"));
  return s;
});
// 21: تجربة ١٩٨٦: الأمهات قروا قصة بصوت عالي
shot(21, camMove([320, 500, 0.92], [325, 505, 0.96]), function (u, d, t) {
  var s = paper() + momSec(BX, BY, BS, MO(t, { xr: 0 })), mo = wp(56, -652);
  s += book(BX + 150, BY - 540, 0.9, t) + notes([[mo[0] + 10, mo[1] - 10], [mo[0] + 120, mo[1] - 120], [mo[0] + 230, mo[1] - 140]], t, ease((u - 1.6) / 0.4), 4, OLIVE);
  s += nb("١٩٨٦", 160, 200, (u - 0.2) / 0.4, 30) + tag("قصة", 500, 260, (u - 1.8) / 0.4, ORANGE, 22);
  return s;
});
// 22: بعد الولادة: المواليد غيروا طريقة رضاعتهم عشان يسمعوا نفس القصة
shot(22, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var k = ease((u - 1.6) / 0.6), rate = lerp(0.6, 1.6, k), s = paper() + card(70, 300, 500, 440) + newbornPhones(300, 560, 2.2, t, rate);
  s += pbub(470, 230, (u - 1.0) / 0.4, card(-80, -60, 160, 120) + book(0, -10, 0.8, t)) + notes([[460, 290], [420, 380], [400, 450]], t, ease((u - 1.2) / 0.4), 3, OLIVE);
  s += gauge(170, 800, lerp(0.2, 0.9, k), "مص") + tag("نفس القصة", 450, 860, (u - 2.6) / 0.4, ORANGE, 22) + sparkle(300, 520, t, ease((u - 3.0) / 0.4), 6, 220);
  return s;
});
// 23: المتابعة: لايك + تابعنا
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 1.9, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.4));
  var hp = ease((u - (tap - 0.7)) / 0.6) - ease((u - (tap + 0.3)) / 0.5), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.0) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.1) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
