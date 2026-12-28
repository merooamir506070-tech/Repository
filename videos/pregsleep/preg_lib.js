// ══ رسومات فيديو نوم الحامل ══
// profP(): الست رقم ٢ حامل من الجنب (وشها يمين، الراس فوق). مرفوعة = نايمة على جنبها من فوق، ملفوفة -90 = على ضهرها من الجنب. مقلوبة على العرض = على بطنها
var DS = "#8a5136", BLD = "#5e2f34", BLC = "#cf8288", TRC = "#d3bd93", TRD_ = "#6b5836", SKC = "#f6cdb0", VEIN = "#5b84c4", VEIND = "#2f4a7c", VEINL = "#a9c6ee", AZY = "#6fa83c", AZYD = "#3d6420", SHT = "#eef0f6", PIL = "#f7f2e6";
var PDEFS = '<defs><radialGradient id="pHi"><stop offset="0" stop-color="#f3bcbf" stop-opacity=".6"/><stop offset=".45" stop-color="#efb0b4" stop-opacity=".45"/><stop offset="1" stop-color="#e49ba0" stop-opacity="0"/></radialGradient><radialGradient id="pGr"><stop offset="0" stop-color="#7fe04a" stop-opacity=".85"/><stop offset="1" stop-color="#7fe04a" stop-opacity="0"/></radialGradient><linearGradient id="pB" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9676f"/><stop offset=".55" stop-color="#d98b91"/><stop offset="1" stop-color="#c4747b"/></linearGradient><radialGradient id="pBel" cx=".55" cy=".42" r=".62"><stop offset="0" stop-color="#eba9ad"/><stop offset=".6" stop-color="#d98b91"/><stop offset="1" stop-color="#bb6a72"/></radialGradient><linearGradient id="pS" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eab896"/><stop offset=".5" stop-color="#f9d9c2"/><stop offset="1" stop-color="#f2c3a2"/></linearGradient><linearGradient id="pH" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1f1410"/><stop offset=".5" stop-color="#4a3022"/><stop offset="1" stop-color="#2b1d16"/></linearGradient><radialGradient id="pW" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#e6f4f8"/><stop offset="1" stop-color="#b5d9e6"/></radialGradient><radialGradient id="pML" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#7fb84a"/><stop offset="1" stop-color="#3c7a2c"/></radialGradient><linearGradient id="pNt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f2b52"/><stop offset="1" stop-color="#3b4b7d"/></linearGradient></defs>';
function bodyLn(P, w, c, x) { return '<path d="' + P + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (x || "") + '/>'; }
function dg(a) { return a / 57.2958; }
function legP(a, c, k) {   // رجل: a زاوية الفخد لقدام من تحت، c زاوية الساق
  var h = [-12, 578], n = [h[0] + 214 * Math.sin(dg(a)), h[1] + 214 * Math.cos(dg(a))], e = [n[0] + 196 * Math.sin(dg(c)), n[1] + 196 * Math.cos(dg(c))], hm = [lerp(n[0], e[0], 0.86), lerp(n[1], e[1], 0.86)];
  var T1 = "M" + f(h[0]) + " " + f(h[1]) + " L" + f(n[0]) + " " + f(n[1]), T2 = "M" + f(n[0]) + " " + f(n[1]) + " L" + f(hm[0]) + " " + f(hm[1]), s = "";
  s += '<g transform="translate(' + f(e[0]) + ' ' + f(e[1]) + ') rotate(' + f(-c + (k || 0)) + ')">' + fs("M-24 -46 L-26 6 C-34 26 -28 38 -10 38 L58 40 C84 40 88 22 68 14 C48 8 30 2 24 -10 L22 -46 Z", SKC, 3, DS) + P_("M56 30 l4 -8 M66 30 l3 -7", DS, 2) + '</g>';
  return { p: { h: h, n: n, e: e }, s: s + bodyLn(T1, 128, TRD_) + bodyLn(T2, 92, TRD_) + bodyLn(T1, 121, TRC) + bodyLn(T2, 85, TRC) + bodyLn(T1, 40, "#e3d2ae", ' opacity=".6"') + bodyLn(T2, 26, "#e3d2ae", ' opacity=".6"') };
}
function headP(t, o) {   // راس من الجنب، المركز (4, 90)
  var s = '<g transform="translate(4 92) scale(.39)">';
  s += fs("M-40 330 L-36 205 C-150 190 -228 110 -230 -10 C-232 -150 -128 -238 6 -238 C132 -238 216 -164 222 -60 C224 -36 222 -22 226 -6 C234 14 244 34 258 58 C250 68 240 70 232 72 C236 86 234 100 228 108 C232 124 226 140 214 150 C210 174 194 196 164 202 C134 206 110 204 92 200 L104 330 Z", "url(#pS)", 7, DS);
  s += '<ellipse cx="150" cy="92" rx="46" ry="32" fill="#ee7f6c" opacity=".32"/><path d="M92 200 C60 196 20 180 -6 150 L-36 205 L-38 290 C10 250 60 220 92 200 Z" fill="#b86f50" opacity=".3"/>';
  s += fs("M206 84 C220 78 232 80 234 90 C236 98 232 104 226 107 C234 114 232 128 222 130 C208 130 200 118 194 " + (o.smile ? 98 : 108) + " Z", "#c9606a", 3, "#7d2f38") + P_(o.smile ? "M228 107 C212 112 198 108 184 92" : o.worry ? "M228 107 C212 106 198 110 188 120" : "M228 107 C212 109 200 109 192 107", "#6b242d", 5);
  var bl = o.shut || Math.sin(t * 1.3) > 0.99;
  s += bl ? P_("M146 6 C164 22 188 20 204 2 M154 14 l-8 12 M172 19 l-2 14 M190 14 l6 13", "#1c1210", 7) : fs("M144 8 C160 -24 192 -24 206 -8 C206 12 176 24 144 8 Z", "#fffaf4", 3, "#1c1210") + circle(188, -3, 14, "#7a4a28", false, 2) + circle(190, -4, 6, "#120b08", false, 0) + P_("M142 8 C160 -26 192 -26 210 -10 l8 -8", "#1c1210", 8);
  s += P_(o.worry ? "M142 -36 q34 -28 66 -34" : "M140 -44 q34 -26 70 -6", "#3b261b", 11);
  s += fs("M-206 170 C-262 60 -250 -120 -176 -200 C-110 -268 60 -276 150 -220 C196 -190 224 -140 226 -92 C190 -130 150 -150 110 -156 C116 -96 96 -40 64 0 C70 60 60 130 24 178 C10 260 0 330 " + (-10 + 6 * Math.sin(t * 1.3)) + " 470 C-60 560 -170 580 -236 540 C-250 400 -230 270 -206 170 Z", "url(#pH)", 7, "#140d0a");
  s += op(0.55, P_("M-160 -170 C-230 -40 -190 140 -200 500 M-60 -230 C-150 -120 -130 120 -130 540 M60 -240 C0 -160 -40 40 -60 520 M100 -160 C70 -80 40 40 0 180", "#8a5f42", 5));
  return s + circle(52, 62, 11, "#fdf8ee", false, 3) + '</g>';
}
function armP(P, k) {   // دراع: كتف، كوع، إيد
  var d = "M" + f(P[0][0]) + " " + f(P[0][1]) + " Q" + f(P[1][0]) + " " + f(P[1][1]) + " " + f(P[2][0]) + " " + f(P[2][1]), a = Math.atan2(P[2][1] - P[1][1], P[2][0] - P[1][0]) * 57.3;
  return '<g transform="translate(' + f(P[2][0]) + ' ' + f(P[2][1]) + ') rotate(' + f(a) + ') scale(.42 ' + (0.42 * (k || 1)) + ')">' + fs("M-20 -27 C10 -34 40 -34 62 -36 C92 -38 118 -34 118 -24 C124 -22 126 -10 120 -6 C124 0 122 11 114 13 C116 22 108 30 96 29 C70 34 20 32 -20 27 Z", SKC, 6, DS) + fs("M8 -24 C22 -52 46 -66 60 -60 C68 -52 52 -40 44 -26 Z", SKC, 6, DS) + '</g>' + bodyLn(d, 50, BLD) + bodyLn(d, 44, "#c4747b") + bodyLn(d, 14, "#dc979c", ' opacity=".6"');
}
var ARMS = { head: [[-16, 252], [-120, 210], [-66, 96]], belly: [[-6, 262], [10, 430], [120, 420]], face: [[4, 262], [120, 330], [104, 190]], push: [[-6, 262], [-90, 400], [-96, 560]], down: [[-6, 262], [-20, 400], [6, 520]], fwd: [[-6, 262], [70, 390], [190, 330]] };
function UC(b, sq) { return [lerp(44, 97, b) - 20 * sq, lerp(556, 492, b), lerp(0.3, 1, b)]; }   // مركز الرحم ومقاسه
var VP_ = [[-6, 960], [-4, 780], [-8, 620], [-10, 560], [-11, 500], [-10, 430], [-4, 370], [10, 316]];
function veinD(sq, w) { var A = [], B = []; for (var i = 0; i <= 44; i++) { var p = along(VP_, i / 44), g = Math.exp(-Math.pow((p[1] - 505) / 62, 2)), ww = w * (1 - 0.8 * sq * g), x = p[0] - 9 * sq * g; A.push([x + ww / 2, p[1]]); B.unshift([x - ww / 2, p[1]]); } return poly(A.concat(B)) + " Z"; }
function insideP(t, o) {   // اللي جوه: عمود فقري، وريد، قلب، رحم، مشيمة، جنين
  var s = "", i, sq = o.sq || 0, b = o.b == null ? 1 : o.b, u = UC(b, sq), fl = o.flow == null ? 1 - 0.75 * sq : o.flow;
  var SP = [[-34, 205], [-50, 290], [-48, 380], [-36, 470], [-40, 540], [-52, 610]];
  s += shape("M8 262 C46 256 66 300 60 356 C40 372 4 368 -14 356 C-20 310 -14 270 8 262 Z", "#efb9ac", true, 2.2);
  for (i = 0; i < 15; i++) { var q = along(SP, i / 14.5); s += R(q[0] - 12, q[1] - 11, 24, 21, BONE, 2.2, 5) + R(q[0] - 24, q[1] - 5, 13, 9, BONE, 1.8, 3); }
  if (o.azy > 0) { var AP = [[-6, 640], [-24, 600], [-42, 560], [-42, 480], [-50, 400], [-46, 320], [-14, 296], [8, 306]]; s += op(o.azy, P_(smooth(AP), AZYD, 15) + P_(smooth(AP), "#a9d874", 10)); for (i = 0; i < 9; i++) { q = along(AP, wrap(t * 0.32 + i / 9, 0, 1)); s += op(o.azy, circle(q[0], q[1], 4.6, AZY, false, 1.4)); } }
  // الوريد
  if (o.gv) s += bodyLn(poly(VP_.slice(2)), 58, "#ffd84a", ' opacity="' + f(o.gv * (0.4 + 0.15 * Math.sin(t * 5))) + '"');
  var vd = veinD(sq, 27); s += '<path d="' + vd + '" fill="' + VEIN + '" stroke="' + VEIND + '" stroke-width="3" stroke-linejoin="round"/>';
  for (i = 0; i < 16; i++) { var p = i / 16 + t * 0.13, pp = wrap(p, 0, 1), z = along(VP_, pp), up = z[1] < 500; s += op(up ? 0.15 + 0.85 * fl : 1, circle(z[0] - 9 * sq * Math.exp(-Math.pow((z[1] - 505) / 62, 2)) + 4 * Math.sin(i * 2.4) * (1 - sq * 0.9 * Math.exp(-Math.pow((z[1] - 505) / 70, 2))), z[1], up ? 3 + 3.4 * fl : 6.4, VEINL, false, 1.3)); }
  if (sq > 0.3) for (i = 0; i < 9; i++) s += op((sq - 0.3) * 1.4, circle(-12 + 8 * Math.sin(i * 2.1 + t * 3), 574 + (i % 5) * 11 + 3 * Math.sin(t * 6 + i), 5.6, VEINL, false, 1.3));
  // شريان المشيمة والقلب
  if (o.art) { var AR_ = [[18, 318], [40, 366], [56, 392], [74, 402]]; s += P_(smooth(AR_), "#7a2a26", 15) + P_(smooth(AR_), "#cf4a40", 10); for (i = 0; i < 4; i++) { q = along(AR_, wrap(t * 0.4 + i / 4, 0, 1)); s += circle(q[0], q[1], 3.8, "#ffd0c4", false, 1); } }
  // الرحم
  s += '<g transform="translate(' + f(u[0]) + ' ' + f(u[1]) + ') scale(' + u[2].toFixed(3) + ')">';
  s += E(0, 0, 90 + 4 * sq, 108 - 3 * sq, WOMBW, 3.2 / u[2]) + E(0, 0, 80 + 4 * sq, 98 - 3 * sq, "url(#pW)", 2 / u[2]);
  s += shape("M-52 -72 C-34 -104 18 -112 46 -82 C40 -70 28 -74 14 -80 C-10 -86 -34 -74 -42 -58 C-50 -56 -56 -62 -52 -72 Z", PLACC, true, 2.4);
  if (b > 0.25) s += tube([[-6, -82], [30, -58], [52, -20], [40, 12]], 7, "#c9a7c4") + G(8, 47, 1, '<g transform="scale(.47)">' + fetN(t, { arm: o.arm == null ? 0.2 : o.arm, mood: o.fmood, sp: o.fsp }) + '</g>', 194); else s += G(0, 20, 1, circle(6, -14, 22, FETS, false, 4) + shape("M-16 2 C-34 24 -20 56 8 50 C26 44 22 14 14 4 Z", FETS, false, 4));
  s += '</g>' + heart(18, 314, 0.95 * (1 + 0.13 * Math.pow(Math.abs(Math.sin(t * 2.8)), 4)), "#d8362e");
  return s;
}
function profP(t, o) {
  o = o || {}; var b = o.b == null ? 1 : o.b, see = o.see || 0, s = "", br = 2 * Math.sin(t * 1.6), a = o.a == null ? 2 : o.a, c = o.c == null ? -2 : o.c, a2 = o.a2 == null ? a - 14 : o.a2, c2 = o.c2 == null ? c - 10 : o.c2, arm = o.arm0 || ARMS[o.pose || "belly"];
  var bx = function (v) { return f(lerp(58, v, b) + br * b); };
  var TOR = "M-14 196 C-22 214 -58 222 -74 262 C-88 320 -68 390 -62 440 C-58 480 -84 520 -88 566 C-90 612 -70 640 -30 640 L46 632 C" + f(lerp(56, 96, b)) + " 622 " + bx(158) + " 606 " + bx(186) + " 556 C" + bx(214) + " 500 " + bx(196) + " 434 " + bx(150) + " 404 C" + f(lerp(56, 118, b)) + " 384 " + f(lerp(58, 92, b)) + " 372 78 362 C100 344 98 304 74 280 C58 262 52 240 46 196 Z";
  var L2 = legP(a2, c2, o.ft), L1 = legP(a, c, o.ft);
  if (o.pose === "head") s += armP(ARMS.head);
  if (o.pose === "face" || o.pose === "under") s += armP([[10, 262], [130, 290], [120, 176]]);
  if (!o.nolow) s += L2.s;
  if (o.kp > 0) { var kx = lerp(L1.p.n[0] + 260, L1.p.n[0] - 6, ease(o.kp)), ky = L1.p.n[1] + 34; s += G(kx, ky, 1, pilw(0, 0, 300, 150, "#8fb7c9"), -32); }
  s += '<g>' + L1.s + '</g>' + PDEFS;
  s += fs(TOR, "url(#pB)", 3.4, BLD) + P_("M" + bx(150) + " 404 C" + f(lerp(40, 70, b)) + " 420 " + f(lerp(20, 40, b)) + " 470 40 540", "#a85c64", 2.4, ' opacity="' + f(b * 0.8) + '"') + '<ellipse cx="' + f(lerp(20, 118, b)) + '" cy="505" rx="' + f(lerp(10, 86, b)) + '" ry="' + f(lerp(20, 104, b)) + '" fill="url(#pHi)" opacity="' + f(b) + '"/>';
  if (see > 0) s += op(see, '<path d="' + TOR + '" fill="#f7d9c6" stroke="' + DS + '" stroke-width="3.4"/>' + bodyLn("M-6 620 L-4 960", 60, "#f0ddb9", ' opacity=".0"') + insideP(t, o));
  s += headP(t, o);
  if (o.pose !== "head" && o.pose !== "none") s += op(o.armo == null ? 1 : o.armo, armP(arm, o.pose === "belly" ? 1 : -1));
  return s;
}
function pilw(x, y, w, h, col) { var a = w / 2, b = h / 2; return G(x, y, 1, shape("M" + f(-a) + " " + f(-b * 0.8) + " C" + f(-a * 0.5) + " " + f(-b * 1.12) + " " + f(a * 0.5) + " " + f(-b * 1.12) + " " + f(a) + " " + f(-b * 0.8) + " C" + f(a * 0.9) + " " + f(-b * 0.2) + " " + f(a * 0.9) + " " + f(b * 0.2) + " " + f(a) + " " + f(b * 0.8) + " C" + f(a * 0.5) + " " + f(b * 1.12) + " " + f(-a * 0.5) + " " + f(b * 1.12) + " " + f(-a) + " " + f(b * 0.8) + " C" + f(-a * 0.9) + " " + f(b * 0.2) + " " + f(-a * 0.9) + " " + f(-b * 0.2) + " " + f(-a) + " " + f(-b * 0.8) + " Z", col || PIL, true, 3.2) + P_("M" + f(-a * 0.82) + " " + f(-b * 0.6) + " q" + f(a * 0.16) + " " + f(b * 0.3) + " " + f(a * 0.1) + " " + f(b * 0.7) + " M" + f(a * 0.82) + " " + f(b * 0.6) + " q" + f(-a * 0.16) + " " + f(-b * 0.3) + " " + f(-a * 0.1) + " " + f(-b * 0.7), "#00000040", 3)); }
function GR(x, y, rot, sx, sy, inner) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot) + ') scale(' + sx.toFixed(4) + ' ' + sy.toFixed(4) + ') translate(0 -520)">' + inner + '</g>'; }
// نقطة من جسمها لما تكون نايمة على ضهرها (نفس تحويل layP)
function LW(x0, Y, s, p) { var y0 = Y - 80 * s; return [x0 + (p[1] - 520) * s, y0 - p[0] * s]; }
// نايمة على السرير من الجنب. roll 1 = على ضهرها، -1 = على بطنها
function layP(t, x0, Y, s, roll, o) {
  o = o || {}; var k = Math.abs(roll) < 0.12 ? 0.12 * (roll < 0 ? -1 : 1) : roll, off = k > 0 ? 80 * k : lerp(80, 204 * (o.b == null ? 1 : o.b) + 66 * (1 - (o.b == null ? 1 : o.b)), -k), kk = k > 0 ? k : k;
  return '<g transform="translate(' + f(x0) + ' ' + f(Y - off * s) + ') rotate(' + f(-90 + (o.tilt || 0)) + ') scale(' + (s * kk).toFixed(4) + ' ' + s + ') translate(0 -520)">' + profP(t, o) + '</g>';
}
function wallR(col) { return bgC(col || "#d9cfe2"); }
function winN(x, y, w, h, t, day) { var s = R(x - 12, y - 12, w + 24, h + 24, "#a8704a", 3.4, 6) + PDEFS, i, d = "M" + x + " " + y + " H" + (x + w) + " V" + (y + h) + " H" + x + " Z"; var g = day ? '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#bfe3f2"/>' + sunS(x + w * 0.68, y + h * 0.36, 28, t) : '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="url(#pNt)"/>'; if (!day) { for (i = 0; i < 9; i++) g += op(0.4 + 0.6 * Math.abs(Math.sin(t * 1.5 + i * 2)), dotC(x + hash(i) * w, y + hash(i + 9) * h, 2.6, "#fff8d8")); g += moon(x + w * 0.68, y + h * 0.36, 26); } return s + clipD(d, g) + P_("M" + (x + w / 2) + " " + y + " V" + (y + h) + " M" + x + " " + (y + h / 2) + " H" + (x + w), "#a8704a", 8) + P_(d, INK, 2.6) + R(x - 26, y + h + 10, w + 52, 16, "#a8704a", 3, 4); }
// أوضة وسرير من الجنب. Y سطح المرتبة
function bedS(t, Y, o) {
  o = o || {}; var s = wallR(o.wall) + R(-600, Y + 210, 1840, 1200, "#c9a27a", 0) + '<rect x="-600" y="' + (Y + 210) + '" width="1840" height="1200" fill="url(#hatch)" opacity=".35"/>' + line(-600, Y + 210, 1240, Y + 210, INK, 3);
  s += E(330, Y + 300, 320, 46, "#8fb0b5", 3) + E(330, Y + 300, 280, 34, "none", 2.4).replace("/>", ' stroke-dasharray="10 9"/>');
  if (!o.nowin) s += winN(380, 200, 180, 190, t, o.day);
  s += o.mid || "";
  s += R(-46, Y - 130, 40, 390, "#8c5c3c", 3.4, 8) + R(-10, Y + 70, 670, 90, "#a8704a", 3.4, 6) + '<rect x="-10" y="' + (Y + 70) + '" width="670" height="90" fill="url(#hatch)" opacity=".5"/>' + R(10, Y + 160, 30, 80, "#8c5c3c", 3, 3) + R(600, Y + 160, 30, 80, "#8c5c3c", 3, 3);
  s += R(-10, Y - 2, 670, 82, SHT, 3.4, 18) + P_("M20 " + (Y + 44) + " q160 14 300 0 t300 2", "#c3c9da", 3);
  return s + (o.pil === 0 ? "" : pilw(70, Y - 14, 190, 62, PIL));
}
// السرير من فوق: ملاية ومخدة
function bedU(t, o) {
  o = o || {}; var s = bgC(o.bg || "#b98f6c") + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatch)" opacity=".4"/>', x = o.x == null ? 30 : o.x, w = o.w || 580;
  s += R(x - 10, 128, w + 20, 40, "#8c5c3c", 3.4, 8) + R(x, 156, w, 1100, o.sheet || "#cfd8ea", 3.6, 26) + P_("M" + (x + 60) + " 720 q50 60 20 180 M" + (x + w - 60) + " 620 q-50 80 -10 190 M" + (x + w * 0.45) + " 940 q50 20 90 -10", "#a9b5cf", 5);
  return s + (o.nop ? "" : pilw(x + w / 2 + (o.px || 0), 268, Math.min(400, w - 50), 170, PIL));
}
// على جنبها من فوق. dir 1 = على الشمال (وشها يمين الشاشة)، -1 = على اليمين
function sideU(t, x, y, s, dir, o) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + (s * dir).toFixed(4) + ' ' + s + ') translate(0 -520)">' + profP(t, Object.assign({ a: 52, c: -38, a2: 34, c2: -52, pose: "belly", shut: 1, smile: 1, ft: 24 }, o)) + '</g>'; }
// الست حامل من الأمام كاملة (نفس bodyF ببطن). o: l/r كوع وإيد، front الإيدين قدام البطن، k شد البطن
function pregF(t, o) {
  o = o || {}; var s = "", b = 5 * Math.sin(t * 1.6), L = o.l || [[-330, 690], [-90, 900 + b]], Rr = o.r || [[330, 640], [110, 690 + b]], bk = o.b == null ? 1 : o.b;
  s += shoeF(-1, 0) + shoeF(1, 0) + fs("M-226 860 C-256 1040 -262 1240 -250 1420 L-226 2570 H-26 L-8 1300 H8 L26 2570 H226 L250 1420 C262 1240 256 1040 226 860 Z", "url(#bTr)", 2.4, "#6b5836") + P_("M0 1080 V1290 M-140 1300 L-128 2540 M140 1300 L128 2540", "#a18a60", 2.2);
  var h = bustB(t, o); if (o.worry) h = h.replace(/<path d="M-38 -45 /g, '<path transform="rotate(' + f(15 * o.worry) + ' 10 -46)" d="M-38 -45 ');
  var bel = PDEFS + '<g transform="translate(0 812) scale(' + bk + ')">' + fs("M-238 -20 C-250 -190 -120 -262 0 -262 C120 -262 250 -190 238 -20 C234 130 130 236 0 236 C-130 236 -234 130 -238 -20 Z", "url(#pBel)", 2.4, BLD) + P_("M-6 34 q6 10 12 0", "#8a444c", 3) + P_("M-150 176 C-60 230 60 230 150 176", "#a85c64", 2.4) + '</g>';
  var aL = armF(-1, L[0], L[1]), aR = armF(1, Rr[0], Rr[1]);
  return s + (o.backL ? aL : "") + (o.backR ? aR : "") + h + bel + (o.over || "") + (o.backL ? "" : aL) + (o.backR ? "" : aR);
}
function PF(x, y, s, t, o, k) { return GB(x, y, s, lwk(pregF(t, o), k || 2)); }
// وش زعلان/متفاجئ جوه السرير
function scaleW(x, y, s, t, kg) {   // ميزان: الكفة عند y
  var a = lerp(-120, 0, clamp(kg / 5)) - 0; var g = shape("M-150 0 H150 L128 34 H-128 Z", "#c9d3d8", true, 3.6) + R(-16, 34, 32, 40, STEEL, 3) + shape("M-130 74 H130 C150 74 160 90 160 110 L176 330 H-176 L-160 110 C-160 90 -150 74 -130 74 Z", "#d14d4a", true, 3.8) + circle(0, 206, 102, "#fbf7ec", false, 4), i;
  for (i = 0; i <= 10; i++) { var q = (-120 + i * 24) / 57.3; g += line(Math.sin(q) * 92, 206 - Math.cos(q) * 92, Math.sin(q) * (i % 2 ? 82 : 74), 206 - Math.cos(q) * (i % 2 ? 82 : 74), INK, i % 2 ? 2 : 4); }
  a = lerp(-120, 0, kg / 5); g += T("٠", -52, 250, 26, INK, 800) + T("٥", 0, 154, 30, HOTM, 900) + T("١٠", 50, 250, 26, INK, 800) + '<g transform="translate(0 206) rotate(' + f(a) + ')">' + shape("M-7 14 L0 -78 L7 14 Z", HOTM, false, 2.4) + '</g>' + circle(0, 206, 11, INK, false, 0);
  return G(x, y, s, g);
}
function wombI(x, y, s, t, o) { return G(x, y, 1, '<g transform="scale(' + s + ')">' + PDEFS + E(0, 0, 90, 108, WOMBW, 3) + E(0, 0, 80, 98, "url(#pW)", 2.2) + shape("M-52 -72 C-34 -104 18 -112 46 -82 C40 -70 28 -74 14 -80 C-10 -86 -34 -74 -42 -58 C-50 -56 -56 -62 -52 -72 Z", PLACC, true, 2.4) + tube([[-6, -82], [30, -58], [52, -20], [40, 12]], 7, "#c9a7c4") + G(8, 47, 1, '<g transform="scale(.47)">' + fetN(t, o || {}) + '</g>', 194) + '</g>'); }
function melon(x, y, s, t) { var g = "", i; for (i = -3; i <= 3; i++) g += P_("M" + i * 62 + " " + f(-Math.sqrt(1 - Math.pow(i * 62 / 250, 2)) * 196) + " q" + (i * 26 + 14) + " 60 " + i * 14 + " 120 t" + (i * 4) + " " + f(Math.sqrt(1 - Math.pow(i * 62 / 250, 2)) * 392 - 122), "#23551d", 17); return G(x, y, 1, '<g transform="scale(' + s + ')">' + PDEFS + E(0, 0, 250, 200, "url(#pML)", 7) + clipD("M-247 0 A247 197 0 1 0 247 0 A247 197 0 1 0 -247 0 Z", g) + P_("M0 -198 q-10 -44 30 -58", "#6b5a2c", 14) + '<ellipse cx="-90" cy="-90" rx="70" ry="34" fill="#fff" opacity=".22" transform="rotate(-30 -90 -90)"/></g>'); }
function pelvF(x, y, s, t, k) {   // حوض من قدام وجواه الرحم الصغير
  var g = "", H = "M-20 40 C-40 22 -70 20 -92 -6 C-120 -40 -190 -70 -204 -130 C-190 -176 -120 -170 -70 -126 C-50 -106 -30 -96 -26 -80 C-60 -70 -78 -30 -60 6 C-50 24 -30 30 -10 60 C-6 92 -40 120 -70 104 C-96 90 -104 50 -96 20";
  g += shape("M-34 -110 H34 L24 -40 L10 0 H-10 L-24 -40 Z", BONE, true, 3.4) + [-90, -66, -42].map(function (q) { return line(-20, q, 20, q, "#a59c84", 3); }).join("") + R(-26, -156, 52, 38, BONE, 3.4, 6) + R(-26, -200, 52, 38, BONE, 3.4, 6);
  [1, -1].forEach(function (d) { g += '<g transform="scale(' + d + ' 1)">' + shape("M-28 -104 C-70 -150 -130 -186 -190 -164 C-226 -140 -204 -80 -160 -46 C-130 -22 -126 0 -124 22 C-126 70 -110 116 -74 122 C-44 122 -18 96 -6 66 L-6 40 C-30 34 -60 24 -72 -6 C-80 -36 -60 -70 -28 -104 Z", BONE, true, 3.6) + shape("M-92 52 C-100 76 -84 98 -66 92 C-48 84 -36 66 -46 54 C-60 44 -84 40 -92 52 Z", "#f2c9ae", false, 3) + '</g>'; });
  var p = 1 + 0.04 * Math.sin(t * 4); g += '<circle cx="0" cy="-14" r="' + f(92 * k) + '" fill="url(#glowO)" opacity=".5"/>' + '<g transform="translate(0 -16) scale(' + f(p * k * 10) / 10 + ')">' + shape("M-13 62 C-14 40 -52 10 -50 -22 C-48 -56 -22 -62 0 -62 C22 -62 48 -56 50 -22 C52 10 14 40 13 62 Z", WOMBW, true, 3.4) + shape("M-30 -20 C-30 -44 30 -44 30 -20 C28 4 8 20 0 24 C-8 20 -28 4 -30 -20 Z", "#cfe6ee", false, 2.4) + circle(4, -22, 10, FETS, false, 2) + shape("M-4 -14 C-16 -6 -8 10 4 6 C12 2 10 -10 8 -14 Z", FETS, false, 2) + '</g>';
  return G(x, y, 1, '<g transform="scale(' + s + ')">' + g + '</g>');
}
function meterH(x, y, w, k, title, col) { return card(x - w / 2, y, w, 112) + T(title, x, y + 40, 32, INK, 900) + R(x - w / 2 + 22, y + 58, w - 44, 34, "#e8dfc9", 3, 17) + '<rect x="' + f(x + w / 2 - 26 - (w - 52) * clamp(k)) + '" y="' + (y + 62) + '" width="' + f((w - 52) * clamp(k)) + '" height="26" rx="13" fill="' + col + '"/>'; }
function wombV(t, o) {   // لقطة كبيرة جوه الرحم: مشيمة فوق وحبل سري وجنين. o2 كمية الأكسجين
  o = o || {}; var s = R(-600, -600, 1840, 2300, "#e9a9a0", 0) + '<rect x="-600" y="-600" width="1840" height="2300" fill="url(#hatch)" opacity=".5"/>' + PDEFS, w = Math.sin(t * 1.2) * 6, i, k = o.o2 == null ? 1 : o.o2, X = o.X || 290, Y = (o.Y || 520) + Math.sin(t * 1.1) * 8, S = o.S || 1.18;
  s += E(320, 610, 312 + w, 400 - w, WOMBW, 4) + E(320, 610, 280 + w, 366 - w, "url(#pW)", 3);
  for (i = 0; i < 12; i++) { var p = wrap(t * 0.08 + hash(i), 0, 1); s += op(Math.sin(p * Math.PI) * 0.7, circle(110 + hash(i + 9) * 420, 900 - p * 560, 5 + 7 * hash(i + 4), "#f2fafc", false, 1.6)); }
  s += shape("M120 330 C160 236 480 236 520 330 C500 372 420 340 320 338 C220 340 140 372 120 330 Z", PLACC, true, 4) + P_("M200 312 q30 -30 60 -4 M300 300 q30 -26 60 0 M400 314 q26 -24 50 2", "#7a2a34", 5);
  var C = [[330, 334], [430, 400], [500, 520], [480, 660], [430, 740], [X + NAVEL[0] * S, Y + NAVEL[1] * S]]; s += tube(C, 24, "#c9a7c4") + P_(smooth(C), "#a8434f", 5, ' stroke-dasharray="16 14" stroke-dashoffset="' + f(-t * 70 * k) + '"');
  [200, 320, 440].forEach(function (x, j) { s += P_("M" + x + " -100 V280", "#7a2a26", 34) + P_("M" + x + " -100 V280", "#cf4a40", 26); });
  var n = Math.round(4 + 14 * k); for (i = 0; i < n; i++) { p = wrap(t * 0.3 * (0.5 + 0.5 * k) + i / n, 0, 1); var q = i % 3; s += O2(200 + q * 120, 20 + p * 290, 13); }
  for (i = 0; i < Math.round(2 + 5 * k); i++) { q = along(C, wrap(t * 0.2 * (0.4 + 0.6 * k) + i / Math.round(2 + 5 * k), 0, 1)); s += O2(q[0], q[1], 12); }
  return s + G(X, Y, 1, '<g transform="scale(' + S + ')">' + fetN(t, o) + '</g>', 3 * Math.sin(t * 0.9));
}
function O2(x, y, r) { return circle(x, y, r, "#fff4d8", false, 2.2) + T("O₂", x, y + r * 0.42, r * 1.15, HOTM, 900); }
function stk(x, y, k, t) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 5; i++) { var a = t * 2.4 + i * 1.257; s += op(clamp(k), star(x + Math.cos(a) * 150, y + Math.sin(a) * 40, 17, i % 2 ? "#ffd84a" : "#f0a04b", t * 90 + i * 30)); } return s; }
function docB(x, y, s, t, o) { return fig(x, y, s, "D", t, o || {}); }

// قلبة من فوق: k 0 = على ضهرها، 1 = على جنبها
function rollU(t, x, y, s, dir, k, oF, oS) { k = clamp(k); if (k < 0.5) return '<g transform="translate(' + f(x) + ' 0) scale(' + Math.max(0.3, 1 - 1.4 * k).toFixed(3) + ' 1)">' + PF(0, y - s * 416, s * 0.4, t, oF || {}) + '</g>'; var q = Math.max(0.3, 1.4 * k - 0.4); return '<g transform="translate(' + f(x - 30 * dir) + ' 0) scale(' + q.toFixed(3) + ' 1)">' + sideU(t, 0, y, s, dir, oS) + '</g>'; }
function gr(x, y, a, b, k) { return k <= 0 ? "" : '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + a + '" ry="' + b + '" fill="url(#pGr)" opacity="' + f(clamp(k)) + '"/>'; }
function ok(x, y, k, s) { return k <= 0 ? "" : G(x, y, s || 1, check(0, 0, k)); }
function no(x, y, k, s) { return crossMark(x, y, s || 2.2, k); }
function calW(x, y, s, top_, n, k) { k = pop(k); if (k <= 0) return ""; return G(x, y, 1, '<g transform="scale(' + (s * k).toFixed(3) + ')">' + R(-95, -90, 190, 200, INK, 0, 16) + R(-100, -98, 190, 200, "#f8f2e4", 3.4, 16) + R(-100, -98, 190, 62, ORANGE, 3.4, 14) + T(top_, -5, -54, 38, "#fff", 900) + T(n, -5, 72, 92, INK, 900) + [-82, 72].map(function (q) { return R(q - 5, -114, 11, 34, STEEL, 2.4, 5); }).join("") + '</g>'); }
// نايمة صح بالمخدات من فوق: kp بين الركب، bp تحت البطن، rp ورا الضهر
function sleepU(t, x, y, s, kp, bp, rp, o) {
  var g = ""; if (rp > 0) g += '<g transform="translate(' + f(x - lerp(420, 128, ease(rp)) * s) + ' ' + f(y - 90 * s) + ') scale(' + s + ')">' + pilw(0, 0, 150, 470, "#e8c98a") + '</g>';
  if (bp > 0) g += '<g transform="translate(' + f(x + lerp(480, 190, ease(bp)) * s) + ' ' + f(y + 78 * s) + ') rotate(18) scale(' + s + ')">' + pilw(0, 0, 210, 130, "#e6a9ad") + '</g>';
  return g + sideU(t, x, y, s, 1, Object.assign({ kp: kp }, o));
}
// العدسة (cold_lib غيّر ترتيب مدخلات inset)
function magnL(x, y, r, inner, k, tx, ty) { var kk = clamp(k * 1.5); return (kk > 0 && tx != null ? P_("M" + f(tx) + " " + f(ty) + " L" + f(lerp(tx, x, kk)) + " " + f(lerp(ty, y, kk)), INK, 3.4, ' stroke-dasharray="9 8"') + circle(tx, ty, 9, "none", false, 3.4) : "") + inset(x, y, r, k - 0.2, inner) + (k > 0.4 ? circle(x, y, r, "none", false, 6) : ""); }
