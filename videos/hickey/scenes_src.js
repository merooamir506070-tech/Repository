
// ══ إضافات فيديو خرطوم المكنسة ══
var VAC = "#c4532c", VACD = "#9e3f20", HOSE = "#6f7f8c", WAND = "#b9c0c6", MARK = "#c2394a";
// من إحداثيات جسم زيزو (local) للعالم، مع الميل حوالين الوسط (0,-250)
function zw(x, y, s, lean, lx, ly) { var a = lean * Math.PI / 180, dx = lx, dy = ly + 250; return [x + s * (dx * Math.cos(a) - dy * Math.sin(a)), y + s * (dx * Math.sin(a) + dy * Math.cos(a) - 250)]; }
function wz(x, y, s, lean, wx, wy) { var a = -lean * Math.PI / 180, dx = (wx - x) / s, dy = (wy - y) / s + 250; return [dx * Math.cos(a) - dy * Math.sin(a), dx * Math.sin(a) + dy * Math.cos(a) - 250]; }
// خرطوم مرن بحلقات
function hoseS(P, w) { var d = smooth(P); return tube(P, w, HOSE) + '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w - 3) + '" fill="none" stroke-dasharray="2.2 8" opacity=".45"/>' + '<path d="' + d + '" stroke="#fff" stroke-width="2" fill="none" opacity=".25" transform="translate(-2 -4)"/>'; }
// المكنسة (العلبة على الأرض) من الجنب، المدخل على الشمال
function vacuum(x, y, s, t, on) {
  var v = on ? Math.sin(t * 40) * 1.6 : 0, g = "";
  g += E(-56, -14, 22, 22, "#2b2d33", 2.4) + circle(-56, -14, 8, GREY, false, 1.6) + E(70, -14, 22, 22, "#2b2d33", 2.4) + circle(70, -14, 8, GREY, false, 1.6);
  g += shape("M-90 -30 C-96 -100 -60 -130 0 -130 C70 -130 110 -110 110 -60 L110 -30 Z", VAC, true, 2.6);
  g += shape("M-40 -128 C-30 -170 50 -170 60 -128", "none", false, 8) + '<path d="M-40 -128 C-30 -170 50 -170 60 -128" stroke="#3b3f46" stroke-width="10" fill="none" stroke-linecap="round"/>';
  g += R(-20, -100, 70, 34, "#f4efe0", 2, 8) + circle(-2, -83, 7, on ? "#7ccf6a" : GREY, false, 1.6) + R(14, -90, 26, 12, "#2b2d33", 0, 3);
  g += R(-104, -82, 22, 34, VACD, 2.4, 6);
  // سلك الكهربا
  g += '<path d="M110 -40 C150 -40 160 -10 200 -6" stroke="' + INK + '" stroke-width="4" fill="none"/>';
  if (on) for (var i = 0; i < 3; i++) { var p = wrap(t * 2 + i / 3, 0, 1); g += op(1 - p, '<path d="M' + f(118 + p * 40) + ' ' + f(-100 - i * 14) + ' q8 -6 16 0" stroke="' + GREY + '" stroke-width="3" fill="none" stroke-linecap="round"/>'); }
  return G(x + v, y, s, g);
}
// سرير ورا زيزو
function bed(x, y, s) {
  var g = R(-300, -150, 26, 150, "#8a6a3e", 2.4, 6) + R(-290, -70, 560, 46, "#b98a54", 2.4, 6) + R(-286, -24, 16, 24, "#8a6a3e", 2) + R(244, -24, 16, 24, "#8a6a3e", 2);
  g += shape("M-276 -70 L262 -70 L262 -102 C200 -110 -200 -110 -276 -102 Z", "#f8f2e4", false, 2.4) + E(-220, -114, 56, 22, "#fbf8ee", 2.4);
  g += shape("M-80 -104 C0 -120 160 -118 262 -104 L270 -40 L-60 -40 Z", "#8fb3cf", true, 2.4);
  return G(x, y, s, g);
}
// شمس الصبح من الشباك
function sunWin(t) { return '<circle cx="475" cy="330" r="' + f(170 + 8 * Math.sin(t * 1.5)) + '" fill="url(#glowW)" opacity=".8"/>' + circle(520, 280, 30, "#f2c14e", false, 2) ; }
// علامة الشفط على الرقبة: k ظهور، t نبض
function hickey(x, y, s, t, k, rot) { if (k <= 0) return ""; var p = 1 + 0.08 * Math.sin(t * 7); return G(x, y, s * pop(k) * p, E(0, 0, 13, 17, MARK, 1.6, ' opacity=".9"') + E(-3, -3, 5, 7, "#e0647a", 0, ' opacity=".7"') + circle(5, 7, 2.2, "#8e2234", false, 0) + circle(-6, 6, 1.8, "#8e2234", false, 0), rot || 0); }
// خطوط حركة قصيرة حوالين نقطة
function shakeLines(x, y, t, k, r) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283 + 0.3, j = 0.6 + 0.4 * Math.sin(t * 18 + i * 2); s += op(k * j, line(x + Math.cos(a) * r, y + Math.sin(a) * r, x + Math.cos(a) * (r + 22 * j), y + Math.sin(a) * (r + 22 * j), INK, 3)); } return s; }
// انفجار «بلوب»
function burst(x, y, p) { if (p <= 0 || p >= 1) return ""; var s = ""; for (var i = 0; i < 8; i++) { var a = i / 8 * 6.283; s += op(1 - p, line(x + Math.cos(a) * (20 + 50 * p), y + Math.sin(a) * (20 + 50 * p), x + Math.cos(a) * (40 + 80 * p), y + Math.sin(a) * (40 + 80 * p), ORANGE, 5)); } return s; }

// 0: خرطوم المكنسة لازق في رقبة الراجل وبيشد، وهو بيحاول يشيله بإيديه… يتخلع ويسيب علامة حمرا
var POP0 = 0.6;   // لحظة الخلع (نسبة من طول السطر)
shot(0, function (u, d) {
  var k = ease((u - d * POP0 - 0.15) / 1.0), sh = (u > d * POP0 && u < d * POP0 + 0.3) ? Math.sin(u * 70) * 6 : 0;
  return [lerp(320, 300, k) + sh, lerp(470, 470, k) + sh * 0.5, lerp(2.1, 2.5, k) + 0.04 * (u / d)];
}, function (u, d, t) {
  var up = u / d, popU = d * POP0, after = u > popU, pa = clamp((u - popU) / 0.7);
  var s = room(t) + sunWin(t) + bed(20, 900, 0.9);
  // زيزو: قبل الخلع مايل لقدام ومشدود ناحية المكنسة ورجليه مزروعة، بعده بيترنح لورا
  var tug = Math.sin(t * 9), X = 250, Y = 900, S = 1.0;
  var lean = after ? lerp(10, -6, ease(pa / 0.4)) + 6 * ease((pa - 0.4) / 0.6) + 2 * Math.sin(t * 6) * (1 - pa) : 9 + 3 * tug;
  X += after ? -14 * Math.sin(Math.PI * clamp(pa)) : 4 * tug;
  // نقطة الرقبة
  var N = zw(X, Y, S, lean, 14, -458), M = zw(X, Y, S, lean, 6, -449);
  // اتجاه العصاية: لليمين ولتحت شوية
  var ang = (-4 + 4 * Math.sin(t * 11)) * Math.PI / 180, WL = 170;
  var off = after ? ease(pa) * 120 : 0, dropA = after ? ease(pa) * 0.35 : 0;
  var A = [N[0] + off, N[1] + off * 0.15], dir = [Math.cos(ang + dropA), Math.sin(ang + dropA)], B = [A[0] + dir[0] * WL, A[1] + dir[1] * WL];
  var VX = 610, VY = 905, IN = [VX - 102 * 0.95, VY - 65 * 0.95];
  var sag = after ? 60 : 10 + 6 * Math.sin(t * 13);
  var HP = [B, [B[0] + dir[0] * 50 + 4 * Math.sin(t * 14), B[1] + dir[1] * 50 + 22 + sag * 0.4], [lerp(B[0], IN[0], 0.6) + 10, lerp(B[1], IN[1], 0.45) + sag], [IN[0] - 40, IN[1] - 30], IN];
  // الإيد القريبة (من زيزو) والإيد البعيدة (مرسومة بإيدينا)
  var g1 = [A[0] + dir[0] * 55, A[1] + dir[1] * 55], g2 = [A[0] + dir[0] * 105, A[1] + dir[1] * 105];
  var hand1 = after ? [lerp(g1[0], X + 40, ease(pa)), lerp(g1[1], Y - 270, ease(pa))] : g1;   // بعد الخلع إيده بتروح على رقبته
  var hand2 = after ? [lerp(g2[0], X - 14, ease(pa)), lerp(g2[1], Y - 268, ease(pa))] : g2;
  var sh2 = zw(X, Y, S, lean, -6, -425), el2 = [(sh2[0] + hand2[0]) / 2 + lerp(6, 10, pa), (sh2[1] + hand2[1]) / 2 + lerp(46, 0, pa)];
  s += '<path d="M' + f(sh2[0]) + ' ' + f(sh2[1]) + ' L' + f(el2[0]) + ' ' + f(el2[1]) + ' L' + f(hand2[0]) + ' ' + f(hand2[1]) + '" stroke="' + INK + '" stroke-width="25" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M' + f(sh2[0]) + ' ' + f(sh2[1]) + ' L' + f(el2[0]) + ' ' + f(el2[1]) + ' L' + f(hand2[0]) + ' ' + f(hand2[1]) + '" stroke="#41678a" stroke-width="19" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
  var h1 = wz(X, Y, S, lean, hand1[0], hand1[1]);
  // جلد الرقبة مشدود جوه البوز
  var pull = after ? 0 : 1;
  s += zizo(X, Y, S, t, { lean: lean, shout: true, hand: h1 });
  if (pull) { var pu = 10 + 3 * Math.sin(t * 20); s += shape("M" + f(N[0] - 6) + " " + f(N[1] - 12) + " Q" + f(N[0] + pu) + " " + f(N[1] - 8) + " " + f(N[0] + pu + 6) + " " + f(N[1]) + " Q" + f(N[0] + pu) + " " + f(N[1] + 8) + " " + f(N[0] - 6) + " " + f(N[1] + 12) + " Z", SKINB, false, 2); }
  // العلامة بعد الخلع
  s += hickey(M[0], M[1], 0.75, t, (u - popU - 0.05) / 0.5, lean);
  // الخرطوم والمكنسة
  s += vacuum(VX, VY, 0.95, t, true) + hoseS(HP, 20);
  s += flow(HP.slice().concat([]), t, 6, "#dfe6ea", 0.9, 3.5, 1, GREY);
  // العصاية والبوز
  s += '<path d="M' + f(A[0]) + ' ' + f(A[1]) + ' L' + f(B[0]) + ' ' + f(B[1]) + '" stroke="' + INK + '" stroke-width="20" stroke-linecap="round"/><path d="M' + f(A[0]) + ' ' + f(A[1]) + ' L' + f(B[0]) + ' ' + f(B[1]) + '" stroke="' + WAND + '" stroke-width="14" stroke-linecap="round"/><path d="M' + f(A[0] + dir[0] * 20) + ' ' + f(A[1] + dir[1] * 20 - 4) + ' L' + f(B[0] - dir[0] * 10) + ' ' + f(B[1] - dir[1] * 10 - 4) + '" stroke="#fff" stroke-width="3" opacity=".6"/>';
  s += G(A[0], A[1], 1, shape("M0 -15 L22 -11 L22 11 L0 15 Z", "#3b3f46", false, 2.2), (ang + dropA) * 180 / Math.PI);
  // الإيدين قابضين على العصاية
  s += circle(hand1[0], hand1[1], 13, SKINB, false, 2.2) + (after ? "" : line(hand1[0] - 6, hand1[1] - 4, hand1[0] + 6, hand1[1] - 4, SKINS, 2));
  s += (pa > 0.5 ? "" : circle(hand2[0], hand2[1], 13, SKINB, false, 2.2)) + (after ? "" : line(hand2[0] - 6, hand2[1] - 4, hand2[0] + 6, hand2[1] - 4, SKINS, 2));
  // شد وعرق وخطوط حركة
  if (!after) {
    s += shakeLines(N[0] + 4, N[1], t, ease(u / 0.5), 34);
    for (var i = 0; i < 3; i++) { var p = wrap(t * 1.3 + i / 3, 0, 1), hd = zw(X, Y, S, lean, -10 + i * 14, -556); s += op(1 - p, dropS(hd[0] - 30 * p + i * 18 - 18, hd[1] - 10 + 40 * p * p - 30 * Math.sin(p * 3), 0.28, "#bfe0ef")); }
    s += tag("شفففط", N[0] + 120, N[1] + 95, (u - 0.4) / 0.4, ORANGE, 26);
  }
  s += burst(N[0] + 10, N[1], (u - popU) / 0.5) + (u < popU + 1.1 ? tag("بلوب!", N[0] + 105, N[1] - 75, (u - popU) / 0.3, ORANGE, 30) : "");
  // فلاش الخلع
  s += op(u > popU && u < popU + 0.12 ? 0.5 : 0, R(-400, -300, 1440, 1600, "#fffbe8", 0, 0));
  // علامة استفهام على «تعمل إيه؟»
  if (u > d - 1.4) s += qMark(N[0] + 95, N[1] - 95, (u - (d - 1.4)) / 0.4, t) + ring(M[0], M[1], 30, t, ease((u - (d - 1.6)) / 0.6));
  return s;
});

shot(1, camPush(320, 500, 1, 1.05), function (u, d, t) { return paper(); });
