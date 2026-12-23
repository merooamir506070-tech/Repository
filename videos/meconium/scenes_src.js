// ══ المشاهد ══
var TX = [0, 0];
// ── جوه الرحم من قريب (المشاهد 0–6): بطانة وردي، مشيمة كبيرة، حبل سري مجدول، والبيبي قاعد وراسه لفوق ──
var UX = 262, UY = 640, US = 1.36, PUF = "#6f8438", PUFD = "#55682a", PEE = "#efce74";
function U(p) { return [UX + US * p[0], UY + US * p[1]]; }
function UP(P) { return P.map(U); }
function raw(x, y, s, inner) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s.toFixed(4) + ')">' + inner + '</g>'; }
// سحابة ملمومة (عقي أو بول)
function puff(x, y, s, k, col, dk, t) {
  k = clamp(k); if (k <= .01) return ""; var P = [[0, 0, 50], [-48, 12, 36], [46, 16, 38], [-22, -38, 34], [28, -36, 36], [-14, 40, 38], [30, 44, 32]], a = "", b = "", c = "";
  P.forEach(function (q, i) { var w = 1 + .06 * Math.sin(t * 2.2 + i), x1 = q[0] * k, y1 = q[1] * k, r = q[2] * k * w; a += '<circle cx="' + f(x1) + '" cy="' + f(y1) + '" r="' + f(r + 3.2) + '" fill="' + INK + '"/>'; b += '<circle cx="' + f(x1) + '" cy="' + f(y1) + '" r="' + f(r) + '" fill="' + col + '"/>'; });
  c = stk("M-70 22 q6 20 26 22 M-6 -58 q-22 -10 -34 8 M34 40 q20 4 28 -12 M-8 14 q16 6 26 -8", dk, 5);
  return raw(x, y, s, a + b + raw(0, 0, k, c));
}
// حبل سري مجدول: شرايط أحمر وأزرق على أبيض
function cordT(P, w, t) {
  P = crPts(P, 12); var d = poly(P), s = stk(d, INK, w + 5) + stk(d, "#f3e6e2", w), n = Math.round(w > 25 ? 40 : 34);
  for (var i = 0; i < n; i++) { var p = (i + .5) / n, q = along(P, p), q2 = along(P, Math.min(1, p + .01)), a = Math.atan2(q2[1] - q[1], q2[0] - q[0]), nx = -Math.sin(a), ny = Math.cos(a), h = w * .36, l = w * .34; s += stk("M" + f(q[0] + nx * h - Math.cos(a) * l) + " " + f(q[1] + ny * h - Math.sin(a) * l) + " L" + f(q[0] - nx * h + Math.cos(a) * l) + " " + f(q[1] - ny * h + Math.sin(a) * l), i % 2 ? "#4f77b8" : "#c4414a", w * .3); }
  return s;
}
// o.tint لون فوق الخلفية، o.tk قوته، o.water مية زرقا (0..1)، وباقي o بتاع fetus
function inside(t, o) {
  o = o || {}; var s = R(-600, -600, 1840, 2400, "#cc6470", 0), i;
  [[-40, 500, 120, 620, 60, 800, 260, 1080], [700, 60, 560, 300, 640, 480, 600, 700], [420, -20, 440, 200, 560, 330, 700, 380], [20, 980, 220, 940, 420, 1000, 700, 900], [-30, 300, 60, 420, 20, 600, 80, 760]].forEach(function (v) { s += stk("M" + v[0] + " " + v[1] + " C" + v.slice(2).join(" "), "#a94656", 20, ' opacity=".55"') + stk("M" + v[0] + " " + v[1] + " C" + v.slice(2).join(" "), "#dd8088", 5, ' opacity=".35"'); });
  s += '<ellipse cx="330" cy="560" rx="330" ry="430" fill="#e58a8c" opacity=".45"/><ellipse cx="330" cy="560" rx="220" ry="300" fill="#f0a6a0" opacity=".35"/><rect x="-600" y="-600" width="1840" height="2400" fill="url(#hatch)" opacity=".45"/>';
  if (o.tk) s += '<rect x="-600" y="-600" width="1840" height="2400" fill="' + o.tint + '" opacity="' + f(o.tk) + '"/>';
  if (o.water) { s += '<rect x="-600" y="-600" width="1840" height="2400" fill="#bfe3ee" opacity="' + f(.8 * o.water) + '"/>'; for (i = 0; i < 9; i++) s += op(.8 * o.water, stk("M" + f(-40 + hash(i) * 500 + 18 * Math.sin(t + i)) + " " + f(330 + i * 82) + " q28 -16 56 0 t56 0 t56 0", "#fff", 5)); }
  // المشيمة: قرص كبير بفصوص وعروق
  var px = 176, py = 214 + 3 * Math.sin(t * 1.2), lob = "", vs = "";
  for (i = 0; i < 17; i++) { var a = i < 11 ? i / 11 * 6.283 : (i - 11) / 6 * 6.283 + .4, rr = i < 11 ? 138 : 72, lr = i < 11 ? 33 : 30; lob += circle(px + rr * Math.cos(a), py + rr * Math.sin(a), lr + 1.2 * Math.sin(t * 2.4 + i), i % 2 ? "#a83643" : "#97303d", false, 2) + stk("M" + f(px + rr * Math.cos(a) - lr * .4) + " " + f(py + rr * Math.sin(a) - lr * .45) + " q8 -8 18 -6", "#d8707a", 4, ' opacity=".7"'); }
  for (i = 0; i < 8; i++) { var b = i / 8 * 6.283 + .2, c = i % 2 ? "#c4414a" : "#4f77b8"; vs += stk("M" + px + " " + f(py) + " q" + f(60 * Math.cos(b + .5)) + " " + f(60 * Math.sin(b + .5)) + " " + f(128 * Math.cos(b)) + " " + f(128 * Math.sin(b)), INK, 12) + stk("M" + px + " " + f(py) + " q" + f(60 * Math.cos(b + .5)) + " " + f(60 * Math.sin(b + .5)) + " " + f(128 * Math.cos(b)) + " " + f(128 * Math.sin(b)), c, 7.5); }
  s += circle(px, py, 182, "#7d2431", true, 4) + lob + vs;
  for (i = 0; i < 16; i++) s += circle(wrap(hash(i + 2) * 640 + 18 * Math.sin(t * .6 + i), 0, 640), wrap(hash(i + 31) * 900 + t * 8, 60, 1040), 2.5 + hash(i) * 3, "#fbeee4", false, .8);
  var bob = 6 * Math.sin(t * 1.2), nv = U([82, 44]);
  var CP = [[px, py], [330, 256], [470, 310 + 5 * Math.sin(t)], [560, 440 + 5 * Math.cos(t * 1.1)], [556, 590], [478, 676], [nv[0], nv[1] + bob]];
  if (o.behind) s += o.behind;
  s += cordT(CP, 27, t) + '<g transform="translate(0 ' + f(bob) + ')">' + raw(UX, UY, US, fetus(t, o)) + (o.over || "") + '</g>';
  return s;
}
// حاجات عايمة داخلة على البق: نقط مية، شعر، خلايا
function bitAt(x, y, kind, s, a) { return kind === 0 ? raw(x, y, s, circle(0, 0, 11, "#8fd0ea", false, 2.4) + stk("M-5 -3 q2 -4 6 -4", "#fff", 2.6)) : kind === 1 ? '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(a) + ') scale(' + s.toFixed(3) + ')">' + stk("M-26 0 q9 -13 18 0 t18 0 t16 -4", INK, 7) + stk("M-26 0 q9 -13 18 0 t18 0 t16 -4", "#a8763f", 4) + '</g>' : '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(a) + ') scale(' + s.toFixed(3) + ')">' + shape("M-14 -4 L-5 -13 L10 -10 L15 3 L4 13 L-10 10 Z", "#fbe0c4", false, 2.4) + circle(0, 0, 3.4, "#b56a4a", false, 1) + '</g>'; }
var LEAD = [[700, 610], [600, 540], [500, 480]];
function stream(t, n, kinds, sp, k) { var P = LEAD.concat([U([106, -105])]), s = ""; for (var i = 0; i < n; i++) { var p = (t * sp + i / n) % 1, q = along(P, p), kd = kinds[i % kinds.length], w = (1 - p) * 34 * Math.sin(i * 2.4 + t); s += op(clamp(k) * clamp((1 - p) * 8), bitAt(q[0], q[1] + w, kd, lerp(1.25, .55, p), i * 40 + t * 40)); } return s; }

// 0: شباك في بطن الأم، والكاميرا بتدخل منه
var W0 = [296, 432], M0 = [222, 1562, 2.6], WM = [M0[0] + 74 * M0[2], M0[1] - 317 * M0[2]], WK = 1.6, Z0 = 2.7;
shot(0, function (u, d) { var k = ease((u - .45) / 1.75); return [lerp(320, WM[0], k), lerp(545, WM[1] + 4, k), Math.exp(lerp(0, Math.log(Z0), k))]; }, function (u, d, t) {
  var k = ease((u - .45) / 1.75), s = paper() + R(446, 200, 260, 270, "#dfe9ee", 3, 4) + line(576, 200, 576, 470, INK, 2.4) + line(446, 335, 706, 335, INK, 2.4) + R(430, 470, 292, 24, WOOD, 2.6) + mama(M0[0], M0[1], M0[2], t, { stand: 1, belly: 1, smile: 1, hand: [22, -276] });
  var b = Math.sin(t * 2.2) * 3.6, ov = function (rx, ry) { return "M" + f(W0[0] - rx) + " " + W0[1] + " a" + f(rx) + " " + f(ry) + " 0 1 0 " + f(2 * rx) + " 0 a" + f(rx) + " " + f(ry) + " 0 1 0 " + f(-2 * rx) + " 0 Z"; }, w = '<path d="' + ov(69, 84) + '" fill="#f4cf8a" stroke="' + INK + '" stroke-width="1.6"/><path d="' + ov(65, 80) + '" fill="' + WALL + '" stroke="' + INK + '" stroke-width="1.2"/>';
  var inr = '<rect x="200" y="280" width="240" height="280" fill="#cc6470"/><ellipse cx="' + W0[0] + '" cy="' + W0[1] + '" rx="50" ry="70" fill="#f0a6a0" opacity=".5"/>';
  inr += raw(W0[0], W0[1], .178, G(-320, -560, 1, shape("M180 150 C250 110 390 110 460 150 C440 200 200 200 180 150 Z", "#97303d", true, 6) + cordT([[330, 170], [470, 230], [540, 380], [520, 500], [404, 494]], 24, t)
    + puff(170, 330, 1.25, K(u, .7, 1.2), PUF, PUFD, t) + puff(250, 235, .7, K(u, 1.0, 1.1), PUF, PUFD, t + 2) + '<g transform="translate(' + BX0 + ' ' + f(BY0 + 4 * Math.sin(t * 1.4)) + ') scale(' + BSC + ' ' + (-BSC) + ')">' + fetus(t, { org: 0, wide: 1 }) + '</g>'));
  s += '<g transform="translate(' + f(WM[0] - W0[0] * WK) + ' ' + f(WM[1] - W0[1] * WK + b) + ') scale(' + WK + ')">' + w + clipD(ov(59, 74), inr) + '<path d="' + ov(59, 74) + '" fill="none" stroke="' + INK + '" stroke-width="1.8"/></g>';
  return s + scr([WM[0], WM[1] + 4, Z0], op(clamp((k - .8) * 5), qMark(530, 300, (u - 1.95) / .35, t, 1.25)));
});
// 1: أيوه ممكن (سحابة خضرا)… بس في الطبيعي ماسكه (جسمه شفاف والقفل)
shot(1, function (u, d) { var k = ease((u - 1.6) / 1.2); return [lerp(320, 285, k), lerp(545, 650, k), lerp(1, 1.3, k)]; }, function (u, d, t) {
  var h = K(u, 1.65, .5), gone = 1 - h, an = U([-34, 168]), g = K(u, .35, 1.1) * gone;
  var s = inside(t, { org: h, xr: h, mec: h * .95, gutGlow: h * .5, wide: gone > .5 ? 1 : 0, shock: g, tint: "#7c7a35", tk: .4 * g, behind: puff(an[0] - 40, an[1] + 44, 1.35, g, PUF, PUFD, t) + puff(an[0] + 74, an[1] + 80, .75, K(u, .7, .9) * gone, PUF, PUFD, t + 1) });
  s += tag("أيوه ممكن", 455, 960, u < 1.65 ? (u - .5) / .35 : 0, OLIVE, 44);
  var a = U([-26, 164]), k = pop((u - 2.25) / .4), by = 6 * Math.sin(t * 1.2);
  if (k > 0) s += '<g transform="translate(' + f(a[0]) + ' ' + f(a[1] + 24 + by) + ') rotate(' + f(4 * Math.sin(t * 6)) + ') scale(' + k.toFixed(3) + ')">' + stk("M-15 -6 V-22 C-15 -44 15 -44 15 -22 V-6", INK, 12) + stk("M-15 -6 V-22 C-15 -44 15 -44 15 -22 V-6", "#c9ccd2", 7) + R(-26, -8, 52, 40, "#e0b04a", 2.8, 7) + circle(0, 9, 5, INK) + line(0, 9, 0, 20, INK, 4) + '</g>';
  return s + tag("ماسكه", 400, 985, (u - 2.35) / .35, ORANGE, 36);
});
// 2: جاي منين؟ الأمعاء مليانة، ومفيش أكل
shot(2, camMove([300, 560, 1.05], [285, 640, 1.42]), function (u, d, t) {
  var s = inside(t, { xr: 1, mec: .95, gutGlow: .6 + .35 * Math.sin(t * 5) }), c = U([0, 82]);
  s += '<ellipse cx="' + f(c[0]) + '" cy="' + f(c[1] + 6 * Math.sin(t * 1.2)) + '" rx="' + f(116 + 4 * Math.sin(t * 4)) + '" ry="96" fill="none" stroke="' + ORANGE + '" stroke-width="8" stroke-dasharray="20 14" stroke-dashoffset="' + f(-t * 40) + '" opacity="' + f(K(u, .3, .4)) + '"/>';
  s += op(1, "");
  return s + scr([285, 640, 1.42], qMark(110, 900, (u - .9) / .4, t, 1.2) + pbub(500, 905, (u - 1.75) / .4, circle(0, 0, 98, BONE, false, 3.4) + circle(0, 0, 64, "#e6dfca", true, 2) + stk("M-40 -20 A44 44 0 0 1 -6 -44", "#fff", 6) + T("فاضي", 0, 14, 36, ORANGE, 900)));
});
// 3: كيس مليان مية
shot(3, camMove([300, 600, 1.3], [320, 540, 1.0]), function (u, d, t) {
  var w = K(u, .7, .9), s = inside(t, { org: 0, water: w });
  for (var i = 0; i < 12; i++) { var p = (t * .16 + hash(i)) % 1; s += op(w * (1 - p * .5), circle(40 + hash(i + 5) * 560 + 10 * Math.sin(t * 2 + i), 1040 - p * 900, 5 + hash(i + 9) * 9, "#e3f4f8", false, 2)); }
  return s + tag("السائل الأمنيوسي", 330, 985, (u - 1.9) / .4, BLUE, 40);
});
// 4: بيبلع نقط المية
var C4 = [370, 560, 1.42];
shot(4, hold(C4), function (u, d, t) {
  var m = Math.max(0, Math.sin(t * 6)), k = K(u, .5, .3), s = inside(t, { xr: 1, open: m, stoF: 0, over: op(k, flow(UP(ESOB), t, 8, "#8fd0ea", .5, 6)) + stoU(K(u, 1.0, 1.4), t) });
  s += stream(t, 9, [0], .5, k);
  var lv = K(u, 1.3, 1.5), q = pop((u - 1.0) / .4);
  var cup = '<g transform="translate(505 820) scale(' + (q * .92).toFixed(3) + ')">' + shape("M-74 -130 L-62 96 Q0 108 62 96 L74 -130 Z", "#f4f8f8", false, 3.4) + clipD("M-72 -130 L-60 94 Q0 106 60 94 L72 -130 Z", R(-90, 96 - 150 * lv + 3 * Math.sin(t * 4), 180, 170, "#8fc3d8", 2)) + [0, 1, 2, 3].map(function (i) { return line(-66 + i * 2, -50 + i * 38, -36, -50 + i * 38, INK, 2.4); }).join("") + stk("M72 -90 C120 -90 116 30 66 40", INK, 13) + stk("M72 -90 C120 -90 116 30 66 40", "#e8efef", 8) + '</g>';
  return s + scr(C4, cup + tag("أكتر من نص لتر كل يوم", 350, 990, (u - 2.0) / .4, ORANGE, 34));
});
// مية في المعدة (المعدة هنا راسها لفوق)
function stoU(k, t) { if (k <= 0) return ""; var y = lerp(54, 20, clamp(k)); return raw(UX, UY, US, clipD(STO, R(-40, y + 1.5 * Math.sin(t * 5), 110, 60, "#8fc3d8", 1.6)) + '<path d="' + STO + '" fill="none" stroke="' + INK + '" stroke-width="2.2"/>'); }
// 5: يمتصها، ينزّلها بول، ترجع للكيس ويشربها تاني
shot(5, camMove([340, 600, 1.12], [335, 590, 1.04]), function (u, d, t) {
  var pk = K(u, 1.9, .6), g = U([92, 112]), over = stoU(1, t) + op(K(u, .3, .3), flow(UP([[20, 40], [-10, 60], [-36, 52], [-58, 32]]), t, 6, "#5db4d8", .8, 7)) + op(pk, flow(UP([[-54, 32], [-30, 60], [20, 90], [60, 102]]), t, 7, "#e0b030", .8, 6));
  var s = inside(t, { xr: 1, kid: 1, stoF: 0, open: u > 3.2 ? Math.max(0, Math.sin(t * 6)) : 0, over: over });
  s += puff(g[0] + 118, g[1] - 14, .85, K(u, 2.1, .8), PEE, "#c99f35", t) + puff(g[0] + 178, g[1] + 78, .45, K(u, 2.4, .7), PEE, "#c99f35", t + 1);
  for (var i = 0; i < 4; i++) { var p = (t * .9 + i / 4) % 1; s += op(pk * (1 - p), circle(lerp(g[0], g[0] + 80, p), lerp(g[1], g[1] - 14, p), 8, PEE, false, 2)); }
  // سهم راجع للبق
  var A = crPts([[g[0] + 160, g[1] - 84], [600, 640], [596, 540], [540, 480], [U([126, -106])[0], U([126, -106])[1]]], 12), k = K(u, 3.0, .8);
  if (k > 0) { var Q = partP(A, k), e = Q[40], e0 = Q[36], a = Math.atan2(e[1] - e0[1], e[0] - e0[0]) * 57.3; s += stk(smooth(Q), INK, 21) + stk(smooth(Q), "#fff", 14) + '<g transform="translate(' + f(e[0]) + ' ' + f(e[1]) + ') rotate(' + f(a) + ')">' + shape("M-12 -27 L30 0 L-12 27 Z", "#fff", false, 3.4) + '</g>' + op(clamp(k * 3 - 2), flow(A, t, 5, PEE, .5, 8)); }
  return s + tag("بيمتصها", 335, 985, u < 1.95 ? (u - .7) / .35 : 0, BLUE, 32) + tag("بول", 520, 960, (u - 2.3) / .35, "#a8780c", 34) + tag("وترجع تاني", 240, 1000, (u - 3.4) / .35, OLIVE, 34);
});
// 6: المية بتروح، والشعر والخلايا بيفضلوا في الأمعاء
var C6 = [345, 620, 1.36];
shot(6, hold(C6), function (u, d, t) {
  var P = UP(BOWEL), n = 26, g = flow(UP(ESOB), t, 6, "#e6c9a0", .6, 5);
  for (var i = 0; i < n; i++) { var e = .08 + .9 * (1 - i / n), p = Math.min(e, Math.max(0, (u - .3 - hash(i) * .9) * .85)); if (p <= 0) continue; var q = along(P, p); g += bitAt(q[0] + 4 * Math.sin(i * 3), q[1] + 4 * Math.cos(i * 2), 1 + i % 2, .5, i * 50); }
  var s = inside(t, { xr: 1, open: Math.max(0, Math.sin(t * 6)), gutGlow: .5 * K(u, 1.3, .5), over: g }) + stream(t, 12, [0, 1, 2, 1], .45, 1);
  return s + scr(C6, tag("بيفضل في الأمعاء", 360, 990, (u - 1.4) / .4, OLIVE, 38));
});
// 7: مكونات العقي تحت العدسة
shot(7, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper(), i, A = "", B = "", C = "", D = "", bg = function (c) { return '<rect x="-150" y="-150" width="300" height="300" fill="' + c + '"/>'; };
  for (i = 0; i < 9; i++) A += G(-78 + (i % 3) * 78 + 14 * (hash(i) - .5) + 5 * Math.sin(t + i), -76 + Math.floor(i / 3) * 76 + 14 * (hash(i + 9) - .5) + 5 * Math.cos(t * .8 + i), 1, shape("M-34 -8 L-14 -32 L22 -26 L36 4 L14 30 L-22 26 Z", ["#f2c7a6", "#e9b48f", "#f7d9bf"][i % 3], false, 2.4) + circle(2, 0, 7, "#b56a4a", false, 1.4), i * 50 + 6 * Math.sin(t + i));
  for (i = 0; i < 10; i++) B += stk("M" + f(-120 + i * 24) + " " + f(-90 + hash(i) * 60) + " q" + f(30 + 8 * Math.sin(t * 1.5 + i)) + " 50 -6 100 q-18 30 6 54", i % 2 ? "#8a5f34" : "#b58a55", 4);
  for (i = 0; i < 6; i++) C += E(-58 + (i % 2) * 112, -72 + Math.floor(i / 2) * 72 + (i % 2) * 24 + 7 * Math.sin(t * 1.4 + i), 50, 30 + 5 * Math.sin(t * 2 + i), "#dfeef0", 2.2, ' fill-opacity=".85"') + stk("M" + f(-58 + (i % 2) * 112 - 24) + " " + f(-72 + Math.floor(i / 2) * 72 + (i % 2) * 24 - 10 + 7 * Math.sin(t * 1.4 + i)) + " q12 -10 26 -6", "#fff", 5);
  D += shape("M-20 -150 C-26 -90 -64 -60 -62 -10 C-60 44 -18 60 8 40 C40 16 26 -40 14 -76 C8 -100 10 -130 12 -150 Z", "#7f9a3a", true, 3); for (i = 0; i < 5; i++) { var p = (t * .5 + i / 5) % 1; D += G(-10 + 12 * Math.sin(i * 3), 50 + p * 80, .5 * (1 - p * .4), dropS(0, 0, 1, "#b7bf3f")); }
  var Q = [[180, 330, A, "#fbe9da", "خلايا جلد", .05, ORANGE], [460, 330, B, "#eef0e4", "شعر خفيف", .95, ORANGE], [180, 700, C, "#c7dde2", "مخاط", 2.6, BLUE], [460, 700, D, "#f3edcf", "عصارة صفرا", 3.05, OLIVE]];
  Q.forEach(function (q) { s += inset(q[0], q[1], 128, bg(q[3]) + q[2], (u - q[5]) / .4) + tag(q[4], q[0], q[1] + 168, (u - q[5] - .1) / .35, q[6], 30); });
  s += op(K(u, 3.3, .4), stk("M268 420 L300 470 M372 420 L340 470 M268 610 L300 560 M372 610 L340 560", ORANGE, 7)) + pbub(320, 515, (u - 3.4) / .4, blob(0, 8, .5, t));
  return s;
});
// 8: بيتجمع شهور ويسود
var C8 = [300, 440, 1.75];
shot(8, hold(C8), function (u, d, t) {
  var k = clamp(u / 3), s = paper() + womb(t, { mec: K(u, .1, 2.6), bits: 8 }), m = Math.round(lerp(4, 9, clamp(u / 1.5)));
  var cal = G(130, 270, 1, card(-80, -90, 160, 180) + R(-80, -90, 160, 46, ORANGE, 2.6, 12) + T("الشهر", 0, -56, 28, "#fff", 900) + T(ar(m), 0, 60, 92, INK, 900));
  var sp = G(480, 760, pop((u - 2.35) / .4), circle(0, 0, 138, "#f8f2e4", false, 3.4) + G(0, -46, 1, stk("M-24 0 L112 -74", INK, 15) + stk("M-24 0 L112 -74", "#b9bcc0", 9) + E(-46, 10, 48, 26, "#c9ccd0", 3) + E(-46, 5, 40, 19, MECD, 0) + shape("M-70 12 C-64 40 -60 " + f(80 + 18 * Math.sin(t * 2)) + " -54 " + f(108 + 18 * Math.sin(t * 2)) + " C-46 " + f(118 + 18 * Math.sin(t * 2)) + " -38 " + f(108 + 18 * Math.sin(t * 2)) + " -40 98 C-40 70 -30 40 -24 14 Z", MECD, false, 2) + E(-46, 130, 50, 13, MECD, 2)));
  return s + scr(C8, cal + sp + tag("لزجة زي الزفت", 470, 930, (u - 2.7) / .4, ORANGE, 32));
});
// 9: العقي
shot(9, camMove([320, 540, 1.0], [320, 580, 1.12]), function (u, d, t) {
  var s = paper(), sw = 5 * Math.sin(t * 1.8) * (1 - .4 * clamp(u / 3)), y = lerp(-220, 0, K(u, 0, .5));
  s += G(320, 690, 1, shape("M-210 -190 C-110 -170 110 -170 210 -190 L232 -96 C150 -80 128 -30 128 20 C128 70 150 110 232 124 L210 210 C110 190 -110 190 -210 210 L-232 124 C-150 110 -128 70 -128 20 C-128 -30 -150 -80 -232 -96 Z", "#fbfaf4", true, 3.4) + R(-250, -180, 46, 62, "#9cc9dd", 2.6, 6) + R(204, -180, 46, 62, "#9cc9dd", 2.6, 6) + stk("M-108 -150 C-84 -60 -84 90 -108 170 M108 -150 C84 -60 84 90 108 170", "#cfd6d2", 5, ' stroke-dasharray="10 9"') + blob(0, 20, 1.0 * (.9 + .1 * pop(u / .4)), t));
  for (var i = 0; i < 3; i++) s += stk("M" + (250 + i * 70) + " " + f(585 - ((t * 26 + i * 20) % 50)) + " q12 -14 0 -28 t0 -28", OLIVE, 4, ' opacity=".45"');
  s += '<g transform="translate(320 ' + f(y + 90) + ') rotate(' + f(sw) + ')">' + line(-110, -100, -110, 70, INK, 5) + line(110, -100, 110, 70, INK, 5) + R(-190, 70, 380, 160, "#b98a55", 3.4, 14) + R(-176, 84, 352, 132, "#e9d3a4", 2, 10) + T("العِقي", 0, 176, 84, MECD, 900) + '</g>';
  return s + tag("أول براز في حياته", 320, 970, (u - 1.4) / .4, ORANGE, 36);
});
// 10: أول يوم أو يومين
shot(10, camMove([320, 540, 1.08], [320, 550, 1.0]), function (u, d, t) {
  var s = paper(), k = K(u, .5, 2);
  s += R(70, 420, 500, 500, "#c79a63", 3.4, 40) + R(94, 444, 452, 452, "#dcebef", 2.6, 30) + '<rect x="94" y="444" width="452" height="452" rx="30" fill="url(#hatch)" opacity=".5"/>' + R(180, 460, 280, 110, "#ffffff", 2.4, 40);
  s += newborn(320, 690, 1.1, t, { mec: K(u, 1.5, .6), wake: 1 }) + clockC(150, 290, 88, u < 2 ? clamp(u / 1.9) : clamp((u - 2) / 1), t, ORANGE);
  s += pbub(440, 290, (u - .8) / .4, card(-150, -66, 300, 132) + T(u > 2.0 ? "٤٨ ساعة" : "٢٤ ساعة", 0, 22, 58, u > 2.0 ? ORANGE : OLIVE, 900));
  return s;
});
// 11: واحدة من كل ست
shot(11, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper(), k = K(u, 3.0, .9);
  for (var i = 0; i < 6; i++) { var x = 120 + (i % 3) * 200, y = 350 + (i > 2 ? 350 : 0), hit = i === 4, z = pop((u - .2 - i * .14) / .35); if (z > 0) s += wombMini(x, y, .335 * z * 1, t + i, { bits: 4, mec: hit ? .8 - .3 * k : .8, col: hit ? mix(FLU, GRN, k) : FLU, cloud: hit ? k * .8 : 0, org: 1 }); }
  s += ring(320, 700, 124, t, K(u, 3.1, .5));
  return s + numBox("١ من كل ٦", 320, 960, (u - 1.3) / .4, 40);
});
// 12: بعد ٤٢ أسبوع
shot(12, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper(), w = Math.round(lerp(38, 42, clamp(u / 1.4))), k = K(u, 1.9, .9) * .27, a = k * 6.2832 - 1.5708;
  s += G(320, 270, 1, card(-150, -110, 300, 220) + R(-150, -110, 300, 56, w >= 42 ? ORANGE : BLUE, 2.6, 14) + T("الأسبوع", 0, -70, 34, "#fff", 900) + T(ar(w) + (w >= 42 ? "+" : ""), 0, 72, 116, INK, 900));
  s += circle(320, 700, 218, "#e6dfca", true, 4) + (k > .003 ? '<path d="M320 700 L320 482 A218 218 0 0 1 ' + f(320 + 218 * Math.cos(a)) + ' ' + f(700 + 218 * Math.sin(a)) + ' Z" fill="' + MEC + '" stroke="' + INK + '" stroke-width="3"/>' : "") + stk("M320 482 V918 M102 700 H538", INK, 2, ' stroke-dasharray="8 9" opacity=".5"');
  s += circle(320, 700, 122, FLU, false, 3) + clipD(circD(320, 700, 120), wombMini(320, 700, .3, t, { col: mix(FLU, GRN, K(u, 2, .8)), bits: 4, mec: .5 }));
  return s + tag("أكتر من الربع", 460, 500, (u - 2.7) / .4, ORANGE, 34);
});
// 13: الأمعاء كبرت وبدأت تشتغل
shot(13, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + '<g opacity=".95">' + wombMini(320, 330, .52, t, { mec: .7, gutGlow: .7 }) + '</g>', i, up = "", dn = "", mU = "", mD = "", ph = t * 2.6, rad = function (x) { return 74 - 40 * Math.pow(Math.max(0, Math.sin(x * .0165 - ph)), 3); };
  s += stk("M262 272 L70 604 M336 272 L570 604", INK, 2.4, ' stroke-dasharray="9 8"');
  for (i = 0; i <= 44; i++) { var x = -20 + i * 16, r = rad(x), y = 770; up += (i ? "L" : "M") + f(x) + " " + f(y - r - 24); dn = "L" + f(x) + " " + f(y + r + 24) + dn; mU += (i ? "L" : "M") + f(x) + " " + f(y - r); mD = "L" + f(x) + " " + f(y + r) + mD; }
  s += clipD("M40 610 H600 V930 H40 Z", R(40, 610, 560, 320, "#fbeadf", 0) + shape(up + dn + "Z", "#e08f82", true, 3.4) + shape(mU + mD + "Z", "#f7cfc2", false, 2.4) + clipD(mU + mD + "Z", [0, 1, 2].map(function (j) { var x = wrap((ph + 4.712) / .0165 + j * 380.8, -260, 882.4); return E(x, 772, 128, 60, MECD, 2.4) + E(x - 12, 758, 88, 28, MEC, 0) + stk("M" + f(x - 56) + " 742 q20 -14 44 -8", "#c4cf94", 6, ' opacity=".7"'); }).join(""))) + R(40, 610, 560, 320, "none", 3.6, 6);
  s += op(K(u, .8, .4), arrow(200 + 24 * Math.sin(t * 4), 896, 430 + 24 * Math.sin(t * 4), 896, ORANGE, 9));
  return s + tag("بدأت تشتغل", 320, 985, (u - 1.6) / .4, OLIVE, 36) + check(560, 330, (u - 1.0) / .4);
});
// 14: الأكسجين قليل
shot(14, camMove([320, 550, 1.0], [325, 550, 1.03]), function (u, d, t) {
  var k = K(u, .7, 1.5), v = lerp(1, .25, k), s = paper() + womb(t, { mec: .7, o2: v, bits: 6 });
  s += G(84, 300, 1, card(-46, -100, 92, 290) + R(-20, -30, 40, 200, "#e6dfca", 2.4, 20) + R(-20, 170 - 200 * v, 40, 200 * v, v > .55 ? "#6fb4d2" : ORANGE, 2.4, 20) + T("O2", 0, -48, 40, INK, 900));
  if (k > .8) s += warnSign(84, 540, 1.1, t);
  return s + tag("الأكسجين قليل", 320, 925, (u - 1.5) / .4, ORANGE, 34) + tag("الحبل السري", 474, 565, (u - .3) / .35 * (u < 1.5 ? 1 : 0), BLUE, 25);
});
// 15: المية بتخضر
shot(15, camMove([320, 545, 1.08], [320, 550, 1.0]), function (u, d, t) {
  var g = K(u, .5, 1.2), b = K(u, 1.95, .6), col = mix(mix(FLU, GRN, g), BRN, b);
  var s = paper() + womb(t, { mec: .75 - .4 * g, mecOut: 1, cloud: K(u, .05, 2.2), col: col, cloudCol: b > .5 ? "#5d4320" : MEC });
  return s + tag("شفافة", 320, 930, u < .85 ? (u - .1) / .3 : 0, BLUE, 38) + tag("أخضر", 180, 930, (u - 1.35) / .3, OLIVE, 38) + tag("أو بني", 460, 930, (u - 1.95) / .3, "#7a5426", 38);
});
// 16: المعدة أمان، الرئة خطر
var C16 = [366, 590, 1.85];
shot(16, hold(C16), function (u, d, t) {
  var dg = u > 1.5, by = 5 * Math.sin(t * 1.1), s = paper() + womb(t, { col: GRN, open: Math.max(0, Math.sin(t * 5)), stoF: .9, stoCol: "#7f8f45", lungRed: dg ? .55 + .45 * Math.sin(t * 7) : 0, lungG: dg ? K(u, 1.7, 1) : 0, bits: 6 });
  var lead = [[560, 640], [500, 690], W(MOUTH)];
  s += '<g transform="translate(0 ' + f(by) + ')">' + flow(lead, t, 6, MEC, .6, 6) + (dg ? flow(WP([[101, -106], [76, -104], [60, -98], [44, -74], [34, -50]]), t, 6, MEC, .7, 4) : flow(WP(ESOB), t, 8, MEC, .5, 4)) + '</g>';
  s += scr(C16, tag("المعدة: مش هنا", 180, 250, dg ? 0 : (u - .25) / .35, OLIVE, 34) + check(410, 250, dg ? 0 : (u - .6) / .35) + tag("الرئة: هنا الخطر", 220, 250, (u - 1.75) / .35, ORANGE, 38) + (dg ? warnSign(520, 250, 1.3, t) : ""));
  return s;
});
// 17: بتسد الشعب
shot(17, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var inf = K(u, 2.3, .8), s = paper(), LC = mix("#f0b9b4", "#d8503f", inf * (.8 + .2 * Math.sin(t * 6))), br = 1 + .02 * Math.sin(t * 5);
  var LL = "M-30 -120 C-90 -170 -190 -40 -196 90 C-200 150 -150 156 -110 136 C-70 118 -34 110 -30 60 Z", TR = "M0 -230 V-70 M0 -70 L-74 -10 M0 -70 L74 -10 M-74 -10 L-126 60 M-74 -10 L-70 84 M74 -10 L126 60 M74 -10 L70 84 M-126 60 L-160 100 M-126 60 L-118 112 M126 60 L160 100 M126 60 L118 112";
  s += G(320, 390, br, shape(LL, LC, true, 3.4) + '<g transform="scale(-1 1)">' + shape(LL, LC, true, 3.4) + '</g>' + stk(TR, INK, 25) + stk(TR, "#e8f1f2", 19) + stk("M-12 -210 H12 M-12 -185 H12 M-12 -160 H12 M-12 -135 H12 M-12 -110 H12", INK, 2.4));
  [[0, -150], [-40, -38], [38, -40], [-74, 30], [98, 24], [-126, 60], [126, 60], [70, 80]].forEach(function (q, i) { s += circle(320 + q[0], 390 + q[1] - 40 * (1 - K(u, .1 + i * .12, .6)), 12 * pop((u - .1 - i * .12) / .4), MEC, false, 2); });
  s += stk("M418 414 L250 640 M430 430 L500 660", INK, 2.4, ' stroke-dasharray="9 8"');
  // الشعبة من جوه
  var c = K(u, 1.0, .9), px = lerp(-140, 20, c), inn = '<rect x="-200" y="-200" width="400" height="400" fill="' + mix("#f7cfc2", "#e0705c", inf) + '"/>' + R(-220, -78, 440, 156, "#eef5f6", 3.4) + stk("M-200 -78 q20 -16 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 M-200 78 q20 16 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0", mix("#d98f88", "#b3321f", inf), 13);
  for (var i = 0; i < 6; i++) { var a = wrap(t * 90 + i * 40, 0, 190) * (1 - .3 * c); inn += op(1 - c * .5, circle(-180 + a * .75, -44 + (i % 3) * 44, 8, "#8fd0ea", false, 1.6)); }
  inn += G(px, 0, 1, shape("M-62 -74 C-20 -84 40 -70 58 -76 C78 -40 60 0 72 74 C30 82 -20 70 -58 76 C-76 30 -60 -20 -62 -74 Z", MECD, false, 3) + stk("M-36 -44 q30 -18 60 -4", "#c4cf94", 8, ' opacity=".7"'));
  s += inset(320, 790, 176, inn, (u - .6) / .4);
  return s + tag("انسداد", 130, 650, (u - 1.7) / .35, ORANGE, 34) + tag("التهاب", 520, 650, (u - 2.9) / .35, "#b3321f", 34);
});
// 18: خمسة في المية
shot(18, camMove([320, 540, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper(), k = K(u, 1.9, .5);
  for (var i = 0; i < 20; i++) { var x = 92 + (i % 5) * 114, y = 330 + Math.floor(i / 5) * 142, hit = i === 12, z = pop((u - .1 - i * .045) / .3), c = BSK; if (z <= 0) continue; s += op(hit ? 1 : 1 - .15 * k, G(x, y + 3 * Math.sin(t * 2 + i), z * (hit ? 1 + .14 * k : 1), (hit ? circle(0, 0, 60 * k, "#eab04e", false, 2.4) : "") + E(-41, 2, 7, 10, c, 2) + E(41, 2, 7, 10, c, 2) + circle(0, 0, 41, c, false, 2.6) + stk("M-12 -39 q8 12 20 2", "#7a5236", 4) + (hit && k > .5 ? stk("M-20 -2 l10 0 M10 -2 l10 0 M-10 20 q10 -9 20 0", INK, 3) : stk("M-22 -2 q6 6 12 0 M10 -2 q6 6 12 0 M-10 14 q10 9 20 0", INK, 2.8)) + E(-24, 12, 7, 5, "#ee9d86", 0, ' opacity=".6"') + E(24, 12, 7, 5, "#ee9d86", 0, ' opacity=".6"'))); }
  return s + tag("حوالي ٥٪ بس", 320, 930, (u - 2.0) / .4, ORANGE, 54) + tag("اطمني", 320, 215, (u - .1) / .35, OLIVE, 38);
});
// 19: الدكاترة بيتابعوا
shot(19, camMove([320, 540, 1.0], [320, 550, 1.04]), function (u, d, t) {
  var s, i;
  if (u < 1.5) {
    s = paper() + R(-600, 930, 1840, 400, "#d5cdb8", 3) + R(280, 220, 320, 260, "#4a5561", 3.4, 18) + R(300, 240, 280, 180, "#12211f", 2.6, 8) + R(420, 480, 40, 450, "#8a9299", 3) + R(350, 910, 180, 24, "#5c646b", 3, 8);
    var P = []; for (i = 0; i <= 70; i++) { var q = (i / 70 * 3 - t * 1.4) % 1; q = q < 0 ? q + 1 : q; P.push([306 + i * 3.8, 350 + (q > .45 && q < .5 ? -70 : q >= .5 && q < .55 ? 40 : 3 * Math.sin(i))]); }
    s += stk(poly(P), "#6fe08a", 5) + T(ar(140 + Math.round(3 * Math.sin(t * 2))), 530, 292, 44, "#6fe08a", 900) + heart(340, 280, .8 + .15 * Math.max(0, Math.sin(t * 9)), "#e0424b") + T("نبض البيبي", 440, 464, 30, "#f8f2e4", 900);
    return s + person(165, 930 - 92 * 3.4 - 14, 3.4, lerpPose(POSE.STAND, { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 20, fa1: -40, ua2: 84, fa2: 70, hd: -8 }, K(u, .1, .5)), { who: "doc", coat: 1 });
  }
  var v = u - 1.5, sq = .5 + .5 * Math.sin(t * 6), pl = 1 - K(v, 1.1, 1.0);
  s = paper() + R(40, 470, 560, 460, "#8fb3b0", 3.4, 26) + R(66, 496, 508, 408, "#f6f3ea", 2.6, 18) + '<path d="M120 170 H520 L590 470 H50 Z" fill="url(#glowO)" opacity=".5"/>' + R(120, 150, 400, 44, "#7d888c", 3.2, 14) + R(150, 188, 340, 14, "#ff9b4a", 2, 6);
  s += newborn(300, 740, 1.2, t, { mask: 1, down: 1, pale: pl * .7, wake: pl < .3 });
  s += stk("M314 636 H372", INK, 36) + stk("M314 636 H372", "#dfe8ea", 29) + stk("M330 622 v28 M350 622 v28", INK, 2.4) + G(448, 636, 1.2, E(0, 0, 70, 44 - 15 * sq, "#7fb7c4", 3.2) + '<ellipse rx="70" ry="' + f(44 - 15 * sq) + '" fill="url(#hatch)"/>' + limb2([190, -96], [110, -78], [34, -40 + 13 * sq], 44, 38, 26, COAT) + G(14, -34 + 13 * sq, 1, shape("M44 -22 C10 -34 -34 -22 -44 -6 C-46 6 -30 8 -16 4 L20 22 C40 24 52 0 44 -22 Z", SKINB, false, 2.6)));
  for (i = 0; i < 4; i++) { var q2 = (t * .8 + i / 4) % 1; s += op(1 - q2, circle(lerp(374, 312, q2), 636, 7, "#8fd0ea", false, 1.6)); }
  return s + tag("تدخّل فوري", 320, 985, (v - 1.3) / .35, ORANGE, 38);
});
// 20: على المستشفى
shot(20, camMove([320, 540, 1.0], [340, 550, 1.05]), function (u, d, t) {
  var s = paper() + R(-600, 900, 1840, 400, "#b9b2a2", 3) + '<rect x="-600" y="900" width="1840" height="400" fill="url(#hatch)" opacity=".5"/>' + R(-600, 985, 1840, 8, "#f4efe0", 0), i, w = Math.sin(t * 6), x = lerp(130, 225, clamp(u / d));
  s += R(400, 330, 340, 570, "#e9e4d6", 3.4) + '<rect x="400" y="330" width="340" height="570" fill="url(#hatch)" opacity=".5"/>' + R(414, 350, 240, 66, "#3f8f8a", 3, 8) + T("مستشفى", 524, 398, 40, "#fff", 900);
  for (i = 0; i < 6; i++) s += R(420 + (i % 3) * 78, 450 + Math.floor(i / 3) * 110, 60, 76, hash(i + Math.floor(t * .7)) > .4 ? "#f6dc8a" : "#bcd3da", 2.4, 4);
  s += R(440, 700, 170, 200, "#bfe0e6", 3.2, 4) + line(525, 700, 525, 900, INK, 3) + G(525, 672, 1, R(-9, -24, 18, 48, "#d23b34", 1.6) + R(-24, -9, 48, 18, "#d23b34", 0) );
  s += person(x - 78, 900 - 92 * 2.55 - 10, 2.55, { tr: -88, th1: 90 + w * 22, sh1: 96 + w * 14, th2: 90 - w * 22, sh2: 96 - w * 14, ua1: 96, fa1: 92, ua2: 40, fa2: 20, hd: 0 }, { who: "hus" }) + G(x - 84, 800, 1, R(-34, 0, 68, 56, "#c98a4a", 2.8, 8) + stk("M-16 0 C-16 -26 16 -26 16 0", INK, 5));
  s += mama(x + 66, 908 - Math.abs(Math.cos(t * 6)) * 5, .9, t, { stand: 1, belly: 1, walk: t * 6 });
  s += pbub(118, 260, (u - .55) / .4, card(-80, -90, 160, 180) + dropS(0, 10, 2, "#8da04a")) + pbub(300, 260, (u - 1.05) / .4, card(-80, -90, 160, 180) + dropS(0, 10, 2, "#8f6b38"));
  return s + tag("على طول!", 320, 1000, (u - 2.4) / .35, ORANGE, 40);
});
// زهرة الخشخاش وكبسولتها
function poppy(x, y, s, t, pod) {
  var a = 4 * Math.sin(t * 1.3 + x), g = stk("M0 0 C-14 100 16 200 0 330", INK, 13) + stk("M0 0 C-14 100 16 200 0 330", "#7d9a55", 8) + shape("M0 210 C-50 180 -96 196 -120 160 C-104 230 -50 250 0 236 Z", "#8fac63", true, 2.6);
  if (pod) { g += shape("M-10 6 C-70 -4 -78 -84 -44 -110 H44 C78 -84 70 -4 10 6 Z", "#a3b57c", true, 3) + shape("M-56 -108 L-40 -132 L-20 -118 L0 -138 L20 -118 L40 -132 L56 -108 Z", "#8b9d64", false, 2.8) + stk("M-20 -84 C-30 -56 -26 -36 -14 -18 M10 -88 C18 -60 18 -40 8 -18", "#5d6d3c", 3.4); for (var i = 0; i < 2; i++) { var p = (t * .4 + i / 2) % 1; g += op(1 - p * p, G(i ? 10 : -14, -14 + p * 90, .5, dropS(0, 0, 1, "#5b3d1e"))); } g += E(-15, -20, 7, 10, "#5b3d1e", 1.6) + E(9, -20, 7, 10, "#5b3d1e", 1.6); }
  else g += shape("M0 0 C-90 20 -130 -60 -80 -110 C-60 -130 -20 -110 0 -90 C20 -110 60 -130 80 -110 C130 -60 90 20 0 0 Z", "#d24a3a", true, 3) + shape("M0 -4 C-54 -10 -60 -70 -24 -92 C-6 -80 6 -80 24 -92 C60 -70 54 -10 0 -4 Z", "#e4674f", false, 2.4) + circle(0, -40, 17, "#2f2a26", false, 2);
  return G(x, y, s, g, a);
}
// 21: ميكونيوم = عصير الخشخاش
shot(21, camMove([320, 540, 1.0], [320, 545, 1.06]), function (u, d, t) {
  var s = R(-600, -600, 1840, 2400, "#dcc79a", 0) + '<rect x="-600" y="-600" width="1840" height="2400" fill="url(#hatch)" opacity=".4"/>', o = K(u, 0, .7), h = 400 * o;
  s += R(80, 540 - h, 480, 2 * h, "#f3e6c4", 3) + '<rect x="80" y="' + f(540 - h) + '" width="480" height="' + f(2 * h) + '" fill="url(#hatch)" opacity=".3"/>' + R(50, 514 - h, 540, 44, "#b98a55", 3.4, 22) + R(50, 522 + h, 540, 44, "#b98a55", 3.4, 22);
  s += op(K(u, .9, .4), T("ميكونيوم", 320, 268, 70, MECD, 900) + T("Meconium", 320, 322, 36, GREY, 700));
  s += op(K(u, 1.7, .4), T("μηκώνιον", 320, 396, 46, BLUE, 800)) + op(K(u, 1.9, .5), poppy(210, 560, .8, t, 0) + poppy(420, 560, .95, t + 1, 1));
  return s + tag("عصير الخشخاش", 320, 895, (u - 3.0) / .4, ORANGE, 44);
});
// 22: نفس اللون
shot(22, camMove([320, 540, 1.0], [320, 560, 1.08]), function (u, d, t) {
  var s = R(-600, -600, 1840, 2400, "#e2cfa6", 0) + '<rect x="-600" y="-600" width="1840" height="2400" fill="url(#hatch)" opacity=".4"/>' + R(-600, 800, 1840, 500, "#b98a55", 3.4) + '<rect x="-600" y="800" width="1840" height="500" fill="url(#hatch)" opacity=".6"/>';
  [70, 570].forEach(function (x) { s += R(x - 62, 150, 124, 34, "#efe6cf", 3) + R(x - 48, 184, 96, 616, "#efe6cf", 3) + stk("M" + (x - 26) + " 190 V800 M" + x + " 190 V800 M" + (x + 26) + " 190 V800", "#c9bb95", 5); });
  s += R(-600, 60, 1840, 90, "#e6d9b6", 3) + stk("M20 105 h30 v-22 h-18 v12 M120 105 h30 v-22 h-18 v12 M220 105 h30 v-22 h-18 v12 M320 105 h30 v-22 h-18 v12 M420 105 h30 v-22 h-18 v12 M520 105 h30 v-22 h-18 v12", "#b06a3c", 5);
  s += person(320, 940, 4.4, { tr: -90, th1: 90, sh1: 90, th2: 90, sh2: 90, ua1: 78, fa1: -20 + 8 * Math.sin(t * 4), ua2: 90, fa2: 60, hd: 16 }, { who: "gk", belt: 0, collar: 0 }) + shape("M268 690 C280 660 316 650 340 668 C352 690 346 740 330 802 L262 802 C254 760 256 720 268 690 Z", "#c8553d", true, 3) + stk("M290 676 C284 720 284 760 288 800 M314 670 C312 720 308 760 308 800", "#8f3626", 3);
  s += R(-600, 800, 1840, 500, "#b98a55", 3.4) + '<rect x="-600" y="800" width="1840" height="500" fill="url(#hatch)" opacity=".6"/>';
  var bowl = function (x, inner) { return G(x, 870, 1, E(0, 0, 118, 34, "#8f5a3a", 3.2) + E(0, -2, 100, 24, "#3b2a18", 0) + inner + shape("M-118 0 C-110 90 110 90 118 0 C80 40 -80 40 -118 0 Z", "#b9744a", true, 3.2)); };
  s += bowl(160, E(-20 + 6 * Math.sin(t * 2), -6, 30, 5, "#8a6a3c", 0)) + G(480, 880, 1, shape("M-118 6 C-60 -20 60 -20 118 6 L104 66 C40 48 -40 48 -104 66 Z", "#fbfaf4", true, 3.2)) + blob(480, 876, .72, t);
  s += tag("أفيون", 160, 1000, (u - 1.0) / .35, ORANGE, 34) + tag("عِقي", 480, 1000, (u - .3) / .35, OLIVE, 34) + pbub(320, 890, (u - 1.2) / .35, circle(0, 0, 38, BONE, false, 3) + stk("M-18 -8 H18 M-18 9 H18", ORANGE, 8));
  return s + pbub(420, 400, (u - .5) / .4, bubbleQ());
});
function bubbleQ() { return circle(0, 0, 66, "#f8f2e4", false, 3) + circle(-70, 60, 14, "#f8f2e4", false, 2.6) + T("!؟", 0, 24, 64, ORANGE, 900); }
// 23: مشهد المتابعة (الكارت المحفوظ)
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.4, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.4)), hp = K(u, tap - .75, .7) - K(u, tap + .45, .6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tap) < .1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, K(u, tap, .4), 6, 170);
  s += likeIcon(130, 890, (u - 1.85) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(K(u, 1.95, .3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
