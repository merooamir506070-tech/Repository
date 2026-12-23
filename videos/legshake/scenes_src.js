// ══ ليه رجلك بتتهز: الراجل من قدام، الساق من ورا، والشريان من جوه زي النفق ══
function S(u, a, b) { return ease((u - a) / (b - a)); }
function W(i, n) { return LN[i].w[n] - LN[i].start; }      // وقت الكلمة رقم n من أول السطر
function P_(d, col, w, ex) { return '<path d="' + d + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function blob(d, col, ex) { return '<path d="' + d + '" fill="' + col + '"' + (ex || "") + '/>'; }
function lbl(px, py, cx, cy, text, col, k, sz) { k = clamp(k); if (k <= 0) return ""; var a = clamp(k * 1.7); return P_("M" + f(px) + " " + f(py) + " L" + f(lerp(px, cx, a)) + " " + f(lerp(py, cy, a)), INK, 3) + circle(px, py, 6, col || ORANGE, false, 2) + tag(text, cx, cy, k * 0.5, col, sz || 30); }
function bn(t, hz) { return 0.5 - 0.5 * Math.cos(t * 6.283 * (hz || 2.2)); }
function closed(P) { var n = P.length, d = "M" + f(P[0][0]) + " " + f(P[0][1]); for (var i = 0; i < n; i++) { var a = P[(i + n - 1) % n], b = P[i], c = P[(i + 1) % n], e = P[(i + 2) % n]; d += " C" + f(b[0] + (c[0] - a[0]) / 6) + " " + f(b[1] + (c[1] - a[1]) / 6) + " " + f(c[0] - (e[0] - b[0]) / 6) + " " + f(c[1] - (e[1] - b[1]) / 6) + " " + f(c[0]) + " " + f(c[1]); } return d + " Z"; }
function mir(P) { return P.concat(P.slice().reverse().filter(function (q) { return q[0] !== 0; }).map(function (q) { return [-q[0], q[1]]; })); }   // نص شكل ومرايته
function mix(a, b, k) { var h = function (s, i) { return parseInt(s.substr(i, 2), 16); }, o = "#"; for (var i = 1; i < 7; i += 2) o += ("0" + Math.round(lerp(h(a, i), h(b, i), clamp(k))).toString(16)).slice(-2); return o; }
function CM(a, b, u0, u1) { return function (u, d) { var k = S(u, u0 || 0, u1 || d); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)]; }; }
function bg(col) { return '<rect x="-900" y="-900" width="2440" height="2900" fill="' + col + '"/>'; }
function limb(d, w, col, sw) { return P_(d, INK, w + (sw || 4) * 2) + P_(d, col, w); }
function rbc(x, y, r, col, a) { return G(x, y, 1, E(0, 0, r, r * 0.74, col, r > 12 ? 2.4 : 1.4) + '<ellipse rx="' + f(r * 0.5) + '" ry="' + f(r * 0.32) + '" fill="#000" opacity=".18"/>', a || 0); }
var SK = "#d79b76", SKD = "#bd7f5b", HAIR = "#2b2320", HOOD = "#d9a43a", HOODD = "#b98526", SHORT = "#4a4f5e", ART = "#c4453a", VEIN = "#5b7fa6", VEIND = "#8fabc9", MUS = "#cf6a55", BONEC = "#e8dab6";

// ── الراجل قاعد من قدام (المركز 0، القعدة y=0) ──
// o: k هزة رجله اليمين على الشاشة، kl الشمال، lap لابتوب، look [x,y]، mouth, sleepy, raise حواجب، xr أشعة على الرجلين، calf 0..1 المضخة، brain، nerve 0..1، shirt/hair/skin
function face(o) {
  var sk = o.skin || SK, hr = o.hair || HAIR, lx = (o.look || [0, 0])[0], ly = (o.look || [0, 0])[1], sl = o.sleepy || 0, bl = Math.sin((o.t || 0) * 1.7) > 0.985 ? 1 : 0, sh = lx * 5, s = "";
  s += E(-57, -326, 11, 17, sk, 4) + E(57, -326, 11, 17, sk, 4);
  s += shape("M-55 -350 C-58 -400 58 -400 55 -350 C58 -310 48 -282 26 -266 C12 -256 -12 -256 -26 -266 C-48 -282 -58 -310 -55 -350 Z", sk, false, 4.5);
  if (!o.fem) s += blob("M-54 -326 C-52 -296 -42 -278 -25 -267 C-10 -257 10 -257 25 -267 C42 -278 52 -296 54 -326 C46 -306 34 -300 20 -304 C8 -308 -8 -308 -20 -304 C-34 -300 -46 -306 -54 -326 Z", hr, ' opacity=".34"');
  if (o.fem) s += shape("M-62 -260 C-76 -330 -72 -412 0 -414 C72 -412 76 -330 62 -260 C52 -262 48 -280 52 -330 C46 -356 20 -372 -8 -374 C-30 -366 -46 -352 -51 -330 C-48 -280 -52 -262 -62 -260 Z", hr, false, 4.5);
  else s += shape("M-60 -336 C-70 -366 -64 -396 -42 -404 C-34 -420 -12 -416 -4 -410 C10 -422 34 -416 40 -406 C62 -400 70 -366 60 -336 C54 -344 52 -356 46 -366 C30 -360 16 -368 6 -366 C-10 -360 -26 -370 -40 -362 C-50 -354 -54 -344 -60 -336 Z", hr, false, 4.5) + P_("M-34 -392 q12 -12 26 -4 M4 -394 q14 -12 28 0", "#6b5c54", 3);
  if (o.brain) s += op(o.brain, G(0, -374, 1, E(0, 0, 53, 34, "#f6e7da", 3)) + G(0, -374, 0.9, G(0, 374, 1, brainF(o.t, 1))));
  [-1, 1].forEach(function (d) {
    var x = d * 24 + sh, op_ = clamp(1 - sl * 0.62) * (1 - bl);
    s += op_ < 0.15 ? P_("M" + f(x - 11) + " -326 q11 7 22 0", INK, 3.5) : '<g>' + E(x, -326, 11.5, 9 * op_, "#fff", 2.6) + circle(x + lx * 5, -326 + ly * 4 * op_, 4.6 * Math.max(0.6, op_), INK, false, 0.5) + (sl ? P_("M" + f(x - 12) + " " + f(-326 - 9 * op_) + " h24", INK, 4) : "") + '</g>';
    s += P_("M" + f(x - 13) + " " + f(-343 - (o.raise || 0) * 9 + (o.sad ? d * -d * 0 + 3 : 0)) + " q" + f(13 - d * 3) + " " + f(-7 - (o.raise || 0) * 3) + " 26 " + f(d * 2), hr, 5.5);
  });
  s += P_("M" + f(sh - 2) + " -318 q-9 16 2 19 q7 1 9 -3", SKD, 3.6);
  var m = o.mouth || "flat", y = -284;
  s += m === "o" ? E(sh, y, 7, 9, "#6d2f28", 3) : m === "smile" ? P_("M" + f(sh - 15) + " " + (y - 3) + " q15 12 30 0", INK, 4) : m === "sad" ? P_("M" + f(sh - 13) + " " + (y + 4) + " q13 -10 26 0", INK, 4) : P_("M" + f(sh - 12) + " " + y + " h24", INK, 4);
  return s;
}
function brainF(t, k) {   // مخ من قدام جوه الراس
  var g = 0.5 + 0.5 * Math.sin((t || 0) * 7);
  return op(0.3 + 0.5 * g * k, circle(0, -372, 86, "url(#glowO)", false, 0.01)) + shape("M0 -346 C-14 -338 -48 -342 -50 -362 C-56 -384 -38 -404 -20 -402 C-12 -408 -4 -406 0 -400 C4 -406 12 -408 20 -402 C38 -404 56 -384 50 -362 C48 -342 14 -338 0 -346 Z", "#e59a94", false, 4) + P_("M0 -400 V-346 M-12 -396 q-12 10 0 18 q10 10 -4 18 M-28 -396 q-12 12 0 18 q8 8 -6 16 M-42 -374 q8 2 8 10 M12 -396 q12 10 0 18 q-10 10 4 18 M28 -396 q12 12 0 18 q-8 8 6 16 M42 -374 q-8 2 -8 10", "#9c4f4c", 2.6);
}
function shin(d, k, o) {   // ساق من قدام. d = -1 شمال الشاشة، 1 يمين
  var x = d * 88, up = -34 * k, sk = o.skin || SK, y0 = 92 + up, ya = 322 + up, s = "", c = o.calf == null ? 0 : o.calf * (o.kc == null ? 1 : o.kc);
  // الجزمة: المشط على الأرض والكعب بيترفع
  s += k > 0.05 ? shape("M" + f(x - 27) + " " + f(ya + 20) + " L" + f(x - 30) + " 366 L" + f(x + 30) + " 366 L" + f(x + 27) + " " + f(ya + 20) + " Z", "#cfd3d6", false, 4) : "";
  var B = 40 + 5 * c;
  s += shape(closed([[x - 38, y0], [x - B, y0 + 70], [x - 34, y0 + 130], [x - 22, y0 + 190], [x - 22, ya + 14], [x + 22, ya + 14], [x + 22, y0 + 190], [x + 34, y0 + 130], [x + B, y0 + 70], [x + 38, y0]]), o.xr ? mix(sk, "#f7e8da", o.xr) : sk, false, 4.5);
  if (o.xr) s += op(o.xr, xshin(x, y0, ya, c, o, d));
  else s += P_("M" + f(x - d * 6) + " " + f(y0 + 40) + " q" + f(d * 8) + " 50 " + f(d * 2) + " 110", SKD, 3.4);
  s += shape("M" + f(x - 25) + " " + f(ya - 16) + " h50 v34 h-50 Z", o.sock || "#f4efe0", false, 4) + P_("M" + f(x - 23) + " " + f(ya - 5) + " h46", ORANGE, 4);
  s += shape("M" + f(x - 30) + " " + f(lerp(346, 352, k) + up * 0.55) + " C" + f(x - 26) + " " + f(330 + up * 0.8) + " " + f(x + 26) + " " + f(330 + up * 0.8) + " " + f(x + 30) + " " + f(lerp(346, 352, k) + up * 0.55) + " C" + f(x + 46) + " 366 " + f(x + 48) + " 388 " + f(x + 40) + " 394 L" + f(x - 40) + " 394 C" + f(x - 48) + " 388 " + f(x - 46) + " 366 " + f(x - 30) + " " + f(lerp(346, 352, k) + up * 0.55) + " Z", o.shoe || "#e9ecee", false, 4.5);
  s += P_("M" + f(x - 42) + " 383 h84", INK, 3) + P_("M" + f(x - 14) + " " + f(352 + up * 0.4) + " l28 7 M" + f(x + 14) + " " + f(352 + up * 0.4) + " l-28 7", ORANGE, 4);
  return s;
}
function xshin(x, y0, ya, c, o, d) {
  var g = o.grey || 0, m = mix(mix(MUS, "#e0432e", c), "#b7a9a0", g), P1 = [[x - 9, y0 + 14], [x - 10, y0 + 90], [x - 8, ya + 8]], P2 = [[x + 11, ya + 8], [x + 12, y0 + 90], [x + 9, y0 + 14]], s = "";
  if (c > 0.1) s += circle(x, y0 + 78, 84, "url(#glowO)", false, 0.01);
  s += [-1, 1].map(function (e) { return shape("M" + f(x + e * 22) + " " + f(y0 + 22) + " C" + f(x + e * (40 + 4 * c)) + " " + f(y0 + 40) + " " + f(x + e * (40 + 4 * c)) + " " + f(y0 + 105) + " " + f(x + e * 17) + " " + f(y0 + 150) + " C" + f(x + e * (14 - 4 * c)) + " " + f(y0 + 100) + " " + f(x + e * (15 - 5 * c)) + " " + f(y0 + 60) + " " + f(x + e * 22) + " " + f(y0 + 22) + " Z", m, false, 3); }).join("");
  s += tube(P1, 9, ART) + tube(P2, 11, VEIN);
  if (o.pool) s += op(o.pool, P_("M" + f(x + 11) + " " + f(ya + 8) + " V" + f(ya - 95 * o.pool), "#2f4d74", 13));
  return s + flow(P1, o.t || 0, 4, "#f0b0a4", 0.25 * (o.sp == null ? 1 : o.sp), 3.2) + flow(P2, o.t || 0, 4, "#dbe6f1", 0.25 * (o.sp == null ? 1 : o.sp), 3.2);
}
function thigh(d, k, o) { var x = d * 88, up = -34 * k, y = 100 + up, c = o.short || SHORT; return shape("M" + f(d * 2) + " -34 C" + f(d * 60) + " -52 " + f(d * 112) + " -44 " + f(d * 118) + " -6 C" + f(x + d * 52) + " 40 " + f(x + d * 52) + " " + f(y - 20) + " " + f(x + d * 50) + " " + f(y) + " C" + f(x + d * 40) + " " + f(y + 24) + " " + f(x - d * 40) + " " + f(y + 24) + " " + f(x - d * 50) + " " + f(y) + " C" + f(x - d * 52) + " " + f(y - 40) + " " + f(d * 20) + " 20 " + f(d * 2) + " -34 Z", c, false, 4.5) + P_("M" + f(x - 44) + " " + f(y - 6) + " q44 26 88 0", "#2f3340", 3) + E(x, y + 9, 33, 15, o.skin || SK, 3.6) + P_("M" + f(x - 14) + " " + f(y + 12) + " q14 8 28 0", SKD, 3); }
function man(o) {
  var c = o.shirt || HOOD, cd = o.shirtD || HOODD, kr = o.k || 0, kl = o.kl || 0, br = Math.sin((o.t || 0) * 1.6) * 2, s = "";
  s += shin(-1, kl, Object.assign({}, o, { kc: o.both ? 1 : 0 })) + shin(1, kr, o);
  s += G(0, br, 1, shape("M-24 -276 L-26 -236 L26 -236 L24 -276 Z", SKD, false, 4) +
    shape("M-30 -244 C-70 -236 -104 -226 -112 -196 C-116 -120 -98 -50 -96 16 L96 16 C98 -50 116 -120 112 -196 C104 -226 70 -236 30 -244 C18 -226 -18 -226 -30 -244 Z", c, false, 5) +
    (o.plain ? "" : shape("M-34 -246 C-54 -232 -40 -204 0 -196 C40 -204 54 -232 34 -246 C20 -224 -20 -224 -34 -246 Z", cd, false, 4) + P_("M-14 -198 v44 M14 -198 v40", "#f4efe0", 4)));
  if (o.nerve) s += nerveF(o);
  s += G(0, br * 1.3, 1, face(o), o.tilt || 0);
  s += thigh(-1, kl, o) + thigh(1, kr, o);
  if (o.nerve) s += nerveLeg(o, kr);
  var hy = o.lap ? -2 : 20 - 8 * 0;
  [-1, 1].forEach(function (d) {
    var kk = d > 0 ? kr : kl, hx = o.lap ? d * 92 : d * 84, h = o.lap ? hy : 44 - 26 * kk;
    if (o.arms === "chin" && d < 0) return;
    s += limb("M" + d * 100 + " " + f(-190 + br) + " Q" + d * 152 + " -100 " + d * 138 + " -58 Q" + d * 126 + " " + f(h - 34) + " " + f(hx + d * 12) + " " + f(h - 8), 40, c, 4.5) + E(hx, h, 21, 17, o.skin || SK, 4) + E(d * 90, -178 + br, 17, 27, c, 0.01, ' stroke-opacity="0"');
  });
  if (o.lap) s += shape("M-104 -112 Q-104 -120 -96 -120 H96 Q104 -120 104 -112 L98 8 H-98 Z", "#aab1b8", false, 5) + '<circle cx="0" cy="-56" r="13" fill="#e8ecef" opacity=".8"/>' + shape("M-116 8 H116 L108 24 H-108 Z", "#8b939b", false, 4.5);
  return s;
}
// العصب: من المخ على العمود الفقري لحد السمانة
function nervePts(k) { var up = -34 * k; return [[0, -262], [0, -250], [0, -120], [4, -30], [50, -8], [88, 60 + up], [90, 120 + up], [92, 190 + up]]; }
function nerveF(o) { var s = ""; for (var i = 0; i < 9; i++) s += R(-13, -240 + i * 24, 26, 16, BONEC, 2.6, 6); return op(0.95, s); }
function nerveLeg(o, k) { var P = nervePts(k), p = clamp(o.nerve), q = along(P, p), s = P_("M0 -262 L0 -120 L4 -30", "#e9c24d", 7) + P_(smooth(P.slice(3)), INK, 9) + P_(smooth(P.slice(3)), "#e9c24d", 6); for (var i = 0; i < 4; i++) { var z = along(P, wrap((o.t || 0) * 0.55 + i / 4, 0, 1) * p); s += circle(z[0], z[1], 7, "#ff8a3a", false, 2.4); } return s + circle(q[0], q[1], 26, "url(#glowO)", false, 0.01); }

// ── الأوضة ──
function room(t, o) {
  o = o || {}; var n = o.night || 0, wall = mix("#cbd6c3", "#4b5668", n), s = bg(wall);
  for (var i = -4; i < 14; i++) s += P_("M" + (i * 70) + " -900 V830", mix("#bccab3", "#434d5e", n), 3);
  s += '<rect x="-900" y="850" width="2440" height="1200" fill="' + mix("#b98a5e", "#5f4d42", n) + '"/>' + R(-900, 832, 2440, 20, mix("#f0e8d4", "#77808d", n), 4);
  s += E(320, 962, 330, 62, mix("#c4532c", "#74403a", n), 4) + E(320, 962, 284, 48, mix("#e9d9b8", "#8d8478", n), 3);
  // برواز وساعة
  s += R(40, 70, 130, 160, mix("#f8f2e4", "#8d95a3", n), 5, 4) + shape("M54 214 L54 170 Q86 120 112 160 Q136 130 156 176 L156 214 Z", mix("#6b9a7a", "#4a6a62", n), false, 3) + circle(130, 112, 13, mix("#e8b04a", "#d9dde2", n), false, 3);
  var h = o.clock == null ? 9 + t * 0.01 : o.clock; s += circle(548, 140, 58, "#f8f2e4", false, 5); for (i = 0; i < 12; i++) s += P_("M" + f(548 + Math.cos(i * 0.5236) * 46) + " " + f(140 + Math.sin(i * 0.5236) * 46) + " L" + f(548 + Math.cos(i * 0.5236) * 51) + " " + f(140 + Math.sin(i * 0.5236) * 51), INK, 3);
  var a = h / 12 * 6.283 - 1.5708, b = (h % 1) * 6.283 - 1.5708; s += P_("M548 140 L" + f(548 + Math.cos(a) * 27) + " " + f(140 + Math.sin(a) * 27), INK, 6) + P_("M548 140 L" + f(548 + Math.cos(b) * 42) + " " + f(140 + Math.sin(b) * 42), ORANGE, 4) + circle(548, 140, 5, INK, false, 1);
  // الكنبة
  var c = mix("#7d8fa6", "#4d5a70", n), cd = mix("#65778f", "#3f4a5e", n);
  s += R(60, 880, 26, 52, "#6b4a30", 4) + R(554, 880, 26, 52, "#6b4a30", 4) + shape("M40 700 V440 Q40 390 92 390 H548 Q600 390 600 440 V700 Z", c, false, 5) + P_("M320 396 V690", cd, 5) + R(60, 660, 520, 110, mix("#93a4b8", "#5a6880", n), 5, 24) + R(56, 762, 528, 122, cd, 5, 14) + shape("M8 884 V590 Q8 550 48 550 Q92 550 92 590 V884 Z", c, false, 5) + shape("M632 884 V590 Q632 550 592 550 Q548 550 548 590 V884 Z", c, false, 5);
  return s;
}
function sit(o) { return G(320, 660, 1.0, man(o)); }
function tea(x, y, t, k) {   // كوباية شاي بتترعش
  var j = k ? Math.sin(t * 34) * 3 * k : 0, s = R(x - 62, y + 48, 124, 14, "#9a6a3e", 4, 4) + R(x - 8, y + 62, 16, 190, "#7b5230", 4);
  return s + G(x + j, y, 1, blob("M-24 -26 L-18 44 H18 L24 -26 Z", "#a63f1e") + shape("M-27 -40 L-19 46 H19 L27 -40 Z", "#fff", false, 0.01).replace('fill="#fff"', 'fill="#fff" fill-opacity=".18"') + P_("M-27 -40 L-19 46 H19 L27 -40", INK, 4) + E(0, -27 + j * 0.6, 24, 5, "#c65a2e", 2.5) + P_("M-8 -52 q-8 -14 0 -26 q8 -12 0 -24 M10 -54 q-8 -14 0 -24", "#fff", 4, ' opacity=".7"'));
}
function arcs(x, y, k) { return op(1 - k * 0.6, P_("M" + (x + 60) + " " + (y - 40) + " q20 24 6 50 M" + (x + 80) + " " + (y - 56) + " q32 40 10 82 M" + (x - 60) + " " + (y - 40) + " q-20 24 -6 50", ORANGE, 7)); }

// ── الساق من ورا (من فوق الركبة للكعب)، المركز x=0، الركبة y=230، الأرض y=960 ──
// o: c انقباض، h الكعب مرفوع، t، ph حركة الدم، grey، pool، skinOnly
function bmus(e, c, g) { var ins = 30 - 13 * c, out = 100 + 9 * c; return shape("M" + e * 34 + " 250 C" + e * (out - 8) + " 280 " + e * out + " 380 " + e * (out - 12 - (e < 0 ? 0 : 6)) + " " + (e < 0 ? 470 : 450) + " C" + e * 62 + " " + (e < 0 ? 560 : 530) + " " + e * 36 + " 570 " + e * 14 + " 610 C" + e * (ins - 4) + " 520 " + e * (ins - 6) + " 330 " + e * 34 + " 250 Z", mix(mix(MUS, "#e2402b", c), "#b9aaa0", g || 0), false, 4.5) + [0.25, 0.5, 0.75].map(function (q) { return P_("M" + f(e * lerp(40, 46, q)) + " 285 C" + f(e * lerp(ins + 4, out - 14, q)) + " 370 " + f(e * lerp(ins + 2, out - 24, q)) + " 450 " + f(e * lerp(20, 40, q)) + " 545", "#fff", 3, ' opacity=".35"'); }).join(""); }
var VB = [[14, 905], [16, 760], [10, 640], [6, 520], [6, 380], [8, 250], [14, 120], [14, -60]], AB = [[-22, -60], [-20, 120], [-14, 240], [-14, 380], [-14, 520], [-16, 660], [-20, 780], [-24, 890]];
function legB(o) {
  var c = o.c || 0, h = o.h || 0, t = o.t || 0, g = o.grey || 0, s = "", w = 26 - 13 * c, i;
  // مشط الرجل على الأرض
  s += E(0, 948, 74, 20, "#00000022", 0.01) + shape("M-58 " + f(930 - h) + " C-74 940 -70 958 -50 960 H50 C70 958 74 940 58 " + f(930 - h) + " Z", mix(SK, "#a56b4c", 0.4), false, 4.5);
  var out = [[-118, -60], [-112, 60], [-86, 200], [-92, 260], [-118 - 7 * c, 380], [-108 - 4 * c, 480], [-74, 610], [-50, 740], [-44, 820], [-60, 880], [-58, 930], [-24, 950], [24, 950], [58, 930], [60, 880], [44, 820], [50, 740], [72, 600], [102 + 4 * c, 460], [114 + 7 * c, 370], [92, 260], [86, 200], [112, 60], [118, -60]];
  var b = shape(smooth(out), "#f6e3d2", false, 6);
  // عضم
  b += op(0.9, shape("M-34 -60 L-30 110 C-70 130 -72 200 -44 214 C-20 222 20 222 44 214 C72 200 70 130 30 110 L34 -60 Z", BONEC, false, 3) + shape("M-58 236 C-30 224 30 224 58 236 C56 268 26 290 22 340 L16 790 C30 820 26 838 0 838 C-26 838 -30 820 -18 790 L-24 340 C-28 290 -56 268 -58 236 Z", BONEC, false, 3) + shape("M56 270 C72 270 72 290 62 306 L44 800 L34 800 L46 306 C40 290 44 272 56 270 Z", BONEC, false, 3) + shape("M-36 850 C-40 830 40 830 36 850 C48 880 44 926 20 934 H-20 C-44 926 -48 880 -36 850 Z", BONEC, false, 3));
  if (c > 0.05) b += E(0, 420, 210, 250, "url(#glowO)", 0.01, ' opacity="' + f(c) + '"');
  // وتر أكيلس
  b += shape("M-16 590 C-10 680 -12 780 -26 868 H26 C12 780 10 680 16 590 Z", "#f3ecd9", false, 3.5);
  b += bmus(-1, c, g) + bmus(1, c, g);
  b += tube(AB, 17, ART) + tube(VB, 26, VEIN);
  if (c > 0) b += P_(smooth([[8, 330], [6, 380], [6, 460], [7, 540]]), "#8fabc9", 26 - 9 * c, "") + P_("M" + f(8 - w / 2) + " 330 V540 M" + f(8 + w / 2) + " 330 V540", INK, 3);
  if (o.pool) b += P_(smooth(VB.slice(0, 3)), "#2b4a73", 30 + 8 * o.pool, ' opacity="' + f(o.pool) + '"');
  for (i = 0; i < 16; i++) { var q = along(VB, wrap((o.ph || 0) + i / 16, 0, 1)); b += rbc(q[0] + (hash(i) - 0.5) * 8 * (1 - c * 0.8), q[1], 8, "#8b3a52", i * 40); }
  for (i = 0; i < 12; i++) { q = along(AB, wrap((o.pa || 0) + i / 12, 0, 1)); b += rbc(q[0], q[1], 5.5, "#f0a79b", i * 50); }
  if (o.pool) for (i = 0; i < 14; i++) b += op(o.pool, rbc(12 + (hash(i) - 0.5) * 22, 700 + hash(i + 9) * 190 + Math.sin(t * 2 + i) * 3, 8, "#6d3150", i * 60));
  return s + G(0, -h, 1, b);
}
function pump(t, hz) { var x = t * hz, n = Math.floor(x), q = x - n, c = q < 0.5 ? Math.sin(q * 6.283) : 0; return { c: c, ph: (n + ease(q * 2.2)) }; }
function secbg() { return paper(); }
function upArr(x, y, t, col, n) { var s = ""; for (var i = 0; i < (n || 3); i++) { var p = wrap(t * 0.8 + i / (n || 3), 0, 1); s += op(Math.sin(p * 3.14), P_("M" + (x - 24) + " " + f(y - p * 260 + 22) + " l24 -26 l24 26", col || BLUE, 11)); } return s; }

// ── الشريان من جوه (نفق) ──
// o: ph، n، r نص قطر، pale 0..1 جدار باهت، spark، no 0..1، fast
function tunnel(x, y, r, t, o) {
  o = o || {}; var s = "", i, pale = o.pale || 0, w = o.wall || 1, wob = 1 + 0.018 * Math.sin(t * 5);
  r *= wob;
  s += circle(0, 0, r + 92 * w, mix("#eeb7a2", "#d6c7ba", pale), false, 5) + circle(0, 0, r + 72 * w, mix(ART, "#b09a90", pale), false, 4);
  for (i = 0; i < 48; i++) { var a = i / 48 * 6.283; s += P_("M" + f(Math.cos(a) * (r + 62 * w)) + " " + f(Math.sin(a) * (r + 62 * w)) + " A" + f(r + 50 * w) + " " + f(r + 50 * w) + " 0 0 1 " + f(Math.cos(a + 0.1) * (r + 40 * w)) + " " + f(Math.sin(a + 0.1) * (r + 40 * w)), mix("#8f2b24", "#857168", pale), 2.6 * w); }
  s += circle(0, 0, r + 22 * w, mix("#f2cf87", "#ddd2bb", pale), false, 4);
  for (i = 0; i < 18; i++) { a = i / 18 * 6.283 + 0.1; s += P_("M" + f(Math.cos(a) * r) + " " + f(Math.sin(a) * r) + " L" + f(Math.cos(a) * (r + 22 * w)) + " " + f(Math.sin(a) * (r + 22 * w)), INK, 2.4) + E(Math.cos(a + 0.17) * (r + 11 * w), Math.sin(a + 0.17) * (r + 11 * w), 6 * w, 5 * w, mix("#b5702f", "#93866f", pale), 1.5); }
  var inr = circle(0, 0, r, "#7a1f22", false, 4); [0.82, 0.62, 0.44, 0.28, 0.15].forEach(function (q, j) { inr += '<circle r="' + f(r * q) + '" fill="' + ["#6a1a1e", "#58151a", "#471116", "#360c11", "#22070a"][j] + '" stroke="#8f2b2b" stroke-width="2.4"/>'; });
  if (o.fast) for (i = 0; i < 16; i++) { a = i * 0.3927 + 0.2; var p = wrap(t * 2.2 + hash(i), 0, 1); inr += P_("M" + f(Math.cos(a) * r * p) + " " + f(Math.sin(a) * r * p) + " L" + f(Math.cos(a) * r * (p + 0.2)) + " " + f(Math.sin(a) * r * (p + 0.2)), "#f3a79a", 4, ' opacity=".7"'); }
  var N = o.n || 13, C = []; for (i = 0; i < N; i++) C.push([wrap((o.ph || 0) + i / N, 0, 1), i]); C.sort(function (p, q) { return p[0] - q[0]; });
  C.forEach(function (q) { var z = q[0] * q[0], an = q[1] * 2.4, rr = z * r * 0.86; inr += op(clamp(q[0] * 5), rbc(Math.cos(an) * rr, Math.sin(an) * rr, (3 + z * 27) * r / 170, "#d8483c", an * 57)); });
  s += clipD("M" + f(-r) + " 0 A" + f(r) + " " + f(r) + " 0 1 1 " + f(r) + " 0 A" + f(r) + " " + f(r) + " 0 1 1 " + f(-r) + " 0 Z", inr) + '<circle r="' + f(r) + '" fill="none" stroke="' + INK + '" stroke-width="4"/>';
  if (o.spark) for (i = 0; i < 9; i++) { a = i / 9 * 6.283 + 0.35; p = wrap(t * 1.6 + hash(i * 3), 0, 1); s += op(o.spark * Math.sin(p * 3.14), G(Math.cos(a) * r, Math.sin(a) * r, 1, P_("M-20 -9 L-3 0 L-20 9 M-3 -20 V20", "#ffd23f", 6), a * 57.3)); }
  if (o.no) for (i = 0; i < 14; i++) { a = i / 14 * 6.283; p = wrap(t * 0.45 + hash(i * 5), 0, 1); rr = lerp(r + 10, r + 66, p); s += op(o.no * Math.min(1, Math.sin(p * 3.14) * 2), G(Math.cos(a) * rr, Math.sin(a) * rr, 1, circle(-9, 0, 12, "#46698a", false, 2.4) + circle(10, 0, 13, "#c4532c", false, 2.4) + T("N", -9, 5, 14, "#fff", 800) + T("O", 10, 5, 14, "#fff", 800))); }
  return G(x, y, 1, s);
}
function gauge(x, y, v, s, a, b) { var an = lerp(-2.7, -0.44, clamp(v)); return G(x, y, s, card(-120, -110, 240, 150) + P_("M-80 0 A80 80 0 0 1 -40 -69", "#5b7fa6", 18) + P_("M-34 -72 A80 80 0 0 1 34 -72", "#e3b13e", 18, ' stroke-linecap="butt"') + P_("M40 -69 A80 80 0 0 1 80 0", ORANGE, 18) + P_("M0 0 L" + f(Math.cos(an) * 62) + " " + f(Math.sin(an) * 62), INK, 8) + circle(0, 0, 11, INK, false, 1) + T(a || "بطيء", -84, 30, 21, INK, 800) + T(b || "سريع", 84, 30, 21, INK, 800)); }
function sw(x, y, k, t) { return G(x, y, 1, card(-104, -44, 208, 88) + R(12, -24, 78, 48, mix("#a59c90", OLIVE, k), 4, 24) + circle(lerp(36, 66, k), 0, 19, "#fff", false, 3.5) + T(k > 0.5 ? "شغالة" : "واقفة", -46, 10, 28, k > 0.5 ? OLIVE : ORANGE, 900)); }

// ── جسم واقف من قدام (طوله 950) ──
var BOD = [[0, 128], [24, 128], [52, 150], [104, 172], [126, 250], [134, 350], [146, 450], [150, 505], [146, 552], [126, 560], [118, 505], [112, 440], [102, 350], [88, 262], [80, 340], [72, 400], [90, 480], [94, 570], [70, 695], [74, 770], [42, 890], [60, 930], [36, 946], [14, 932], [16, 885], [14, 780], [18, 700], [10, 570], [0, 530]];
var AF = [[6, 262], [2, 360], [0, 470], [36, 560], [42, 700], [38, 790], [28, 905]], VF = [[40, 905], [52, 790], [54, 700], [48, 560], [14, 470], [14, 360], [16, 280]];
function fl(P) { return P.map(function (q) { return [-q[0], q[1]]; }); }
function hrt(x, y, s, t) { return G(x, y, s * (1 + 0.1 * Math.max(0, Math.sin(t * 7))), shape("M0 30 C-44 0 -38 -34 -14 -34 C-2 -34 2 -24 4 -18 C10 -34 40 -32 38 -4 C36 16 14 26 0 30 Z", ART, false, 4) + P_("M0 -30 q-2 -18 14 -20 M14 -28 q6 -16 20 -12", ART, 9)); }
function bodyX(t, o) {
  var s = shape(closed(mir(BOD)), "#f3dcc8", false, 5) + G(0, 398, 1, face({ t: t, mouth: "flat", look: [0, 0.2] }));
  s += op(0.75, shape("M-14 200 C-60 190 -74 250 -70 320 C-50 330 -26 318 -16 300 Z", "#e9b3aa", false, 3) + shape("M16 200 C60 190 74 250 70 320 C52 330 40 322 34 316 Z", "#e9b3aa", false, 3));
  s += tube(fl(VF), 9, VEIN) + tube(VF, 9, VEIN) + tube(fl(AF), 9, ART) + tube(AF, 9, ART) + hrt(8, 262, 0.95, t);
  s += flow(AF, t, 9, "#ffd9d0", 0.3, 4) + flow(fl(AF), t, 9, "#ffd9d0", 0.3, 4);
  return s + flow(VF, t, 5, "#dbe6f1", 0.12, 4, o.stuck ? 0.24 + 0.02 * Math.sin(t * 5) : 1) + flow(fl(VF), t, 5, "#dbe6f1", 0.12, 4, o.stuck ? 0.24 + 0.02 * Math.sin(t * 5) : 1);
}
// ── العمارة والماتور (تشبيه) ──
function bld(t, lv, on) {
  var s = "", i, H = 760, y0 = 900; s += R(40, 130, 230, 770, "#e2c7a0", 5);
  for (i = 0; i < 5; i++) { var y = 160 + i * 148; s += R(70, y, 92, 92, i === 0 ? "#ffe9ae" : "#a9c3cf", 4, 4) + P_("M116 " + y + " v92 M70 " + (y + 46) + " h92", INK, 3) + P_("M40 " + (y + 124) + " H270", INK, 3); }
  s += R(70, 60, 134, 70, "#dfe7ec", 4.5, 8) + T("آخر دور", 134, 104, 25, INK, 800);
  var top = lerp(900, 112, lv); s += P_("M222 900 V100 H200", INK, 30) + P_("M222 900 V100 H200", "#e9eef1", 23) + P_("M222 900 V" + f(top), "#4a8fc0", 23) + E(222, top, 11, 5 + Math.sin(t * 6), "#9fd0ee", 0.5);
  for (i = 0; i < 6; i++) { var p = wrap(t * 0.4 + i / 6, 0, 1), yy = 890 - p * (890 - top); if (yy > top + 10) s += circle(222 + Math.sin(i * 9) * 5, yy, 4, "#fff", false, 0.8); }
  if (lv > 0.96) for (i = 0; i < 3; i++) { p = wrap(t * 1.4 + i / 3, 0, 1); s += dropS(190, 84 + p * 34, 0.36, "#4a8fc0"); }
  var j = on ? Math.sin(t * 40) * 2 : 0; s += G(222 + j, 912, 1, R(-62, -34, 124, 62, on ? OLIVE : "#9a938a", 5, 10) + circle(-26, -3, 21, "#f4efe0", false, 4) + G(-26, -3, 1, P_("M0 -14 V14 M-14 0 H14", INK, 5), on ? t * 700 : 20) + T("ماتور", 28, 7, 22, "#fff", 800));
  return s;
}
