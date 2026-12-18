// نزيف الأنف: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسومات مشتركة: قطاع الراس والأنف headSec() (الحاجز، شبكة الأوعية، الزور، المريء، القصبة، ولو o.torso المعدة والرئة)،
// والوش من بره بنفس الرسمة (o.skin) مع شباك أشعة على الأنف، والصالة liv() وزيزو (person «zizo»).
var FY = 930, MS = 2.6;
var SKINF = "#ecbd9c", MUC = "#e7a198", CART = "#f4cbc0", BRN = "#efc0b6", TONG = "#d7837b", AIRC = "#f7efe2", VESS = "#c0392b", BACKT = "#e8bfae", ESO = "#d9998b", TRA = "#f1ddd0", BLD = "#b3241e";
var WALLC = "#efe3c8", SOFA = "#7f9c8a", SOFAD = "#647f6e", WOODC = "#9a6a3e", ICE = "#d9eef5";
var VIR = "#c4532c";
function germ(x, y, r, t, col, k) {
  k = k == null ? 1 : pop(k); if (k <= 0) return ""; var g = "";
  for (var q = 0; q < 10; q++) { var b = q * 36 * Math.PI / 180; g += line(Math.cos(b) * r, Math.sin(b) * r, Math.cos(b) * r * 1.4, Math.sin(b) * r * 1.4, INK, 2) + circle(Math.cos(b) * r * 1.45, Math.sin(b) * r * 1.45, r * 0.16, col, false, 1.2); }
  g += circle(0, 0, r, col, false, 2.2) + circle(0, 0, r * 0.55, "none", false, 1.2);
  return G(x, y, k, g, t * 40);
}
function clipC(cx, cy, r, inner) { var id = "cc" + (++CLIPN); return '<clipPath id="' + id + '"><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(Math.max(0.1, r)) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function partPts(P, p) { p = clamp(p); if (p <= 0) return [P[0], P[0]]; var L = [0], i; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); var tg = p * L[L.length - 1], out = [P[0]]; for (i = 1; i < P.length; i++) { if (L[i] < tg) out.push(P[i]); else { out.push(along(P, p)); break; } } return out; }
function hand(x, y, s, rot) { return G(x, y, s, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), rot); }
function wallClock(x, y, r, t, sp) { var s = circle(x, y, r, "#f8f2e4", false, 3); for (var i = 0; i < 12; i++) { var b = i / 12 * 6.283; s += line(x + Math.cos(b) * r * 0.8, y + Math.sin(b) * r * 0.8, x + Math.cos(b) * r * 0.92, y + Math.sin(b) * r * 0.92, INK, 3); } var a1 = t * sp - 1.57, a2 = t * sp / 12 - 1.57; return s + line(x, y, x + Math.cos(a2) * r * 0.5, y + Math.sin(a2) * r * 0.5, INK, 6) + line(x, y, x + Math.cos(a1) * r * 0.78, y + Math.sin(a1) * r * 0.78, ORANGE, 4) + circle(x, y, 7, INK, false, 0); }
function bdrop(x, y, s) { return G(x, y, s || 1, shape("M0 -14 C6 -5 9 0 9 5 A9 9 0 0 1 -9 5 C-9 0 -6 -5 0 -14 Z", BLD, false, 1.6)); }
// نقط دم بتقع من نقطة (x, y) لتحت، k شدتها
function drips(x, y, t, k, n, len, s) { if (k <= 0) return ""; var g = ""; n = n || 3; for (var i = 0; i < n; i++) { var p = (t * 0.9 + i / n) % 1; g += op(k * (1 - p * 0.7), bdrop(x + Math.sin(i * 2.1) * 3, y + p * (len || 120), (s || 1) * (0.7 + 0.3 * (1 - p)))); } return g + op(k, circle(x, y + 2, 4 * (s || 1), BLD, false, 0)); }

// ══════════════ قطاع الراس والأنف (وشه لليمين) ══════════════
// o: {x, y, s, rot (لف حوالين الرقبة), skin (من بره), reveal (0..1 الأشعة بتظهر من الأنف), xwin (شباك أشعة على الأنف من بره),
//     glow (شبكة الأوعية بتنور), art (الـ٥ شرايين بألوان 0..1), dry, crack (0..1 تشققات), tear (0..1 الجرح), clot (0..1 الجلطة),
//     fwd (0..1 الدم طالع من المناخير), back (0..1 الدم نازل للزور), trach (0..1 للقصبة), cold (0..1 الأوعية بتضيق), torso, stom (0..1 الدم في المعدة), sick,
//     pinch: {at: "soft"|"bone", k}, ice (0..1), press (0..1 دواير ضغط), mouthOpen, breath, eyes}
var PIV = [-40, 380], KS = [196, 40];
var SK_OUT = "M-60 430 C-70 330 -150 260 -190 170 C-250 60 -230 -150 -100 -230 C0 -285 130 -240 160 -150 C172 -115 178 -85 170 -62 C190 -20 230 15 252 42 C258 52 250 66 232 68 C220 70 210 66 200 72 C208 84 214 96 212 106 C206 114 200 118 198 124 C206 132 210 142 204 152 C196 164 200 186 186 208 C160 230 110 232 80 240 C60 260 56 330 58 430 Z";
var TORSO = "M58 430 C66 470 120 500 170 520 C215 560 225 720 215 1260 L-235 1260 C-245 820 -235 620 -205 525 C-160 482 -72 468 -60 430 Z";
var ART = [[[110, -52], [150, -30], [180, 6], [194, 34]], [[40, -48], [100, -34], [160, 4], [188, 32]], [[-6, 22], [60, 30], [130, 40], [188, 42]], [[118, 82], [160, 76], [182, 60], [194, 46]], [[214, 106], [215, 84], [208, 64], [200, 48]]];
var ARTC = [ORANGE, BLUE, OLIVE, "#8a5fa8", "#c9a23a"];
var P_FWD = [[198, 46], [206, 56], [212, 64], [216, 72]];
var P_BACK = [[196, 50], [140, 62], [80, 66], [20, 66], [-14, 52], [-34, 40], [-44, 90], [-48, 170], [-46, 240], [-40, 330], [-36, 430]];
var P_BACK2 = [[-36, 430], [-40, 600], [-40, 800], [-28, 965]];
var P_TRACH = [[-46, 186], [-30, 222], [-6, 240], [14, 264], [24, 330], [30, 430], [34, 560]];
var SEC = { x: 0, y: 0, s: 1, rot: 0 };
function SP(lx, ly, o) { o = o || SEC; var a = (o.rot || 0) * Math.PI / 180, dx = lx - PIV[0], dy = ly - PIV[1], rx = PIV[0] + dx * Math.cos(a) - dy * Math.sin(a), ry = PIV[1] + dx * Math.sin(a) + dy * Math.cos(a); return [o.x + rx * o.s, o.y + ry * o.s]; }
function centerAt(o, lx, ly, cx, cy) { var q = SP(lx, ly, { x: 0, y: 0, s: o.s, rot: o.rot }); o.x = cx - q[0]; o.y = cy - q[1]; return o; }
function brainS(t) {
  var d = "M150 -80 C160 -170 90 -245 -40 -238 C-160 -230 -215 -120 -200 10 C-192 60 -150 84 -110 62 C-60 32 -20 -30 40 -52 C90 -68 130 -60 150 -80 Z";
  var g = '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="20"/><path d="' + d + '" fill="' + BONE + '" stroke="' + BONE + '" stroke-width="16"/>' + shape(d, BRN, false, 2);
  var gy = [[-150, -120, 60], [-80, -190, 70], [10, -200, 60], [80, -160, 50], [-160, -40, 50], [-90, -90, 70], [0, -120, 60], [70, -100, 40], [-120, 10, 40]];
  gy.forEach(function (q, i) { g += '<path d="M' + (q[0] - q[2] / 2) + ' ' + q[1] + ' q' + q[2] / 4 + ' -14 ' + q[2] / 2 + ' 0 q' + q[2] / 4 + ' 14 ' + q[2] / 2 + ' 0" stroke="#b9786c" stroke-width="2.2" fill="none" opacity=".75"/>'; });
  return g;
}
function spineS(y0, y1) { var g = ""; for (var y = y0; y < y1; y += 42) g += R(-150, y, 46, 34, BONE, 2, 6) + '<rect x="-150" y="' + y + '" width="46" height="34" fill="url(#hatch)" opacity=".35"/>' + R(-146, y + 34, 38, 8, "#e9c9a0", 1.2, 3); return g; }
function vessels(o, t) {
  var g = "", w = 4 * (1 - 0.5 * (o.cold || 0)), col = o.cold ? "#8a4a6a" : VESS;
  ART.forEach(function (P, i) {
    var c = o.art ? ARTC[i] : col, ww = o.art ? lerp(w, 6, o.art) : w;
    g += '<path d="' + smooth(P) + '" stroke="' + c + '" stroke-width="' + f(ww) + '" fill="none" stroke-linecap="round"/>';
    if (o.art) g += flow(P, t, 3, c, 0.6, 3.6, 1, INK);
  });
  // الشبكة حوالين النقطة
  for (var i = 0; i < 14; i++) { var a = hash(i) * 6.283, r1 = 6 + hash(i + 20) * 18, a2 = a + 1.2 + hash(i + 40), r2 = 6 + hash(i + 60) * 20; g += '<path d="M' + f(KS[0] + Math.cos(a) * r1) + ' ' + f(KS[1] + Math.sin(a) * r1) + ' Q' + f(KS[0] + Math.cos((a + a2) / 2) * 30) + ' ' + f(KS[1] + Math.sin((a + a2) / 2) * 26) + ' ' + f(KS[0] + Math.cos(a2) * r2) + ' ' + f(KS[1] + Math.sin(a2) * r2) + '" stroke="' + col + '" stroke-width="' + f(w * 0.55) + '" fill="none" stroke-linecap="round"/>'; }
  if (o.glow) g += op(o.glow * (0.55 + 0.35 * Math.sin(t * 5)), circle(KS[0], KS[1], 34, "url(#glowO)", false, 0)) + op(o.glow, '<circle cx="' + KS[0] + '" cy="' + KS[1] + '" r="' + f(30 + 3 * Math.sin(t * 5)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="6 5"/>');
  return g;
}
function crackS(k) { if (k <= 0) return ""; var C = [[[176, 30], [186, 36], [182, 44], [192, 50]], [[200, 24], [206, 34], [200, 40]], [[188, 56], [198, 52], [206, 58]], [[172, 46], [178, 52]]], g = ""; C.forEach(function (P, i) { var pp = partPts(P, clamp(k * 1.6 - i * 0.2)); g += '<path d="' + poly(pp) + '" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linejoin="round"/>'; }); return g; }
function tearS(o, t) {
  var g = "", k = o.tear || 0; if (k <= 0) return "";
  g += shape("M180 40 Q196 " + f(40 - 7 * k) + " 212 42 Q196 " + f(42 + 9 * k) + " 180 40 Z", BLD, false, 1.6);
  if (o.clot) { var c = o.clot; for (var i = 0; i < 14; i++) { var p = ease(c * 1.4 - i * 0.03), a = hash(i + 7) * 6.283, rr = 70 * (1 - p) + 8 * hash(i + 3); g += op(Math.min(1, c * 3), '<ellipse cx="' + f(196 + Math.cos(a) * rr) + '" cy="' + f(41 + Math.sin(a) * rr * 0.6) + '" rx="3.6" ry="2.4" fill="#f2d27a" stroke="' + INK + '" stroke-width="1"/>'); } if (c > 0.5) { var q = (c - 0.5) * 2; for (var j = 0; j < 5; j++) g += op(q, '<path d="M' + (182 + j * 6) + ' ' + (32 + (j % 2) * 4) + ' L' + (192 + j * 5) + ' ' + (50 - (j % 2) * 3) + '" stroke="#e8c45a" stroke-width="1.4"/>'); g += op(q, '<path d="M178 40 Q196 26 214 42 Q196 58 178 40 Z" fill="#a8302a" stroke="' + INK + '" stroke-width="1.6"/>'); } }
  return g;
}
function bloodPath(P, p, t, w) { if (p <= 0) return ""; var pp = partPts(P, p); return tube(pp, w || 7, BLD) + flow(pp, t, Math.max(2, Math.round(pp.length * 1.2)), "#e05a4a", 0.9, 3, 1, BLD); }
function torsoS(o, t) {
  var g = shape(TORSO, SKINF, false, 2.4) + '<path d="' + TORSO + '" fill="url(#hatch)" opacity=".18"/>';
  g += spineS(430, 1250);
  g += shape("M0 570 C120 566 175 660 172 830 C170 905 70 925 0 905 C-100 895 -175 865 -172 760 C-170 640 -100 572 0 570 Z", "#f3c9c0", true, 2);
  g += '<path d="M10 560 L-30 640 M10 560 L60 640" stroke="' + INK + '" stroke-width="10" stroke-linecap="round"/><path d="M10 560 L-30 640 M10 560 L60 640" stroke="' + TRA + '" stroke-width="6" stroke-linecap="round"/>';
  g += circle(95, 850, 46, "#d9776e", true, 2);
  g += '<path d="M-225 935 C-150 890 -40 890 20 900 C100 905 170 930 212 950" stroke="#a5523f" stroke-width="6" fill="none"/>';
  g += tube([[-36, 430], [-40, 600], [-40, 800], [-28, 965]], 18, ESO);
  var sh = o.sick ? Math.sin(t * 22) * 6 * o.sick : 0, sc = o.sick ? '<g transform="translate(' + f(sh) + ' 0)">' : "<g>";
  var SD = "M-34 960 C30 930 150 945 162 1020 C172 1100 92 1135 30 1115 C-12 1104 -44 1062 -34 960 Z";
  g += sc + shape(SD, o.sick ? "#d9a27a" : "#e7a99a", true, 2.6);
  if (o.stom) g += clipD(SD, R(-60, 1125 - 110 * o.stom, 260, 200, BLD, 0) + '<path d="M-60 ' + f(1125 - 110 * o.stom) + ' q30 ' + f(6 * Math.sin(t * 4)) + ' 60 0 t60 0 t60 0 t60 0" stroke="#e05a4a" stroke-width="3" fill="none"/>');
  if (o.sick) for (var i = 0; i < 4; i++) g += op(o.sick, '<path d="M' + (175 + i * 4) + ' ' + (990 + i * 22) + ' q14 -8 0 -16" stroke="' + ORANGE + '" stroke-width="3" fill="none"/>');
  g += "</g>";
  return g;
}
function headSec(o, t) {
  SEC = { x: o.x, y: o.y, s: o.s, rot: o.rot || 0 };
  var inner = "", tr = '<g transform="translate(' + f(o.x) + ' ' + f(o.y) + ') scale(' + f(o.s) + ') rotate(' + f(o.rot || 0) + ' ' + PIV[0] + ' ' + PIV[1] + ')">';
  var X = "";   // الأشعة (من جوه)
  if (o.torso) X += torsoS(o, t);
  X += shape(SK_OUT, SKINF, false, 2.6) + '<path d="' + SK_OUT + '" fill="url(#hatch)" opacity=".15"/>';
  X += brainS(t);
  X += shape("M-30 -40 C40 -60 130 -62 170 -56 L240 50 L230 72 L20 74 C-6 70 -20 40 -36 20 L-52 60 L-62 250 L-6 250 L-10 200 C-20 170 -20 130 -20 120 C-14 90 0 80 20 80 Z", AIRC, false, 0);
  X += shape("M-40 -30 C-60 40 -60 200 -58 430 L-104 430 L-104 -20 Z", BACKT, false, 1.8);
  X += spineS(10, 430);
  X += shape("M-58 252 L-24 250 L-14 430 L-54 430 Z", ESO, true, 2) + line(-40, 258, -34, 428, "#a86a5e", 1.6);
  X += shape("M-14 246 L24 240 L50 430 L4 430 Z", TRA, false, 2); for (var r = 0; r < 7; r++) { var yy = 262 + r * 24; X += line(lerp(-12, 4, (yy - 246) / 184), yy, lerp(24, 50, (yy - 240) / 190), yy, "#c9b08a", 3); }
  X += shape("M-8 236 C-22 220 -24 204 -16 194 C-12 206 -6 222 -2 234 Z", CART, false, 1.8);
  // الحاجز (العضم من ورا، والغضروف قدام)
  X += shape("M160 -52 C185 -20 222 22 236 52 C232 62 214 64 200 66 L30 70 C0 60 -14 30 -10 0 C10 -30 80 -50 160 -52 Z", MUC, false, 2.2);
  X += shape("M160 -52 C185 -20 222 22 236 52 C232 62 214 64 200 66 L150 68 C148 30 150 -10 160 -52 Z", CART, false, 1.6);
  X += '<path d="M150 68 C148 30 150 -10 160 -52" stroke="' + INK + '" stroke-width="1.6" stroke-dasharray="5 4" fill="none"/>';
  if (o.dry) X += op(o.dry, shape("M160 -52 C185 -20 222 22 236 52 C232 62 214 64 200 66 L30 70 C0 60 -14 30 -10 0 C10 -30 80 -50 160 -52 Z", "#e8d6c4", false, 0));
  X += shape("M168 -64 C180 -44 192 -26 204 -10 L194 -4 C184 -20 172 -38 158 -56 Z", BONE, true, 2);
  X += vessels(o, t) + crackS(o.crack || 0) + tearS(o, t);
  X += shape("M202 72 C150 78 60 80 20 76 L20 88 C60 92 150 90 198 86 Z", BONE, true, 2);
  X += shape("M20 76 C0 80 -20 100 -26 122 C-24 132 -14 130 -10 120 C-4 104 8 92 20 88 Z", "#e4a59a", false, 1.8);
  X += shape("M192 130 C170 118 100 106 40 112 C0 118 -12 150 -14 190 C-14 210 -6 222 0 226 L60 238 C110 222 160 170 192 142 Z", TONG, true, 2);
  X += shape("M186 150 C192 180 186 200 170 210 C140 222 100 222 70 214 L72 200 C100 206 140 204 164 196 C174 186 176 168 172 150 Z", BONE, true, 1.8);
  X += R(186, 90, 10, 28, "#fbfaf2", 1.6, 3) + R(182, 128, 10, 22, "#fbfaf2", 1.6, 3);
  // مسارات الدم
  if (o.fwd) X += bloodPath(P_FWD, o.fwd, t, 7);
  if (o.back) X += bloodPath(o.torso ? P_BACK.concat(P_BACK2.slice(1)) : P_BACK, o.back, t, 8);
  if (o.trach) X += bloodPath(P_TRACH, o.trach, t, 6);
  if (o.press) for (var i = 0; i < 3; i++) { var q = (t * 1.2 + i / 3) % 1, pc = o.pinch && o.pinch.at === "bone" ? [184, -20] : [222, 40]; X += op(o.press * (1 - q), '<circle cx="' + pc[0] + '" cy="' + pc[1] + '" r="' + f(10 + q * 40) + '" fill="none" stroke="' + BLUE + '" stroke-width="3"/>'); }
  var S = "";   // من بره
  if (o.skin || o.reveal != null) {
    S += shape(SK_OUT, SKINF, false, 2.6) + '<path d="' + SK_OUT + '" fill="url(#hatch)" opacity=".12"/>';
    S += shape("M162 -150 C132 -252 -20 -292 -112 -232 C-212 -170 -240 -40 -200 82 C-190 40 -178 0 -150 -22 C-118 -62 -40 -168 60 -180 C100 -186 142 -170 162 -150 Z", HAIRC, false, 2);
    S += E(-46, -8, 26, 40, SKINF, 2.2) + '<path d="M-40 -30 C-58 -24 -60 10 -44 18" stroke="' + INK + '" stroke-width="2" fill="none"/>';
    var eo = o.eyes == null ? 1 : o.eyes;
    S += eo > 0.5 ? '<path d="M128 -84 Q146 -98 166 -86 Q146 -74 128 -84 Z" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' + circle(150, -85, 6, "#3a2a20", false, 0) : '<path d="M128 -84 Q146 -74 166 -86" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
    S += '<path d="M124 -110 Q148 -122 174 -110" stroke="' + HAIRC + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
    S += '<path d="M214 58 C222 64 232 62 236 56" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' + '<path d="M196 -40 C206 -10 214 10 222 22" stroke="' + INK + '" stroke-width="1.2" fill="none" opacity=".3"/>';
    S += o.mouthOpen ? E(196, 124, 9, 8 * o.mouthOpen + 2, "#7a3a33", 1.8) : '<path d="M184 124 Q192 127 199 123" stroke="#9a5a4a" stroke-width="2.4" fill="none"/>';
    S += '<circle cx="150" cy="-40" r="22" fill="#f0a58e" opacity=".35"/>';
    S += shape("M-62 400 C-20 384 40 384 60 396 L64 432 L-64 432 Z", SHIRT, true, 2);
    if (o.xwin) { var xr = 120 * o.xwin; S += clipC(205, 10, xr, shape(SK_OUT, "#e3ecef", false, 2.6) + shape("M168 -64 C180 -44 192 -26 204 -10 L194 -4 C184 -20 172 -38 158 -56 Z", BONE, true, 2.2) + shape("M204 -10 C222 12 240 30 246 48 C240 60 226 62 214 60 C206 40 200 18 194 -4 Z", CART, false, 1.8) + vessels(o, t) + tearS(o, t) + (o.fwd ? bloodPath(P_FWD, o.fwd, t, 6) : "")) + '<circle cx="205" cy="10" r="' + f(xr) + '" fill="none" stroke="' + INK + '" stroke-width="3"/>'; }
  }
  if (o.reveal != null) inner = S + clipC(KS[0], KS[1], o.reveal * 700, X);
  else inner = o.skin ? S : X;
  if (o.ice) inner += G(212, -30, 1, op(o.ice, R(-70, -26, 140, 52, "#f6f1e4", 2.4, 18) + '<path d="M-70 -6 h140 M-70 8 h140" stroke="' + BLUE + '" stroke-width="3" opacity=".6"/>' + R(-50, -40, 22, 20, ICE, 1.6, 3) + R(-18, -44, 22, 20, ICE, 1.6, 3) + R(16, -40, 22, 20, ICE, 1.6, 3)), 55);
  if (o.pinch) inner += pinchHand(o.pinch.at === "bone" ? [186, -26] : [224, 36], o.pinch.k, t);
  return tr + inner + '</g>';
}
// إيد بتقفل المناخير: صباع السبابة على جنب الأنف، والكف تحت. k بيدخّلها
function pinchHand(P, k, t) {
  k = ease(clamp(k)); if (k <= 0) return ""; var dx = (1 - k) * 220, dy = (1 - k) * 280, px = P[0] + dx, py = P[1] + dy, Fx = px + 64, Fy = py + 86, g = "";
  g += '<path d="M' + f(Fx + 20) + ' ' + f(Fy + 30) + ' L' + f(Fx + 190) + ' ' + f(Fy + 360) + '" stroke="' + INK + '" stroke-width="78" stroke-linecap="round"/><path d="M' + f(Fx + 20) + ' ' + f(Fy + 30) + ' L' + f(Fx + 190) + ' ' + f(Fy + 360) + '" stroke="' + SKINF + '" stroke-width="72" stroke-linecap="round"/>';
  g += '<path d="M' + f(Fx + 110) + ' ' + f(Fy + 200) + ' L' + f(Fx + 220) + ' ' + f(Fy + 420) + '" stroke="' + INK + '" stroke-width="96" stroke-linecap="butt"/><path d="M' + f(Fx + 112) + ' ' + f(Fy + 204) + ' L' + f(Fx + 220) + ' ' + f(Fy + 420) + '" stroke="' + SHIRT + '" stroke-width="90" stroke-linecap="butt"/>';
  g += '<rect x="' + f(Fx - 46) + '" y="' + f(Fy - 34) + '" width="96" height="84" rx="34" fill="' + SKINF + '" stroke="' + INK + '" stroke-width="2.6"/>';
  for (var i = 0; i < 3; i++) g += '<path d="M' + f(Fx - 40) + ' ' + f(Fy - 6 + i * 18) + ' q16 6 30 0" stroke="' + INK + '" stroke-width="1.8" fill="none" opacity=".6"/>';
  var ang = Math.atan2(py - (Fy - 26), px - (Fx - 20)), ex = px - Math.cos(ang) * 4, ey = py - Math.sin(ang) * 4;
  g += '<path d="M' + f(Fx - 20) + ' ' + f(Fy - 26) + ' L' + f(ex) + ' ' + f(ey) + '" stroke="' + INK + '" stroke-width="30" stroke-linecap="round"/><path d="M' + f(Fx - 20) + ' ' + f(Fy - 26) + ' L' + f(ex) + ' ' + f(ey) + '" stroke="' + SKINF + '" stroke-width="25" stroke-linecap="round"/>';
  g += G(ex, ey, 1, '<ellipse cx="-2" cy="0" rx="8" ry="6" fill="#f6dccb" stroke="' + INK + '" stroke-width="1.4"/>', ang * 180 / Math.PI + 90);
  return g;
}

// ══ زيزو ══
function rotP(p, a) { a = a * Math.PI / 180; return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)]; }
function headLocal(P, lp) { var J = joints(P), q = rotP(lp, P.tr + 90 + P.hd); return [J.C[0] + q[0], J.C[1] + q[1]]; }
function W(x, y, s, p) { return [x + p[0] * s, y + p[1] * s]; }
function reach(P, T) {
  var J = joints(P), S = J.S, dx = T[0] - S[0], dy = T[1] - S[1], d = Math.min(Math.hypot(dx, dy), LEN.ua + LEN.fa - 0.6), a0 = Math.atan2(dy, dx) * 180 / Math.PI;
  var al = Math.acos(clampR((LEN.ua * LEN.ua + d * d - LEN.fa * LEN.fa) / (2 * LEN.ua * d), -1, 1)) * 180 / Math.PI, ua = a0 + al, E1 = add(S, ua, LEN.ua), fa = Math.atan2(T[1] - E1[1], T[0] - E1[0]) * 180 / Math.PI;
  var o = {}; for (var k in P) o[k] = P[k]; o.ua1 = ua; o.fa1 = fa; return o;
}
function clampR(v, a, b) { return Math.max(a, Math.min(b, v)); }
// الإيد على المناخير: الرسغ قبل المناخير بشوية
function toNose(P, k) { var n = headLocal(P, [12, 8]), Q = reach(P, n), J = joints(Q), d = dir(Q.fa1); Q = reach(P, [n[0] - d[0] * 9, n[1] - d[1] * 9]); return lerpPose(P, Q, k == null ? 1 : k); }
POSE.TILT = { tr: -96, th1: 92, sh1: 90, th2: 84, sh2: 90, ua1: 96, fa1: 100, ua2: 84, fa2: 92, hd: -44 };
POSE.SITUP = { tr: -84, th1: 0, sh1: 80, th2: 6, sh2: 86, ua1: 70, fa1: 20, ua2: 80, fa2: 30, hd: 0 };
POSE.SITF = { tr: -58, th1: 0, sh1: 80, th2: 6, sh2: 86, ua1: 80, fa1: 30, ua2: 86, fa2: 40, hd: 22 };
POSE.BEND = { tr: -30, th1: 98, sh1: 92, th2: 80, sh2: 90, ua1: 92, fa1: 92, ua2: 86, fa2: 88, hd: 20 };
var ZX = 380, ZHY = FY - 90 * MS - 4;   // زيزو واقف
var SX = 150, SHY = FY - 128 - 6 * MS;   // زيزو قاعد على الكنبة
function zizoAt(x, y, P, o) { o = o || {}; o.who = "zizo"; return person(x, y, MS, P, o); }
function noseW(x, y, P) { return W(x, y, MS, headLocal(P, [13.5, 5])); }
function mouthW(x, y, P) { return W(x, y, MS, headLocal(P, [12, 8])); }

// ══ الصالة: حيطة وشباك وساعة وكنبة من الجنب وترابيزة ══
function liv(t, o) {
  o = o || {}; var s = paper() + R(-600, -600, 1840, 600 + FY, WALLC, 0) + '<rect x="-600" y="-600" width="1840" height="' + (600 + FY) + '" fill="url(#hatch)" opacity=".16"/>';
  s += R(-600, FY, 1840, 800, "#cdb48c", 0) + '<rect x="-600" y="' + FY + '" width="1840" height="800" fill="url(#hatch)" opacity=".45"/>' + line(-600, FY, 1240, FY, INK, 3);
  s += R(440, 230, 160, 200, "#cfe3ee", 3, 6) + line(520, 230, 520, 430, INK, 4) + line(440, 330, 600, 330, INK, 4) + circle(570, 270, 16, "#f6e7a8", false, 1.6);
  var sw = Math.sin(t * 1.3) * 5; s += shape("M430 220 C" + f(440 + sw) + " 300 " + f(424 + sw) + " 380 " + f(434 + sw) + " 450 L404 450 C396 370 412 290 406 220 Z", "#c97b5e", true, 2.2) + shape("M610 220 C" + f(600 + sw) + " 300 " + f(616 + sw) + " 380 " + f(606 + sw) + " 450 L636 450 C644 370 628 290 634 220 Z", "#c97b5e", true, 2.2);
  if (!o.noClock) s += wallClock(240, 300, 46, t, 2);
  if (!o.noSofa) {
    s += R(54, FY - 330, 54, 240, SOFAD, 2.6, 16) + '<rect x="54" y="' + (FY - 330) + '" width="54" height="240" rx="16" fill="url(#hatch)" opacity=".3"/>';
    s += R(58, FY - 140, 262, 46, SOFA, 2.6, 14) + R(56, FY - 98, 268, 60, SOFAD, 2.6, 8) + line(76, FY - 38, 70, FY, WOODC, 7) + line(304, FY - 38, 310, FY, WOODC, 7);
  }
  if (o.table) { var tx = 420; s += R(tx, FY - 210, 170, 14, WOODC, 2.4, 4) + line(tx + 20, FY - 196, tx + 14, FY, WOODC, 7) + line(tx + 150, FY - 196, tx + 156, FY, WOODC, 7); s += R(tx + 20, FY - 254, 64, 44, "#f6f1e4", 2.2, 5) + '<path d="M' + (tx + 44) + ' ' + (FY - 254) + ' q8 -22 18 -4 q6 -18 12 0" fill="#fff" stroke="' + INK + '" stroke-width="1.8"/>'; s += '<path d="M' + (tx + 96) + ' ' + (FY - 236) + ' Q' + (tx + 128) + ' ' + (FY - 196) + ' ' + (tx + 160) + ' ' + (FY - 236) + ' Z" fill="#e8eef0" stroke="' + INK + '" stroke-width="2.4"/>'; }
  return s;
}
function bed(t) {
  var s = paper() + R(-600, -600, 1840, 600 + FY, "#e3e6dc", 0) + '<rect x="-600" y="-600" width="1840" height="' + (600 + FY) + '" fill="url(#hatch)" opacity=".16"/>' + R(-600, FY, 1840, 800, "#cdb48c", 0) + line(-600, FY, 1240, FY, INK, 3);
  s += R(40, FY - 330, 30, 330, WOODC, 2.6, 6) + R(40, FY - 190, 560, 70, "#f4efe4", 2.6, 12) + R(40, FY - 120, 560, 50, WOODC, 2.6, 4) + line(60, FY - 70, 60, FY, WOODC, 8) + line(580, FY - 70, 580, FY, WOODC, 8);
  s += R(74, FY - 214, 120, 40, "#fbfaf2", 2.2, 16);
  s += shape("M250 " + (FY - 186) + " L600 " + (FY - 186) + " L600 " + (FY - 118) + " L250 " + (FY - 118) + " Z", "#9cb7c9", true, 2.4);
  s += R(470, 160, 120, 150, "#2f3b55", 3, 6) + circle(540, 210, 18, "#f6e7a8", false, 1.6) + zzz(560, 250, t, 0.0);
  return s;
}

// ══════════════ المشاهد ══════════════
var SX0 = 250, SY0 = 480;
function callT(px, py, tx, ty, text, col, k, sz) { k = clamp(k); if (k <= 0) return ""; var e = [lerp(px, tx, ease(k * 1.5)), lerp(py, ty, ease(k * 1.5))]; return circle(px, py, 5, col, false, 1.6) + line(px, py, e[0], e[1], INK, 2) + tag(text, tx, ty, (k - 0.3) / 0.5, col, sz || 24); }   // مكان القطاع
function sec(o, t) { var b = { x: SX0, y: SY0, s: 1, rot: 0 }; for (var k in o) b[k] = o[k]; return headSec(b, t); }
function KW() { return SP(KS[0], KS[1]); }

// 0: «مناخيرك نزلت دم فجأة… تعمل إيه صح؟»
shot(0, camMove([320, 600, 1.0], [400, 420, 1.45]), function (u, d, t) {
  var P = lerpPose(POSE.STAND, POSE.STAND, 0), s = liv(t, { table: 0 }) + zizoAt(ZX, ZHY, P, {});
  var n = noseW(ZX, ZHY, P); s += drips(n[0] + 2, n[1] + 6, t, ease((u - 0.3) / 0.4), 3, 90, 0.9);
  s += qMark(530, 300, (u - 1.4) / 0.4, t, 0.8);
  return s;
});
// 1: بيرجّع راسه لورا… بس هل ده صح؟
shot(1, camMove([380, 470, 1.35], [380, 520, 1.2]), function (u, d, t) {
  var k = ease((u - 0.4) / 1.0), P = toNose(lerpPose(POSE.STAND, POSE.TILT, k), ease((u - 0.2) / 0.6)), s = liv(t) + zizoAt(ZX, ZHY, P, {});
  s += qMark(540, 280, (u - 2.0) / 0.4, t, 0.9) + tag("لورا؟", 200, 300, (u - 1.2) / 0.4, ORANGE, 30);
  return s;
});
// 2: جوه مناخيرك: الحاجز وشبكة الأوعية
shot(2, function (u, d) { var k = ease(u / 1.4), k2 = ease((u - 1.6) / 2.5); return [lerp(450, 390, k) + lerp(0, -30, k2), lerp(500, 520, k), lerp(1.9, 1.45, k) - 0.3 * k2]; }, function (u, d, t) {
  var s = paper() + sec({ reveal: ease((u - 0.2) / 1.2), glow: ease((u - 3.6) / 0.6) }, t);
  var c = SP(110, 20); s += callT(c[0], c[1], 470, 790, "الحاجز", OLIVE, (u - 2.0) / 0.8);
  var k = KW(); s += callT(k[0], k[1], 500, 270, "أوعية دموية", ORANGE, (u - 4.0) / 0.8);
  return s;
});
// 3: خمس شرايين بيتقابلوا، والغطا رقيق زي الورق
shot(3, function (u) { var k = KW(); return [k[0] - 40, k[1] + 10, lerp(1.6, 1.9, ease(u / 3))]; }, function (u, d, t) {
  var s = paper() + sec({ art: ease((u - 0.1) / 0.6), glow: 0.6 }, t), k = KW();
  for (var i = 0; i < 5; i++) { var q = SP(ART[i][1][0], ART[i][1][1]); s += pbub(q[0], q[1] - 18, (u - 0.3 - i * 0.3) / 0.3, circle(0, 0, 15, ARTC[i], false, 2) + T(ar(i + 1), 0, 7, 20, "#fff", 900)); }
  s += numBox("٥ شرايين", k[0] - 60, k[1] - 150, (u - 1.8) / 0.4, 22);
  var q2 = ease((u - 2.6) / 0.6); s += op(q2, '<path d="M' + f(k[0] - 40) + ' ' + f(k[1] + 34) + ' q20 -10 40 0 t40 0" stroke="#fff" stroke-width="5" fill="none" opacity=".9"/>') + callT(k[0] - 4, k[1] + 30, k[0] - 40, k[1] + 150, "غطا رقيق زي الورق", BLUE, (u - 2.7) / 0.6, 18);
  return s;
});
// 4: تسعين في المية من النزيف من النقطة دي
shot(4, function (u) { var k = KW(); return [k[0] - 60, k[1] + 20, lerp(1.5, 1.6, ease(u / 3))]; }, function (u, d, t) {
  var s = paper() + sec({ glow: 1 }, t), k = KW();
  s += ring(k[0], k[1], 44, t, ease((u - 0.3) / 0.6));
  var pct = counter(u, 0.4, 1.6, 0, 90);
  s += pbub(k[0] - 90, k[1] - 150, (u - 0.3) / 0.4, card(-80, -40, 160, 80) + T(ar(pct) + "٪", 0, 18, 44, ORANGE, 900));
  s += tag("هنا", k[0] + 40, k[1] + 120, (u - 1.8) / 0.4, ORANGE, 28);
  return s;
});
// 5: الهوا الناشف، الدفاية، الصباع، البرد… بيشققوا الغطا
shot(5, function (u) { var k = KW(); return [k[0] - 40, k[1] + 10, 1.55]; }, function (u, d, t) {
  var cr = ease((u - 0.5) / 4.5), s = paper() + sec({ glow: 0.4, dry: 0.6 * ease(u / 1.0), crack: cr }, t), k = KW();
  // هوا ناشف
  var a = ease((u - 0.0) / 0.5); s += op(a, wind(t, k[0] - 230, k[1] - 120, 160, 70, 4, BLUE)) + tag("هوا ناشف", k[0] - 150, k[1] - 170, (u - 0.1) / 0.4, BLUE, 20);
  // دفاية
  var h = pop((u - 1.1) / 0.4); if (h > 0) { var hx = k[0] - 170, hy = k[1] + 150; s += G(hx, hy, h, R(-50, -40, 100, 80, "#d8d2c4", 2.4, 8) + [0, 1, 2, 3].map(function (i) { return R(-40 + i * 22, -30, 14, 60, "#efe9dc", 1.6, 4); }).join("") + [0, 1, 2].map(function (i) { return '<path d="M' + (-24 + i * 24) + ' -50 q8 -10 0 -20 t0 -20" stroke="' + ORANGE + '" stroke-width="3" fill="none" opacity="' + f(0.5 + 0.5 * Math.sin(t * 6 + i)) + '"/>'; }).join("")); s += tag("الدفاية", hx, hy + 70, (u - 1.2) / 0.4, ORANGE, 20); }
  // صباع
  var fp = ease((u - 2.4) / 0.6); if (fp > 0) { var fx = lerp(k[0] + 200, k[0] + 60, fp) + Math.sin(t * 10) * 4 * (fp > 0.95 ? 1 : 0), fy = lerp(k[1] + 160, k[1] + 70, fp); s += '<path d="M' + f(fx) + ' ' + f(fy) + ' L' + f(fx + 140) + ' ' + f(fy + 110) + '" stroke="' + INK + '" stroke-width="34" stroke-linecap="round"/><path d="M' + f(fx) + ' ' + f(fy) + ' L' + f(fx + 140) + ' ' + f(fy + 110) + '" stroke="' + SKINF + '" stroke-width="28" stroke-linecap="round"/>' + G(fx + 2, fy + 2, 1, '<ellipse rx="9" ry="7" fill="#f6dccb" stroke="' + INK + '" stroke-width="1.4"/>', 38); }
  // البرد
  s += germ(k[0] + 120, k[1] - 140, 22, t, VIR, (u - 3.4) / 0.4) + tag("البرد", k[0] + 120, k[1] - 80, (u - 3.5) / 0.4, VIR, 20);
  return s;
});
// 6: أول ما يتشق، الدم يطلع
shot(6, function (u) { var k = KW(); return [lerp(k[0] - 40, k[0] - 20, ease(u / 2)), lerp(k[1] + 10, k[1] + 60, ease(u / 2)), lerp(1.55, 1.35, ease(u / 2))]; }, function (u, d, t) {
  var s = paper() + sec({ crack: 1, dry: 0.6, tear: ease((u - 0.2) / 0.4), fwd: ease((u - 0.6) / 0.8) }, t), n = SP(216, 72);
  s += drips(n[0], n[1] + 4, t, ease((u - 1.2) / 0.4), 4, 160, 1.1);
  s += callT(KW()[0], KW()[1], KW()[0] - 120, KW()[1] - 120, "اتشق", ORANGE, (u - 0.4) / 0.6, 22);
  return s;
});
// 7: طب ليه رجوع الراس لورا غلط؟
shot(7, camMove([360, 520, 1.25], [360, 480, 1.35]), function (u, d, t) {
  var P = toNose(POSE.TILT, 1), s = liv(t) + zizoAt(ZX, ZHY, P, {});
  s += crossMark(500, 330, 1.6, (u - 0.6) / 0.4) + tag("غلط", 200, 300, (u - 0.9) / 0.4, ORANGE, 32);
  return s;
});
// 8: الدم مش هيقف، بيغير طريقه وينزل على الزور
shot(8, camMove([300, 520, 1.0], [300, 540, 1.05]), function (u, d, t) {
  var s = paper() + sec({ rot: -26 * ease(u / 0.6), tear: 1, crack: 1, back: ease((u - 0.8) / 2.6), fwd: 0.2 * (1 - ease(u / 0.8)) }, t);
  var z = SP(-46, 210); s += callT(z[0], z[1], 470, 850, "الزور", OLIVE, (u - 2.6) / 0.6, 28);
  s += tag("مش هيقف", 470, 230, (u - 0.4) / 0.4, ORANGE, 26);
  return s;
});
// 9: هتبلعه، والدم بيهيّج المعدة فترجّع
shot(9, function (u) { var k = ease((u - 0.2) / 1.8); return [300, lerp(560, 1030, k), lerp(1.0, 0.72, k)]; }, function (u, d, t) {
  var sk = ease((u - 3.0) / 0.4), s = paper() + R(-600, -400, 1840, 2400, PAPER, 0) + '<rect x="-600" y="-400" width="1840" height="2400" fill="url(#grid)"/>';
  s += sec({ torso: 1, tear: 1, back: lerp(0.55, 1, ease(u / 2.2)), stom: ease((u - 1.6) / 1.4) * 0.5, sick: sk }, t);
  var st = SP(70, 1030); s += callT(st[0], st[1], st[0] + 60, st[1] + 230, "المعدة", OLIVE, (u - 1.8) / 0.6, 36);
  if (sk > 0) { var e1 = SP(-40, 900), e2 = SP(-40, 640); s += arrow(e1[0] - 40, e1[1], e2[0] - 40, e2[1], ORANGE, 8, ease((u - 3.2) / 0.6)); s += tag("ترجيع", st[0] - 170, st[1] + 140, (u - 3.4) / 0.4, ORANGE, 34); }
  return s;
});
// 10: وممكن يروح للقصبة الهوائية ويخليك تكح
shot(10, function (u) { return [300, lerp(560, 640, ease(u / 1.5)), 1.05]; }, function (u, d, t) {
  var cough = ease((u - 2.2) / 0.3), jit = cough ? Math.sin(t * 30) * 2 * cough : 0;
  var s = paper() + sec({ rot: -20 + jit, tear: 1, back: 0.8, trach: ease((u - 0.4) / 1.6) }, t);
  var q = SP(26, 360); s += callT(q[0], q[1], 450, 900, "القصبة الهوائية", BLUE, (u - 0.8) / 0.6, 24);
  if (cough > 0) { var m = SP(212, 124); for (var i = 0; i < 3; i++) { var p = (t * 1.6 + i / 3) % 1; s += op(cough * (1 - p), '<path d="M' + f(m[0] + 20 + p * 60) + ' ' + f(m[1] - 30 - p * 30) + ' q14 30 0 60" stroke="' + ORANGE + '" stroke-width="4" fill="none"/>'); } s += tag("كُح!", m[0] + 70, m[1] - 120, (u - 2.3) / 0.3, ORANGE, 30); }
  return s;
});
// 11: والنوم على ضهرك نفس المشكلة
shot(11, camMove([320, 640, 1.0], [320, 620, 1.05]), function (u, d, t) {
  var by = FY - 186, P = POSE.LIE, s = bed(t) + person(400, by - 31, MS, P, { who: "zizo" });
  var inn = headSec(centerAt({ s: 0.42, rot: -90, tear: 1, back: ease((u - 0.3) / 1.6) }, 20, 120, 0, 0), t);
  s += inset(200, 420, 150, paper() + inn, (u - 0.2) / 0.4);
  s += crossMark(470, 420, 1.3, (u - 1.2) / 0.4);
  return s;
});
// 12: الصح إنك تقعد وتميل لقدام شوية
shot(12, camMove([320, 640, 1.0], [300, 640, 1.1]), function (u, d, t) {
  var k = ease((u - 0.2) / 1.0), P = toNose(lerpPose(POSE.SITUP, POSE.SITF, k), 0), s = liv(t, { table: 1 }) + zizoAt(SX, SHY, P, {});
  var n = noseW(SX, SHY, P); s += drips(n[0] + 2, n[1] + 4, t, 0.8 * (1 - ease((u - 1.6) / 0.6)) + 0.2, 3, 120, 0.9);
  s += arrow(300, 520, 400, 580, OLIVE, 7, ease((u - 0.4) / 0.6)) + check(520, 400, (u - 1.4) / 0.4);
  return s;
});
// 13: بصباعين تقفل الجزء الطري، تحت العضمة
shot(13, camMove([380, 500, 1.15], [400, 490, 1.25]), function (u, d, t) {
  var s = paper() + sec({ skin: 1, xwin: ease((u - 1.4) / 0.6), pinch: { at: "soft", k: ease((u - 0.1) / 0.8) } }, t);
  var b = SP(184, -32), c = SP(236, 30);
  s += callT(b[0], b[1], 520, 230, "العضمة", GREY, (u - 1.9) / 0.6, 24) + callT(c[0], c[1], 510, 780, "الجزء الطري", OLIVE, (u - 0.9) / 0.6, 24);
  return s;
});
// 14: مش العضمة، الضغط عليها مش بيوصل للنزيف
shot(14, camMove([400, 490, 1.25], [400, 490, 1.25]), function (u, d, t) {
  var sw = u > 2.3, k = sw ? ease((u - 2.3) / 0.6) : ease(u / 0.5);
  var s = paper() + sec({ skin: 1, xwin: 1, tear: 1, fwd: sw ? 1 - ease((u - 2.9) / 0.6) : 1, press: sw ? 0 : ease((u - 0.4) / 0.4), pinch: { at: sw ? "soft" : "bone", k: k } }, t);
  var n = SP(216, 72); if (!sw || u < 3.4) s += drips(n[0], n[1] + 4, t, 1, 3, 110, 1);
  if (!sw) s += crossMark(540, 300, 1.0, (u - 0.6) / 0.4) + tag("مش على العضمة", 500, 820, (u - 0.8) / 0.4, ORANGE, 24);
  else s += check(540, 300, (u - 2.8) / 0.4) + tag("تحت العضمة", 500, 820, (u - 2.9) / 0.4, OLIVE, 24);
  return s;
});
// 15: وتتنفس من بقك، ولو جه دم اتفه بره
shot(15, camMove([320, 640, 1.1], [330, 640, 1.2]), function (u, d, t) {
  var P = toNose(POSE.SITF, 1), s = liv(t, { table: 1 }) + zizoAt(SX, SHY, P, { mouth: 1 }), m = mouthW(SX, SHY, P);
  for (var i = 0; i < 3; i++) { var p = (t * 0.8 + i / 3) % 1; s += op(ease((u - 0.2) / 0.4) * (1 - p), '<path d="M' + f(m[0] + 10 + p * 50) + ' ' + f(m[1] + 2 + p * 6) + ' q8 -10 16 0 t16 0" stroke="' + BLUE + '" stroke-width="3" fill="none"/>'); }
  var sp = ease((u - 2.0) / 0.6); if (sp > 0 && sp < 1) for (var j = 0; j < 3; j++) s += bdrop(lerp(m[0] + 6, 545, sp) + j * 6, lerp(m[1] + 4, FY - 232, sp) - Math.sin(sp * 3.14) * 50 + j * 5, 0.8);
  if (sp >= 1) s += E(580, FY - 226, 22, 4, BLD, 0);
  s += tag("اتنفس من بقك", 210, 300, (u - 0.4) / 0.4, BLUE, 24) + tag("اتفه بره", 520, 560, (u - 2.0) / 0.4, ORANGE, 22);
  return s;
});
// 16: عشر دقايق كاملين من غير ما تشيل إيدك
shot(16, camMove([320, 600, 1.05], [320, 600, 1.1]), function (u, d, t) {
  var P = toNose(POSE.SITF, 1), s = liv(t, { table: 1, noClock: 1 }) + zizoAt(SX, SHY, P, {});
  var fr = ease((u - 0.2) / 3.0), cx = 430, cy = 300;
  s += circle(cx, cy, 92, "#f8f2e4", false, 3.4) + '<path d="M' + cx + ' ' + (cy - 92) + ' A92 92 0 ' + (fr > 0.5 ? 1 : 0) + ' 1 ' + f(cx + Math.sin(fr * 6.283) * 92) + ' ' + f(cy - Math.cos(fr * 6.283) * 92) + '" stroke="' + OLIVE + '" stroke-width="14" fill="none"/>' + T(ar(Math.round(fr * 10)), cx, cy + 22, 64, INK, 900) + T("دقايق", cx, cy + 60, 22, GREY, 800);
  s += R(cx - 14, cy - 126, 28, 20, INK, 0, 4);
  s += tag("متشيلش إيدك", 200, 230, (u - 1.6) / 0.4, ORANGE, 24);
  return s;
});
// 17: كل مرة بتسيب، الجلطة بتتفتح من الأول
shot(17, function (u) { var k = KW(); return [k[0] - 10, k[1] + 10, 2.6]; }, function (u, d, t) {
  var c1 = ease(u / 1.4), rel = ease((u - 1.6) / 0.3), c2 = ease((u - 2.7) / 1.4), cl = u < 1.6 ? c1 : (u < 2.7 ? 1 - rel : c2);
  var bleed = u > 1.7 && u < 3.0 ? 1 : 0;
  var s = paper() + sec({ tear: 1, clot: cl, fwd: bleed ? ease((u - 1.7) / 0.4) : 0.15 }, t), k = KW();
  s += label(k[0] + 4, k[1] + 4, k[0] - 70, k[1] + 100, "الجلطة", "#b58a1e", ease((u - 0.8) / 0.4) * (u < 1.6 || u > 3.4 ? 1 : 0), 18);
  var pressOn = u < 1.6 || u > 2.7; s += pbub(k[0] + 60, k[1] - 70, 1, card(-34, -30, 68, 60) + G(0, 4, 0.36, hand(0, 0, 1, pressOn ? 180 : 150)) + (pressOn ? "" : '<path d="M-24 -20 L24 20" stroke="' + ORANGE + '" stroke-width="5"/>'));
  if (u > 1.7 && u < 2.9) s += tag("سيبت!", k[0] - 60, k[1] - 70, (u - 1.7) / 0.3, ORANGE, 16);
  if (u > 3.0) s += tag("من الأول", k[0] - 50, k[1] - 70, (u - 3.0) / 0.3, ORANGE, 16);
  return s;
});
// 18: تلج ملفوف في فوطة، الأوعية تضيق
shot(18, camMove([390, 500, 1.2], [400, 490, 1.28]), function (u, d, t) {
  var ic = ease((u - 0.3) / 0.6), cold = ease((u - 1.8) / 1.2), s = paper() + sec({ skin: 1, xwin: ease((u - 1.4) / 0.5), cold: cold, ice: ic, eyes: 0 }, t);
  for (var i = 0; i < 5; i++) { var p = (t * 0.3 + i / 5) % 1; s += op(ic * Math.sin(p * 3.14), T("❄", 300 + i * 50, 300 - p * 80, 26, BLUE, 900)); }
  s += tag("تلج في فوطة", 510, 230, (u - 0.6) / 0.4, BLUE, 24);
  var v = SP(196, 40); s += callT(v[0], v[1], 510, 800, "الأوعية بتضيق", BLUE, (u - 2.4) / 0.6, 22);
  return s;
});
// 19: بعد ما يقف: بلاش تمخّط ولا تشيل حاجة تقيلة، يوم كامل
shot(19, camMove([320, 620, 1.0], [320, 620, 1.04]), function (u, d, t) {
  var s = liv(t, { noSofa: 1 }) + zizoAt(200, ZHY, POSE.STAND, {});
  s += pbub(260, 330, (u - 0.6) / 0.4, card(-70, -50, 140, 100) + '<path d="M-36 30 q-6 -50 30 -60 q36 10 30 60 Z" fill="#fff" stroke="' + INK + '" stroke-width="2.4"/>' + '<path d="M24 -24 q16 -6 24 4 M20 -10 q20 -4 30 8" stroke="' + BLUE + '" stroke-width="3" fill="none"/>') + crossMark(260, 330, 1.0, (u - 1.0) / 0.3);
  var bx = 470; s += R(bx - 70, FY - 120, 140, 120, "#c9a26a", 2.6, 4) + line(bx - 70, FY - 90, bx + 70, FY - 90, "#a07a48", 4) + T("٢٠ كيلو", bx, FY - 40, 24, INK, 900) + crossMark(bx, FY - 60, 1.2, (u - 1.8) / 0.3);
  s += pbub(470, 330, (u - 2.6) / 0.4, card(-90, -60, 180, 120) + T("٢٤", 0, 6, 56, ORANGE, 900) + T("ساعة", 0, 44, 22, INK, 800));
  return s;
});
// 20: لو كمّل ٢٠ دقيقة، أو بعد خبطة، أو دوا سيولة… الإسعاف ١٢٣
shot(20, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper(), ph = u > 5.0;
  var items = [[0.4, 210, "أكتر من ٢٠ دقيقة"], [2.4, 450, "خبطة في الراس"], [4.0, 690, "دوا سيولة"]];
  items.forEach(function (it, i) {
    var k = pop((u - it[0]) / 0.4); if (k <= 0) return; var g = card(-250, -80, 500, 160);
    if (i === 0) g += wallClock(-170, 0, 52, t, 6);
    if (i === 1) g += circle(-170, 0, 50, SKINF, false, 2.4) + '<path d="M-220 -10 C-220 -60 -120 -60 -120 -10 Z" fill="' + HAIRC + '"/>' + circle(-150, -30, 14, "#e07a6a", false, 2) + star(-120, -50, 12, "#f2c14e", t * 60);
    if (i === 2) g += R(-215, -22, 90, 44, "#fff", 2.4, 22) + R(-215, -22, 45, 44, ORANGE, 2.4, 22) + circle(-130, 30, 14, "#f2c14e", false, 2);
    g += T(it[2], 50, 12, 32, INK, 900);
    s += G(320, it[1] - (ph ? 0 : 0), k * (ph ? 0.8 : 1), g);
  });
  if (ph) { var k2 = pop((u - 5.0) / 0.4), sh = Math.sin(t * 40) * 4; s += op(0.6, R(-600, -600, 1840, 2400, PAPER, 0)) + G(320 + sh, 560, k2, R(-110, -200, 220, 400, "#2b2a2a", 3, 30) + R(-94, -170, 188, 330, "#e9f2ef", 2, 10) + T("١٢٣", 0, -30, 70, "#c0392b", 900) + T("الإسعاف", 0, 20, 30, INK, 900) + circle(0, 100, 34, "#4caf50", false, 2.4) + '<path d="M-14 92 q4 -12 14 -4 l12 12 q6 8 -4 14 Z" fill="#fff"/>'); for (var i = 0; i < 3; i++) { var p = (t * 1.5 + i / 3) % 1; s += op(1 - p, '<path d="M' + f(450 + p * 40) + ' ' + f(440 - p * 20) + ' q20 30 0 60" stroke="' + ORANGE + '" stroke-width="4" fill="none"/>'); } }
  return s;
});
// 21 و22: عشر أشخاص: ستة جالهم نزيف، وأقل من واحد محتاج دكتور
function crowd(t, u, mode) {
  var s = "";
  for (var i = 0; i < 10; i++) {
    var cx = 110 + (i % 5) * 105, cy = 520 + Math.floor(i / 5) * 290, hit = i < 6 && (mode === 22 || u > 0.9 + i * 0.35), col = PUTTY;
    if (hit) col = "#e0a49a"; if (mode === 22 && i < 6) col = i === 0 ? "#9fc0d6" : "#b9c79a";
    s += figure(cx, cy, 0.85, t + i, col);
    if (hit && mode === 21) s += bdrop(cx + 12, cy - 118 + ((t * 40 + i * 13) % 20), 1);
    if (mode === 22 && i === 0) s += pbub(cx + 30, cy - 160, (u - 0.6) / 0.4, circle(0, 0, 22, "#fff", false, 2.4) + '<path d="M-10 0 h20 M0 -10 v20" stroke="#c0392b" stroke-width="6"/>');
    if (mode === 22 && i > 0 && i < 6) s += G(cx + 24, cy - 170, 0.5, check(0, 0, (u - 1.6 - i * 0.12) / 0.4));
  }
  return s;
}
shot(21, camMove([320, 600, 1.0], [320, 620, 1.04]), function (u, d, t) {
  var s = paper() + crowd(t, u, 21), n = counter(u, 0.9, 3.0, 0, 6);
  s += numBox(ar(n * 10) + "٪", 320, 280, (u - 0.5) / 0.4, 30);
  return s;
});
shot(22, camMove([320, 620, 1.04], [320, 600, 1.0]), function (u, d, t) {
  var s = paper() + crowd(t, u, 22);
  s += numBox("أقل من ١٠٪ ← دكتور", 320, 260, (u - 0.6) / 0.4, 24);
  s += tag("إيدك + ١٠ دقايق صبر", 320, 1000, (u - 3.0) / 0.4, OLIVE, 26);
  return s;
});
// 23: «ولو وصلت لحد هنا متنساش تدوس لايك وتابعنا»: كارت الصفحة، ولايك، والإيد بتدوس «متابعة»
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.0, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.0) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.1) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
