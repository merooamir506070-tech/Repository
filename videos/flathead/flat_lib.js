// ══ رسومات «ليه راس ابنك مسطّحة»: بيبي جديد (أفرول أخضر منقّط)، راس من فوق وعضم الجمجمة، راس من الجنب بتتفرد، وسرير من فوق ══
var RM = "#8db89a", RMD = "#6b9679", RML = "#a9ccb2", HRF = "#5b3b28", HRFL = "#80583d", MEMB = "#e79f8c", BONEB = "#fbf3df", LINEN = "#f3f1ea", SKD = "#e3a98a";
TEE = "#3f8f8a"; TEED = "#2f6f6b"; HAIRP = "#5b3b28";
function GG(x, y, s, inner, rot, sx) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + (rot || 0).toFixed(2) + ') scale(' + (s * (sx == null ? 1 : sx)).toFixed(4) + ' ' + s.toFixed(4) + ')">' + inner + '</g>'; }
function mp(A, B, k) { k = clamp(k); var b = B.match(/-?[\d.]+/g), i = 0; return A.replace(/-?[\d.]+/g, function (n) { return (+n + (+b[i++] - n) * k).toFixed(1); }); }
function PF(d, c, sw, ex) { return '<path d="' + d + '" fill="' + c + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 3 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function hat(d, k) { return '<path d="' + d + '" fill="url(#hatch)" opacity="' + (k || .28) + '"/>'; }
function noStroke(d, c, k) { return '<path d="' + d + '" fill="' + c + '" opacity="' + (k == null ? 1 : k) + '"/>'; }

// ── راس من فوق (المناخير لفوق). o: k تسطيح، skull، gap تباعد العضم، mold تراكب، brain، br مقاس المخ، red ضغط، long راس طويلة، ridge، fuse، glow فواصل، ideal دايرة منقطة
var TR0 = "M0 -186 C92 -186 152 -112 154 -14 C156 98 98 186 0 186 C-98 186 -156 98 -154 -14 C-152 -112 -92 -186 0 -186 Z";
var TF = "M0 -196 C100 -198 164 -124 158 -34 C156 32 84 126 8 174 C-104 198 -160 104 -156 -10 C-152 -112 -92 -194 0 -196 Z";
var TL_ = "M0 -232 C70 -232 112 -140 114 -14 C116 112 72 236 0 236 C-72 236 -116 112 -114 -14 C-112 -140 -70 -232 0 -232 Z";
function headTop(x, y, s, t, o) {
  o = o || {}; var D = o.long ? mp(TR0, TL_, o.long) : mp(TR0, TF, o.k || 0), g = "", lg = o.long || 0, ex = 154 - 40 * lg, ny = -186 - 46 * lg - 10 * (o.k || 0), sh = 12 * (o.k || 0);
  // ودان ومناخير
  g += E(-ex - 6, -26, 20, 36, SKINB, 3) + E(ex + 6, -26 - sh * 1.6, 20, 36, SKINB, 3) + P_("M" + (-ex - 12) + " -44 q-8 18 2 36 M" + (ex + 12) + " " + (-44 - sh * 1.6) + " q8 18 -2 36", "#b5765a", 3) + PF("M-24 " + (ny + 14) + " C-20 " + (ny - 30) + " 20 " + (ny - 30) + " 24 " + (ny + 14) + " Z", SKINB, 3);
  if (o.skull) {
    g += PF(D, MEMB, 3.2); var m = o.mold || 0, gp = o.gap || 0, inn = "";
    if (o.brain) inn += topBrain(t, (o.br || .9), o.k || 0, lg, o.bcol);
    if (o.glow > 0) inn += noStroke(D, "#ffd35a", o.glow * (.55 + .3 * Math.sin(t * 6)));
    if (o.solid) inn = PF(D, BONEB, 3) + hat(D, .25) + P_("M-150 -30 q12 -12 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 M0 -26 q-8 10 0 20 t0 20 t0 20 t0 20 t0 20 t0 20 M-110 158 q30 -46 110 -52 q80 6 110 52", "#cbb98f", 3);
    else var B = [["M-8 -260 V-86 C-22 -70 -36 -58 -52 -48 C-90 -38 -130 -44 -190 -40 V-260 Z", -.5, -.9], ["M8 -260 V-86 C22 -70 36 -58 52 -48 C90 -38 130 -44 190 -40 V-260 Z", .5, -.9], ["M-190 -26 C-130 -30 -90 -24 -50 -32 C-34 -22 -18 -8 -8 4 V104 C-50 120 -90 134 -112 190 H-190 Z", -1, .15], ["M190 -26 C130 -30 90 -24 50 -32 C34 -22 18 -8 8 4 V104 C50 120 90 134 112 190 H190 Z", 1, .15], ["M0 118 C44 132 84 150 100 196 V280 H-100 V196 C-84 150 -44 132 0 118 Z", 0, 1]];
    if (!o.solid) B.forEach(function (b, i) { var e = gp * 26 - m * 15, zz = "translate(" + f(b[1] * e) + " " + f(b[2] * e) + ")"; inn += op(o.bone == null ? 1 : o.bone, '<g transform="' + zz + '">' + PF(b[0], BONEB, 3) + hat(b[0], .22) + "</g>"); });
    if (o.fuse > 0) inn += '<path d="M0 -90 V' + f(lerp(-90, 122, o.fuse)) + '" stroke="' + BONEB + '" stroke-width="40"/><path d="M0 -90 q9 20 0 40 q-9 20 0 40 q9 20 0 40 q-9 20 0 40 q9 20 0 52" pathLength="1" stroke-dasharray="' + o.fuse.toFixed(3) + ' 1" stroke="#e8412f" stroke-width="11" fill="none" stroke-linecap="round" opacity="' + f(.75 + .25 * Math.sin(t * 7)) + '"/>';
    g += clipD(D, inn) + '<path d="' + D + '" fill="none" stroke="' + INK + '" stroke-width="3.6"/>';
  } else {
    g += PF(D, SKINB, 3.2); var H = "", i, a;
    H += PF("M-190 -60 C-150 -138 -90 -150 -46 -142 C-24 -152 24 -152 46 -142 C90 -150 150 -138 190 -60 V280 H-190 Z", HRF, 3);
    for (i = 0; i < 44; i++) { a = i / 44 * 6.283; var r0 = 26 + (i % 3) * 14, r1 = 96 + (i % 4) * 26, tw = .55; H += P_("M" + f(Math.cos(a) * r0) + " " + f(46 + Math.sin(a) * r0) + " Q" + f(Math.cos(a + tw * .4) * (r0 + r1) / 2) + " " + f(46 + Math.sin(a + tw * .4) * (r0 + r1) / 2) + " " + f(Math.cos(a + tw) * r1) + " " + f(46 + Math.sin(a + tw) * r1), i % 2 ? HRFL : "#472c1d", 3); }
    H += P_("M-10 46 a11 11 0 1 1 14 11 a22 22 0 0 1 -30 -16", HRFL, 4);
    g += clipD(D, H) + '<path d="' + D + '" fill="none" stroke="' + INK + '" stroke-width="3.6"/>';
    if (o.brain) g += op(o.brain, clipD(D, noStroke(D, "#fbe3d4") + topBrain(t, o.br || .86, o.k || 0, lg, o.bcol)) + '<path d="' + D + '" fill="none" stroke="' + INK + '" stroke-width="3.6"/>');
  }
  if (o.ideal > 0) g += '<path d="' + TR0 + '" pathLength="100" stroke-dasharray="2.2 1.6" fill="none" stroke="' + BLUE + '" stroke-width="7" opacity="' + f(o.ideal) + '"/>';
  if (o.flatLine > 0) g += P_("M" + f(lerp(158, -4, o.flatLine)) + " " + f(lerp(26, 188, o.flatLine)) + " L172 14", RED, 11);
  if (o.red > 0) g += glowC(96, 112, 92 + 7 * Math.sin(t * 6), "gR", o.red);
  return GG(x, y, s, g, o.rot);
}
function topBrain(t, s, k, lg, col) {
  var D = lg ? mp(TR0, TL_, lg) : mp(TR0, TF, k), g = PF(D, col || BRAIN, 3), Z = ["M-20 -150 C-60 -140 -50 -110 -90 -112", "M-24 -100 C-60 -84 -84 -100 -116 -70", "M-26 -50 C-60 -60 -70 -30 -124 -34", "M-24 0 C-60 -14 -80 20 -128 10", "M-26 50 C-60 36 -80 70 -120 56", "M-24 100 C-50 84 -70 116 -100 104", "M-20 146 C-40 134 -50 150 -66 146"];
  Z.forEach(function (z) { g += P_(z, "#b9726a", 6) + '<g transform="scale(-1 1)">' + P_(z, "#b9726a", 6) + '</g>'; });
  g += P_("M0 -184 q7 46 0 92 q-7 46 0 92 q7 46 0 92 q-5 40 0 90", INK, 5);
  return GG(0, 0, s, clipD(D, g) + '<path d="' + D + '" fill="none" stroke="' + INK + '" stroke-width="3.4"/>');
}

// ── راس من الجنب، وشها يمين، والصفر عند الرقبة. k: ضهر الراس مفرود
var HSF = "M-20 6 C-44 4 -60 -10 -60 -42 C-60 -78 -62 -120 -52 -150 C-36 -176 22 -164 40 -150 C66 -132 86 -104 80 -72 C80 -66 78 -62 80 -57 C87 -53 92 -46 88 -41 C86 -37 80 -37 78 -36 C84 -33 84 -27 79 -25 C84 -21 82 -15 76 -13 C80 -3 72 7 56 7 C40 9 26 6 14 8 Z";
var HSR = "M-20 6 C-44 2 -72 -18 -80 -62 C-84 -108 -58 -138 -28 -146 C4 -156 32 -148 50 -138 C74 -122 84 -100 80 -74 C80 -66 78 -62 80 -57 C87 -53 92 -46 88 -41 C86 -37 80 -37 78 -36 C84 -33 84 -27 79 -25 C84 -21 82 -15 76 -13 C80 -3 72 7 56 7 C40 9 26 6 14 8 Z";
function headS(t, k, m, o) {
  o = o || {}; var D = mp(HSR, HSF, k), g = PF(D, SKINB, 2.4) + hat(D, .2);
  g += clipD(D, PF("M-120 -200 H70 C78 -170 78 -140 72 -120 C54 -128 34 -122 20 -108 C-4 -112 -22 -98 -26 -72 C-30 -52 -40 -34 -58 -24 L-120 -20 Z", HRF, 2) + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return P_("M" + (-24 + i * 14) + " " + (-104 - i * 2) + " C" + (-40 + i * 10) + " " + (-118 - i * 4) + " " + (-52 + i * 8) + " " + (-136) + " " + (-50 + i * 14) + " -160", HRFL, 2); }).join("") + [0, 1, 2, 3].map(function (i) { return P_("M-34 " + (-86 + i * 15) + " C-50 " + (-86 + i * 13) + " -64 " + (-80 + i * 13) + " -80 " + (-70 + i * 12), HRFL, 2); }).join("")) + '<path d="' + D + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
  g += PF("M-14 -44 C-22 -62 4 -70 8 -50 C10 -38 0 -26 -8 -28 C-12 -30 -10 -38 -14 -44 Z", SKINB, 2) + P_("M-6 -50 q8 -2 6 10", "#b5765a", 1.8);
  if (m === "sleep") g += P_("M46 -52 q9 8 19 0 M49 -47 l-3 4 M56 -45 v5 M63 -48 l3 4", INK, 2.6); else if (m === "happy") g += P_("M46 -48 q9 -11 19 0", INK, 3);
  else g += E(55, -51, 9.5, 10.5, "#fff", 1.8) + circle(58, -50, 6.2, "#4a3020", false, 0) + circle(60.5, -53, 2.2, "#fff", false, 0) + P_("M45 -58 Q54 -66 66 -57", INK, 2.4);
  g += P_("M43 -72 q12 -8 24 -2", HRFL, 3.2) + '<ellipse cx="43" cy="-28" rx="13" ry="9" fill="#ef7f6c" opacity=".45"/>';
  g += m === "happy" ? PF("M54 -27 C62 -22 72 -24 79 -27 C80 -14 72 -7 64 -9 C58 -11 54 -18 54 -27 Z", "#8a3a34", 1.8) : P_(m === "worry" ? "M62 -16 q8 -8 16 -4" : "M62 -22 q8 5 16 0", INK, 2.4);
  return g;
}
// طرف مدوّر للبيبي (كم أو رجل)
function lmb(P, w, col) { var d = smooth(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 5.6) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
function fist(x, y, r, col) { return circle(x, y, r, col || SKINB, false, 2.6) + P_("M" + f(x - r * .1) + " " + f(y - r * .5) + " q" + f(r * .6) + " " + f(r * .2) + " " + f(r * .4) + " " + f(r * .9), "#b5765a", 2); }
function footB(x, y, s, rot) { return GG(x, y, s, PF("M-16 -14 C2 -20 30 -14 38 2 C42 14 28 18 -6 17 C-20 14 -22 -6 -16 -14 Z", SKINB, 2.6) + P_("M31 -3 v7 M25 -6 v7", INK, 1.6), rot); }
function dotsR(D) { var s = ""; for (var i = 0; i < 60; i++) s += '<circle cx="' + (-150 + (i % 10) * 34 + (Math.floor(i / 10) % 2) * 17) + '" cy="' + (-170 + Math.floor(i / 10) * 40) + '" r="5" fill="#f4f8ee"/>'; return clipD(D, s); }

// ── بيبي قاعد من الجنب (وشه يمين). الصفر على الأرض تحت الحوض. راسه ~ ربع الطول
function sitS(x, y, s, t, o) {
  o = o || {}; var b = Math.sin(t * 2.2) * 2, D = "M-54 -190 C-84 -150 -92 -50 -74 -4 C-40 18 40 16 62 -8 C72 -60 58 -150 34 -190 C10 -206 -34 -206 -54 -190 Z", w = o.wave ? Math.sin(t * 7) * 10 : 0, h = o.hand || [104, -92 + w], g = "";
  g += '<ellipse cx="50" cy="16" rx="190" ry="20" fill="' + INK + '" opacity=".2"/>';
  g += lmb([[24, -26], [96, -46], [150, -16]], 46, RMD) + footB(166, -22, 1, -62) + lmb([[16, -168 + b], [60, -120 + b], [h[0] - 14, h[1] - 14]], 32, RMD) + fist(h[0] - 6, h[1] - 14, 16, "#e3b08f");
  g += R(-24, -222 + b, 44, 44, SKINB, 2.6) + PF(D, RM, 3) + dotsR(D) + hat(D, .3) + P_("M-46 -190 Q-8 -170 30 -190", "#f8f5ea", 9);
  g += lmb([[-20, -24], [70, -34], [128, 0]], 50, RM) + footB(146, -4, 1.05, -66);
  g += lmb([[-14, -164 + b], [22, -108 + b], [h[0], h[1]]], 34, RM) + fist(h[0] + 12, h[1], 17);
  return GG(x, y, s, g + GG(-4, -204 + b, 1.12, headS(t, o.k || 0, o.m, o), (o.tilt || 0) + Math.sin(t * 1.7) * 1.4), 0, o.flip ? -1 : 1);
}
// ── بيبي نايم على ضهره من الجنب: الراس شمال ووشه لفوق. الصفر عند مرتبة تحت نص الجسم
function lieS(x, y, s, t, o) {
  o = o || {}; var b = 5 * Math.sin(t * 2), hb = lerp(80, 60, o.k || 0), D = "M-6 -88 C40 -" + f(112 + b) + " 150 -" + f(110 + b) + " 206 -76 C226 -50 222 -12 200 -4 H-2 C-24 -20 -26 -70 -6 -88 Z", g = "";
  g += lmb([[186, -46], [262, -96], [312, -30]], 48, RMD) + footB(322, -24, 1, -88) + R(-40, -76, 50, 60, SKINB, 0) + PF(D, RM, 3) + GG(150, 20, 1, "", 0) + clipD(D, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(function (i) { return '<circle cx="' + (10 + (i % 7) * 34) + '" cy="' + (-78 + Math.floor(i / 7) * 40 + (i % 2) * 16) + '" r="5" fill="#f4f8ee"/>'; }).join("")) + hat(D, .3);
  g += lmb([[176, -36], [250, -66], [300, -14]], 50, RM) + footB(312, -12, 1.05, -88) + lmb([[26, -76], [58, -34], [6 + 3 * Math.sin(t * 2), -26]], 32, RM) + fist(-8, -30, 16);
  return GG(x, y, s, GG(-20, -hb * 1.12, 1.12, headS(t, o.k || 0, o.m || "sleep"), -90) + g);
}
// ── وقت البطن من الجنب (وشه يمين). lift 0..1
function tumS(x, y, s, t, o) {
  o = o || {}; var l = o.lift == null ? 1 : o.lift, n = [lerp(96, 88, l), lerp(-44, -96, l)], D = "M-150 -66 C-120 -100 -40 -" + f(80 + 14 * l) + " 40 -" + f(84 + 34 * l) + " C80 -" + f(96 + 40 * l) + " 118 -" + f(70 + 40 * l) + " 112 -" + f(36 + 30 * l) + " C104 -14 40 -6 -10 -4 H-130 C-166 -10 -170 -46 -150 -66 Z", kk = Math.sin(t * 5) * 14, g = "";
  g += '<ellipse cx="-10" cy="4" rx="250" ry="16" fill="' + INK + '" opacity=".2"/>' + lmb([[-130, -40], [-200, -34], [-252, -36 - 20 - kk]], 44, RMD) + footB(-258, -66 - kk, .95, 190);
  g += lmb([[84, -70 - 16 * l], [120, -22], [170, -14]], 32, RMD) + fist(182, -14, 16, "#e3b08f") + PF(D, RM, 3) + GG(-20, 20, 1, "") + clipD(D, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17].map(function (i) { return '<circle cx="' + (-140 + (i % 9) * 32) + '" cy="' + (-76 + Math.floor(i / 9) * 42 + (i % 2) * 14) + '" r="5" fill="#f4f8ee"/>'; }).join("")) + hat(D, .3);
  g += lmb([[-120, -34], [-190, -18], [-246, -22]], 48, RM) + footB(-262, -20, 1, 176);
  g += GG(n[0], n[1], 1.12, headS(t, o.k || 0, o.m || "happy"), lerp(18, -6, l) + 3 * Math.sin(t * 2.2)) + lmb([[62, -62 - 18 * l], [88, -20], [144, -10]], 34, RM) + fist(158, -10, 17);
  return GG(x, y, s, g, 0, o.flip ? -1 : 1);
}

// ── وش من قدام. turn -1..1، m: sleep/happy/worry/calm. الصفر عند نص الوش
var FC = "M0 -132 C74 -132 118 -84 116 -20 C120 2 124 22 116 46 C104 92 58 118 0 118 C-58 118 -104 92 -116 46 C-124 22 -120 2 -116 -20 C-118 -84 -74 -132 0 -132 Z";
function faceF(t, o) {
  o = o || {}; var q = o.turn || 0, dx = q * 52, g = "", m = o.m, bl = o.blink == null ? wrap(t, 0, 3.4) < .13 : o.blink, e = [-1, 1];
  var ear = function (z) { var X = z * 120 + (z * q < 0 ? q * 62 : 0), w = 20 + (z * q < 0 ? 5 * Math.abs(q) : 0); return E(X, 18, w, 28, SKINB, 3) + P_("M" + f(X + z * 4) + " 6 q" + z * 10 + " 12 " + -z * 2 + " 24", "#b5765a", 3); };
  e.forEach(function (z) { if (z * q > -.12 && z * q < .4) g += ear(z); });
  g += PF(FC, SKINB, 3.2) + clipD(FC, '<ellipse cx="' + f(dx) + '" cy="150" rx="150" ry="60" fill="#e3a282" opacity=".4"/>');
  g += clipD(FC, PF("M-160 -180 H160 V" + f(-20 - q * 0) + " C" + f(110 + dx) + " -50 " + f(80 + dx) + " -84 " + f(30 + dx) + " -88 C" + f(10 + dx) + " -78 " + f(-10 + dx) + " -78 " + f(-28 + dx) + " -90 C" + f(-80 + dx) + " -84 " + f(-108 + dx * .8) + " -50 -160 -16 Z", HRF, 3) + [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map(function (i) { return P_("M" + f(i * 17 + dx * .8) + " " + (-92 + Math.abs(i) * 5) + " Q" + f(i * 15 + dx * .5) + " -116 " + f(i * 9) + " -134", HRFL, 3); }).join(""));
  g += '<path d="' + FC + '" fill="none" stroke="' + INK + '" stroke-width="3.4"/>';
  e.forEach(function (z) { if (z * q <= -.12) g += ear(z); });
  var g0 = g; g = "";
  e.forEach(function (z) {
    var X = z * 48 * (1 - .18 * Math.abs(q)) + dx, w = 1 - .22 * Math.max(0, z * q);
    g += '<ellipse cx="' + f(X + z * 22) + '" cy="58" rx="' + f(23 * w) + '" ry="16" fill="#ef7f6c" opacity=".42"/>' + P_("M" + f(X - 15 * w) + " " + (m === "worry" ? (z < 0 ? -28 : -40) : -36) + (m === "worry" ? " q" + f(15 * w) + " -8 " + f(30 * w) + " " + (z < 0 ? -12 : 12) : " q" + f(15 * w) + " -9 " + f(30 * w) + " 0"), HRFL, 5);
    if (m === "sleep" || bl) g += P_("M" + f(X - 20 * w) + " 14 q" + f(20 * w) + " 13 " + f(40 * w) + " 0", INK, 4.6) + P_("M" + f(X - 14 * w) + " 22 l-3 6 M" + f(X) + " 24 v7 M" + f(X + 14 * w) + " 22 l3 6", INK, 2.6);
    else if (m === "happy") g += P_("M" + f(X - 19 * w) + " 18 q" + f(19 * w) + " -24 " + f(38 * w) + " 0", INK, 5);
    else g += E(X, 12, 21 * w, 25, "#fff", 2.8) + circle(X + (o.lx || 0) + q * 4, 14 + (o.ly || 0), 15.5, "#4a2c1a", false, 0) + circle(X + 6 + (o.lx || 0) + q * 4, 7 + (o.ly || 0), 5.4, "#fff", false, 0) + P_("M" + f(X - 23 * w) + " -4 Q" + f(X) + " -24 " + f(X + 23 * w) + " -4", INK, 4.4);
  });
  g += P_("M" + f(-8 + dx * 1.15) + " 46 q9 8 17 0", "#a9614a", 3.8);
  g += m === "happy" ? PF("M" + f(-22 + dx) + " 66 Q" + f(dx) + " 74 " + f(22 + dx) + " 66 C" + f(22 + dx) + " 96 " + f(-22 + dx) + " 96 " + f(-22 + dx) + " 66 Z", "#8a3a34", 2.8) + P_("M" + f(-10 + dx) + " 84 q10 -7 20 0", "#ea8f88", 6) : P_(m === "worry" ? "M" + f(-19 + dx) + " 82 q19 -17 38 0" : "M" + f(-15 + dx) + " 74 q15 " + (m === "sleep" ? 5 : 11) + " 30 0", INK, 4);
  return g0 + clipD(FC, g);
}
// ── بيبي من فوق على ضهره أو بطنه (الراس لفوق). الصفر عند الرقبة
function topB(x, y, s, t, o) {
  o = o || {}; var b = 1 + .018 * Math.sin(t * 2), w = Math.sin(t * 2) * 3, g = "", D = "M-62 8 C-92 60 -96 150 -78 206 C-40 238 40 238 78 206 C96 150 92 60 62 8 C30 -8 -30 -8 -62 8 Z", back = o.back;
  g += [-1, 1].map(function (z) { return lmb([[z * 46, 196], [z * 112, 236], [z * 78, 306 + z * w]], 56, z < 0 ? RM : RMD) + GG(z * 70, 330 + z * w, 1, PF("M-19 -16 C-22 8 -16 30 0 32 C16 30 22 8 19 -16 Z", SKINB, 2.6) + P_("M-9 22 v7 M0 24 v7 M9 22 v7", INK, 1.8), z * -14); }).join("");
  g += [-1, 1].map(function (z) { return lmb([[z * 54, 30], [z * 122, 34], [z * 134, -34 + z * w]], 42, RM) + fist(z * 136, -62 + z * w, 21); }).join("");
  g += R(-26, -20, 52, 40, SKINB, 2.6) + GG(0, 0, 1, PF(D, RM, 3.2) + clipD(D, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29].map(function (i) { return '<circle cx="' + (-88 + (i % 6) * 36 + (Math.floor(i / 6) % 2) * 16) + '" cy="' + (24 + Math.floor(i / 6) * 42) + '" r="5.4" fill="#f4f8ee"/>'; }).join("")) + hat(D, .3) + (back ? "" : P_("M0 14 V200", RMD, 3) + [40, 84, 128, 172].map(function (y) { return circle(0, y, 6.5, "#f8f5ea", false, 2); }).join("")), 0, b);
  if (back) g += GG(o.side > 0 ? -34 : 34, -14, 1.36, headS(t, 0, o.m || "sleep"), o.side > 0 ? 6 : -6, o.side > 0 ? 1 : -1); else g += P_("M-40 4 Q0 26 40 4", "#f8f5ea", 10) + GG(0, -104, .96, faceF(t, o), o.tilt || 0);
  return GG(x, y, s, g, o.rot || 0);
}
// ── السرير من فوق: مستطيل بأعمدة، والمرتبة فاضية
function cribTop(t, o) {
  o = o || {}; var s = '<rect x="-600" y="-600" width="1840" height="2300" fill="#d9c4a0"/>'; for (var i = 0; i < 12; i++) s += line(-600, -20 + i * 100, 1240, -20 + i * 100, "#b99c70", 2.4);
  s += R(72, 60, 520, 960, INK, 0, 22, ' opacity=".25"') + R(60, 40, 520, 960, WOOD, 4, 22) + R(92, 72, 456, 896, "#dfe8ea", 3, 10) + R(104, 84, 432, 872, LINEN, 2.4, 26);
  for (i = 0; i < 40; i++) s += circle(136 + (i % 5) * 84 + (Math.floor(i / 5) % 2) * 34, 128 + Math.floor(i / 5) * 112, 7, "#c5dbe2", false, 0);
  s += P_("M118 " + 930 + " q200 24 404 0 M118 110 q200 -14 404 0", "#cfd6d4", 3);
  for (i = 0; i < 9; i++) s += circle(76, 90 + i * 106, 11, "#e7c795", false, 2.6) + circle(564, 90 + i * 106, 11, "#e7c795", false, 2.6);
  return glowDefs() + s;
}
// لعبة دوارة / شخشيخة
function rattle(x, y, s, t) { return GG(x, y, s, R(-7, 10, 14, 86, "#e2b23c", 2.8, 7) + circle(0, 104, 17, "#d8605a", false, 2.8) + circle(0, -20, 42, "#5b9fc4", true, 3) + P_("M-40 -20 Q0 0 40 -20", "#f8f2e4", 7) + star(0, -36, 13, "#ffe27a", 0), 14 * Math.sin(t * 9)); }
function doorS(x, y, s, k) { return GG(x, y, s, R(-60, -110, 120, 220, "#a8794a", 3.4, 4) + R(-44, -92, 88, 80, "#c49460", 2.4, 3) + R(-44, 6, 88, 84, "#c49460", 2.4, 3) + circle(40, 0, 7, "#e2b23c", false, 2.2)); }
// كروت صح وغلط صغيرة
function okC(x, y, r, k) { return pbub(x, y, k, circle(0, 0, r, "#4a9a55", false, 3.6) + P_("M" + -r * .45 + " " + r * .04 + " L" + -r * .12 + " " + r * .38 + " L" + r * .48 + " " + -r * .34, "#fff", r * .22)); }
// الأم من قدام (استايل ٢) لحد الوسط، شايلة البيبي على صدرها
function momCarry(x, y, s, t) {
  var b = 6 * Math.sin(t * 2.4), sv = armF; armF = function () { return ""; }; var bd = bodyF(t, { sm: 1, gy: 4 }); armF = sv;
  return BDEFS + GG(x, y, s, bd + GG(-24, 660 + b, 1.62, topBackHold(t), 4) + armF(-1, [-400, 900], [-70, 1000 + b]) + armF(1, [390, 830], [40, 800 + b]));
}
function topBackHold(t) {
  var D = "M-62 8 C-92 60 -90 140 -72 190 C-40 216 40 216 72 190 C90 140 92 60 62 8 C30 -8 -30 -8 -62 8 Z", H = "M0 -196 C62 -196 100 -154 98 -98 C98 -44 58 -12 0 -12 C-58 -12 -98 -44 -98 -98 C-100 -154 -62 -196 0 -196 Z", g = "";
  g += [-1, 1].map(function (z) { return lmb([[z * 40, 178], [z * 84, 214], [z * 62, 262]], 50, z < 0 ? RM : RMD) + GG(z * 60, 282 + Math.sin(t * 4 + z) * 4, .9, PF("M-19 -16 C-22 8 -16 30 0 32 C16 30 22 8 19 -16 Z", SKINB, 2.6), z * 8); }).join("") + lmb([[-50, 30], [-104, 22], [-112, -30]], 38, RM) + fist(-112, -50, 18) + lmb([[50, 30], [104, 22], [112, -30]], 38, RM) + fist(112, -50, 18);
  g += PF(D, RM, 3) + clipD(D, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23].map(function (i) { return '<circle cx="' + (-88 + (i % 6) * 36 + (Math.floor(i / 6) % 2) * 16) + '" cy="' + (24 + Math.floor(i / 6) * 42) + '" r="5.4" fill="#f4f8ee"/>'; }).join("")) + hat(D, .3) + R(-24, -26, 48, 34, SKINB, 0);
  g += E(-101, -92, 16, 24, SKINB, 2.8) + E(101, -92, 16, 24, SKINB, 2.8) + PF(H, HRF, 3) + clipD(H, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17].map(function (i) { var a = i / 18 * 6.283; return P_("M" + f(Math.cos(a) * 16) + " " + f(-110 + Math.sin(a) * 16) + " Q" + f(Math.cos(a + .3) * 46) + " " + f(-110 + Math.sin(a + .3) * 46) + " " + f(Math.cos(a + .6) * 82) + " " + f(-110 + Math.sin(a + .6) * 82), HRFL, 3); }).join(""));
  return g;
}
var mama_ = mama; mama = function (x, y, s, t, o) { return mama_(x, y, s, t, o).replace(line(24, -388, 34, -392, INK, 2), P_("M17 -394 q8 -7 17 -1", HAIRS, 2.6)); };
