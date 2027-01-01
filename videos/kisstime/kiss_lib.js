// ══ رسومات فيديو مدة البوسة: الزوجين من الجنب pair()، الحضن hugB()، ساعة الإيقاف sw()، المخ brainK()، قطاع الراس secK()، البكتيريا bug() ══
var TEA = "#3f8288", TEAD = "#2c6066", TEAL_ = "#69a8ac", ROS = "#cf7f86", ROSD = "#ad6068", HM = "#4a2f22", HML = "#7a5640", PINK = "#e0607c", LIPK = "#cf6a6c";
function GB(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + (+s).toFixed(4) + ')">' + inner + '</g>'; }
function bgK(c, c2) { return plainW(c) + '<circle cx="320" cy="570" r="420" fill="' + c2 + '"/>'; }
function hrt(x, y, s, c, rot) { return GB(x, y, s, shape("M0 92 C-40 62 -104 18 -104 -36 C-104 -82 -68 -100 -44 -100 C-20 -100 -6 -84 0 -66 C6 -84 20 -100 44 -100 C68 -100 104 -82 104 -36 C104 18 40 62 0 92 Z", c || "#d8392e", false, 5) + P_("M-74 -40 C-74 -62 -60 -72 -44 -74", "#fff", 10, ' opacity=".7"'), rot); }
function hearts(x, y, t, n, w, h, k) { var g = "", i; for (i = 0; i < n; i++) { var p = wrap(t * 0.5 + i / n, 0, 1); g += op(k * Math.sin(p * 3.14), hrt(x + (hash(i) - 0.5) * w + 14 * Math.sin(t * 2 + i), y - p * h, 0.16 + 0.14 * hash(i + 7), i % 2 ? "#e0607c" : "#d8392e", 14 * Math.sin(t * 2 + i))); } return g; }

// ── وش من الجنب باصص يمين. الشفايف عند (174,142). o: w ست، shut، smile، sec قطاع ──
var HDP = "M118 -150 C150 -112 154 -72 148 -42 C142 -28 142 -16 146 -6 C158 20 188 50 198 66 C204 82 188 92 168 93 C160 95 158 101 160 108 C166 114 178 120 176 132 C174 138 166 140 158 142 C168 146 175 155 169 166 C163 174 153 175 151 183 C153 200 160 218 145 238 C126 260 90 260 60 255 C34 252 18 266 14 292 L16 420 L-126 420 L-122 250 C-156 160 -172 60 -152 -60 C-120 -190 60 -222 118 -150 Z";
function profK(x, y, s, t, o) {
  o = o || {}; var w = o.w, g = "", bl = o.shut || wrap(t + (w ? 1.3 : 0), 0, 3.4) < 0.12, sw = 5 * Math.sin(t * 1.5);
  if (w) g += shape("M60 -220 C-60 -262 -200 -200 -204 -40 C-212 140 " + f(-226 + sw) + " 340 " + f(-214 + sw) + " 560 L" + f(-10 + sw) + " 560 C-30 400 0 250 -10 120 Z", "#2b1d16", true, 4.4);
  g += shape("M-118 330 C-220 372 -306 440 -322 640 L-330 1400 H236 L214 640 C204 490 130 404 14 352 Z", w ? ROS : TEA, true, 4.4);
  g += shape(HDP, SK1, false, 4.4) + clipD(HDP, '<path d="M-130 200 C-60 300 60 250 120 262 L30 300 L20 430 H-130 Z" fill="' + SK2 + '" opacity=".65"/>' + (w ? '<ellipse cx="86" cy="98" rx="40" ry="26" fill="#ee8f7c" opacity=".42"/>' : '<path d="M-6 40 C8 70 22 104 58 124 C88 140 104 116 130 104 C146 98 164 98 172 110 L190 250 C130 290 70 276 20 262 C0 220 -10 130 -6 40 Z" fill="' + HM + '" opacity=".3"/>'));
  g += shape(w ? "M-120 346 C-60 400 0 400 18 352 L40 372 C10 440 -90 440 -150 366 Z" : "M-126 340 C-70 396 0 396 18 346 L34 364 C6 430 -96 430 -150 362 Z", w ? ROSD : TEAD, false, 4);
  // ودن وشعر
  if (!w) {
    g += shape("M-40 12 C-62 -14 -14 -36 -2 0 C6 28 -8 62 -26 62 C-40 62 -36 36 -40 12 Z", SK1, false, 4) + P_("M-26 2 q16 4 8 34", SK3, 4);
    var C = [[100, -158, 34], [56, -194, 44], [0, -210, 48], [-58, -198, 48], [-110, -166, 48], [-148, -118, 46], [-166, -62, 42], [-166, -6, 38], [-152, 44, 32], [-132, 84, 26], [60, -142, 34], [10, -148, 44], [-50, -130, 50], [-104, -84, 52], [-116, -24, 44], [-102, 32, 34], [-22, -92, 34], [-60, -50, 36], [-78, 2, 24], [4, -50, 17]];
    C.forEach(function (c) { g += circle(c[0], c[1], c[2] + 2.4, INK, false, 0); }); C.forEach(function (c) { g += circle(c[0], c[1], c[2] - 2, HM, false, 0); }); C.forEach(function (c) { if (c[2] > 30) g += P_("M" + f(c[0] - c[2] * 0.45) + " " + (c[1] + 4) + " a" + f(c[2] * 0.45) + " " + f(c[2] * 0.45) + " 0 1 1 " + f(c[2] * 0.7) + " " + f(c[2] * 0.3), HML, 5); });
  } else {
    g += shape("M122 -142 C112 -226 0 -262 -90 -226 C-180 -186 -206 -60 -204 60 C-204 200 " + f(-216 + sw) + " 360 " + f(-204 + sw) + " 540 C-170 556 -110 556 " + f(-84 + sw) + " 540 C-104 400 -66 250 -62 150 C-50 60 -30 20 10 -30 C50 -76 96 -104 122 -142 Z", "#2b1d16", true, 4.4) + P_("M70 -196 C-30 -210 -120 -150 -138 -20 C-152 120 " + f(-156 + sw) + " 300 " + f(-148 + sw) + " 500 M96 -160 C10 -130 -70 -70 -86 60 C-98 200 " + f(-116 + sw) + " 340 " + f(-112 + sw) + " 480", "#6a4a38", 6);
    g += circle(-28, 92, 12, "#f8f3e6", false, 3);
  }
  // عين وحاجب وشفايف
  if (bl) g += P_("M78 -4 q24 20 50 2", INK, 7) + (w ? P_("M84 6 l-8 12 M100 12 l-4 14 M116 8 l2 13", INK, 4) : "");
  else g += shape("M82 2 C92 -24 122 -26 134 -10 C134 6 130 14 122 16 C106 18 92 14 82 2 Z", "#fff", false, 3.4) + circle(122, -2, 11, "#5a3a22", false, 2) + circle(124, -2, 5.4, "#120b08", false, 0) + circle(127, -6, 3, "#fff", false, 0) + P_("M78 0 C90 -30 122 -32 138 -12", INK, 7) + (w ? P_("M130 -20 l12 -12 M118 -26 l8 -14", INK, 4) : "");
  g += P_("M72 -48 C92 -66 122 -62 142 -48", w ? "#4a3226" : HM, w ? 9 : 14) + P_("M170 90 q-14 -2 -12 -14", SK3, 4);
  g += shape("M161 111 C168 115 179 122 176 132 C173 139 164 140 156 142 L132 " + (o.smile ? 134 : 143) + " C142 130 152 116 161 111 Z", w ? LIPK : "#c98272", false, 3) + shape("M132 " + (o.smile ? 134 : 143) + " L156 142 C168 146 175 155 169 166 C158 172 142 160 132 " + (o.smile ? 134 : 143) + " Z", w ? "#dc8081" : "#d99582", false, 3);
  return GB(x, y, s, g + (o.over || ""));
}
// الزوجين قصاد بعض: g المسافة بين الشفايف. المركز (x,y) نقطة التلامس
function pair(x, y, s, gap, t, o) {
  o = o || {}; var r = o.rot || 0, A = function (w, d) { return '<g transform="translate(' + f(x - d * gap / 2) + ' ' + f(y) + ') scale(' + d + ' 1) rotate(' + f(r) + ')">' + profK(-176 * s, -142 * s, s, t, { w: w, shut: o.shut, smile: o.smile }) + '</g>'; };
  return A(0, 1) + A(1, -1);
}
// الراجل من قدام (نفس الراجل)
function manT(x, y, s, t, o) { return GB(x, y, s, manK(0, 0, 1, t, o || {}).split(KNITD).join(TEAD).split(KNIT).join(TEA).split(CURLH).join(HM).split(CURLL).join(HML)); }
// باحث كبير: من غير سماعة، وجاكيت بلون
function expert(x, y, s, t, o) { o = o || {}; o.doc = 1; var g = manK(0, 0, 1, t, o); g = g.replace(P_("M-90 240 C-110 420 -40 470 -50 540 M92 240 C120 380 90 420 96 470", "#3d4a5c", 8), "").replace(circle(96, 486, 17, "#b9c3ca", false, 3), ""); if (o.coat !== 1) g = g.replace('fill="#f6f3ea"', 'fill="#8a6b4c"').replace('fill="#6fa3a8"', 'fill="#e8dcc0"'); return GB(x, y, s, g); }

// ── كف بصوابع: المعصم عند (0,0) والصوابع على +x ──
function palmK(c) { return shape("M-30 -40 C10 -52 60 -54 84 -50 C130 -52 176 -48 178 -34 C180 -24 170 -18 160 -18 C178 -16 188 -8 186 2 C184 12 172 14 164 13 C174 18 180 26 174 36 C168 44 154 42 148 40 C152 50 146 60 134 60 C90 62 30 54 -30 42 Z", c || SK1, false, 4.4) + P_("M96 -20 H160 M98 12 H164 M94 40 H148", SK3, 4.4) + shape("M0 -38 C20 -78 58 -96 74 -86 C84 -74 62 -54 56 -36", c || SK1, false, 4.4); }
function sleeve(P, w, c, cd) { var d = "M" + P[0][0] + " " + P[0][1] + " Q" + P[1][0] + " " + P[1][1] + " " + P[2][0] + " " + P[2][1]; return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (w + 9) + '" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="url(#hatch)" stroke-width="' + w + '" stroke-linecap="round"/>'; }
// ── الحضن: الست وشها باين فوق كتف الراجل، وهو ضهره لينا (المركز 0,0، العرض ±300) ──
function hugB(x, y, s, t, o) {
  o = o || {}; var b = 4 * Math.sin(t * 2.2), g = "";
  g += GB(112, -110 + b * 0.5, 0.82, wF(0, 0, 1, t, { lid: o.lid == null ? 0.95 : o.lid, c: o.c == null ? -66 : o.c }), -7);
  // جسم الراجل من ورا
  g += shape("M-150 84 C-250 110 -330 180 -338 330 L-330 900 H190 L196 330 C190 230 150 150 50 110 C10 96 -10 90 -20 70 Z", TEA, true, 4.6) + P_("M-210 420 C-214 560 -212 700 -212 900 M90 420 C96 560 92 700 92 900 M-62 190 V700", TEAD, 5);
  g += shape("M-136 40 L-146 112 C-100 146 -30 140 8 104 L0 20 Z", SK2, false, 4.4) + P_("M-150 110 C-100 150 -24 142 14 104", INK, 27) + P_("M-150 110 C-100 150 -24 142 14 104", TEAD, 19);
  g += shape("M-206 -60 C-236 -84 -232 -14 -206 2 Z", SK1, false, 4) + shape("M64 -60 C94 -84 90 -14 64 2 Z", SK1, false, 4);
  var C = [[-70, -236, 54], [-130, -216, 52], [-176, -166, 50], [-196, -106, 42], [-190, -50, 38], [-166, 0, 36], [-10, -222, 52], [34, -176, 50], [54, -112, 42], [48, -52, 38], [24, 0, 36], [-122, 30, 34], [-70, 38, 36], [-20, 30, 34], [-70, -170, 64], [-130, -110, 62], [-10, -110, 62], [-70, -40, 72], [-120, -30, 50], [-20, -30, 50]];
  C.forEach(function (c) { g += circle(c[0], c[1], c[2] + 2.4, INK, false, 0); }); C.forEach(function (c) { g += circle(c[0], c[1], c[2] - 2, HM, false, 0); }); C.forEach(function (c) { g += P_("M" + f(c[0] - c[2] * 0.45) + " " + (c[1] + 4) + " a" + f(c[2] * 0.45) + " " + f(c[2] * 0.45) + " 0 1 1 " + f(c[2] * 0.7) + " " + f(c[2] * 0.3), HML, 5); });
  // دراعات الست حوالين ضهره
  var k = o.loose ? 30 * o.loose : 0;
  // إيد من ناحية الشمال (من تحت باطه) وإيد من ناحية اليمين (فوق كتفه)
  g += sleeve([[-372, 440], [-320, 470], [-196 - k, 424 + b]], 90, ROS) + GB(-190 - k, 424 + b, 1, '<g transform="scale(1 1)">' + palmK() + '</g>', -10);
  g += sleeve([[262, 200], [220 + k, 290], [84 + k, 256 - b]], 90, ROS) + GB(76 + k, 254 - b, 1, '<g transform="scale(-1 1)">' + palmK() + '</g>', 10);
  return GB(x, y, s, g);
}
// ── إيدين ماسكين بعض ──
function clasp(x, y, s, t) { var b = 4 * Math.sin(t * 2); return GB(x, y + b, s, sleeve([[-460, 130], [-300, 70], [-170, 22]], 128, TEA) + GB(-118, 8, 1.25, palmK(SK2), 6) + sleeve([[460, 130], [300, 60], [170, 4]], 118, ROS) + '<g transform="scale(-1 1)">' + GB(-118, -18, 1.25, palmK(), 12) + '</g>'); }

// ── ساعة الإيقاف: o.n رقم، o.f لفة العقرب، o.mood وش (sad/shock/happy) ──
function sw(x, y, s, t, o) {
  o = o || {}; var g = P_("M0 -176 V-140", INK, 30) + R(-34, -212, 68, 44, "#c4532c", 5, 10) + GB(0, 0, 1, R(-20, -190, 40, 34, "#8b99a3", 5, 6), 42) + circle(0, 0, 150, "#8fa3ad", false, 6) + circle(0, 0, 122, "#fdf9ee", false, 5), i, m = o.mood;
  for (i = 0; i < 12; i++) { var a = i / 12 * 6.283; g += line(Math.sin(a) * 104, -Math.cos(a) * 104, Math.sin(a) * (i % 3 ? 112 : 92), -Math.cos(a) * (i % 3 ? 112 : 92), INK, 5); }
  if (o.f != null) { var q = o.f * 6.283; g += '<path d="M0 0 L0 -100 A100 100 0 ' + (o.f % 1 > 0.5 ? 1 : 0) + ' 1 ' + f(Math.sin(q) * 100) + ' ' + f(-Math.cos(q) * 100) + ' Z" fill="#e0607c" opacity=".35"/>'; if (!m) g += line(0, 0, Math.sin(q) * 96, -Math.cos(q) * 96, RED_, 7); }
  if (m) { var sh = m === "shock"; [-1, 1].forEach(function (d) { g += E(d * 38, -18, sh ? 30 : 25, sh ? 34 : 29, "#fff", 4.4) + circle(d * 38 + (o.gx || 0), -14 + (m === "sad" ? 8 : 0), 12, INK, false, 0) + circle(d * 38 + 4 + (o.gx || 0), -19 + (m === "sad" ? 8 : 0), 4, "#fff", false, 0) + P_("M" + d * 16 + " " + (m === "sad" ? -66 : -56) + " L" + d * 66 + " " + (m === "sad" ? -50 : sh ? -68 : -62), INK, 8); }); g += m === "sad" ? P_("M-28 58 Q0 32 28 58", INK, 8) + P_("M62 14 q-10 20 0 28 q12 -8 0 -28", "#5aa9d6", 8) : sh ? E(0, 50, 15, 20, "#7a2424", 4) : P_("M-32 36 Q0 68 32 36", INK, 8); }
  else if (o.n != null) g += circle(0, 0, 60, "#fdf9ee", false, 4.4) + T(ar(o.n), 0, 30, 84, INK, 900);
  return GB(x, y, s, g);
}
// ── المخ: o.face وش، o.strip شريط الإحساس 0..1، o.hi توهج منطقة الشفايف ──
var BRK = "M-138 100 C-200 46 -196 -128 -112 -180 C-32 -224 100 -214 160 -140 C190 -100 192 -40 180 -10 C170 14 150 22 130 22 C106 22 92 40 80 60 C40 76 0 70 -30 80 C-70 96 -110 112 -138 100 Z";
function brainK(x, y, s, t, o) {
  o = o || {}; var g = shape("M-20 60 C-24 110 -22 150 -30 190 L10 192 C14 150 20 110 24 62 Z", "#e2b08c", false, 4) + E(-96, 104, 60, 36, "#d48d84", 4) + P_("M-146 92 q50 -14 100 0 M-144 108 q50 -14 98 0 M-136 122 q44 -12 84 0", "#a8635b", 4) + shape(BRK, "#eeb3aa", false, 4.6), i;
  ["M-160 -40 C-140 -70 -150 -100 -118 -122", "M-120 -10 C-96 -40 -112 -74 -76 -96", "M-74 -150 C-44 -170 -24 -160 -14 -186", "M60 -176 C76 -152 100 -168 122 -150", "M122 -116 C146 -94 150 -64 172 -62", "M-176 40 C-150 26 -136 50 -106 38", "M-90 -56 C-70 -76 -50 -70 -40 -96", "M76 -120 C96 -110 96 -80 120 -90", "M110 -40 C134 -30 140 -10 166 -18", "M-130 76 C-100 60 -80 76 -56 62", "M50 30 C66 16 84 24 100 2"].forEach(function (d) { g += P_(d, "#b9726a", 5); });
  if (o.strip) { var q = clamp(o.strip), S_ = [[40, -206, 26], [34, -178, 24], [30, -126, 64], [30, -40, 96]], CC = ["#8fb0cf", "#a9c68a", "#f0c060", "#e0607c"]; g += clipD(BRK, op(q, '<g stroke="' + INK + '" stroke-width="4">' + S_.map(function (r, j) { var tp = r[1] - r[2] / 2 - (j ? 0 : 20), h = r[2] + (j ? 0 : 20); return '<path d="M' + f(r[0] - 30) + ' ' + f(tp) + ' h54 l-4 ' + h + ' h-54 Z" fill="' + CC[j] + '"/>'; }).join("") + '</g>')); if (o.hi) g += op(o.hi * (0.6 + 0.4 * Math.sin(t * 7)), '<path d="M0 -88 h54 l-4 96 h-54 Z" fill="none" stroke="#ffd23f" stroke-width="10"/>'); }
  if (o.face) { var sl = o.face === "sleep"; [-1, 1].forEach(function (d) { g += sl ? P_("M" + (d * 52 - 24) + " -40 q24 18 48 0", INK, 8) : E(d * 52, -46, 34, 38, "#fff", 4.6) + circle(d * 52 + 6 * Math.sin(t * 3), -42, 15, INK, false, 0) + circle(d * 52 + 6 + 6 * Math.sin(t * 3), -50, 5, "#fff", false, 0) + P_("M" + (d * 52 - 28) + " " + (-102 - 4 * d) + " q28 -14 56 0", INK, 9); }); g += sl ? E(0, 24, 12, 9, "#7a2424", 4) : shape("M-34 14 Q0 26 34 14 Q24 58 0 58 Q-24 58 -34 14 Z", "#7a2424", false, 4.4); }
  return GB(x, y, s, g);
}
// ── قطاع الراس: المخ والعصب من الشفايف. o.sig قوة الإشارة، o.hit نور المخ ──
var NRK = [[166, 134], [120, 120], [70, 100], [22, 92], [2, 40], [14, -40], [22, -96]], NRK2 = [[164, 160], [120, 158], [70, 138], [22, 92], [2, 40], [14, -40], [22, -96]];
function secK(x, y, s, t, o) {
  o = o || {}; var hi = o.hit || 0, N = function (P) { return P_(smooth(P), INK, 15) + P_(smooth(P), "#f2c14e", 9); }, g = (hi > 0 ? glowC(0, -60, 210, "glowO", hi * (0.7 + 0.2 * Math.sin(t * 8))) : "") + GB(-10, -54, 0.78, brainK(0, 0, 1, t, {}));
  g += N(NRK) + N(NRK2) + P_("M166 134 l-10 -14 M152 128 l-16 -12 M164 160 l-10 14 M150 162 l-14 12", "#f2c14e", 6);
  if (o.sig) [NRK, NRK2].forEach(function (P, j) { for (var i = 0; i < 6; i++) { var q = along(P, wrap(t * 0.9 + i / 6 + j * 0.08, 0, 1)); g += op(o.sig, circle(q[0], q[1], 13, "#ffe98a", false, 3.4)); } });
  return profK(x, y, s, t, { w: o.w, shut: o.shut, over: clipD(HDP, '<path d="M-150 40 C-172 -130 -40 -214 60 -184 C140 -154 148 -50 112 16 C90 60 60 90 44 130 C30 180 20 220 16 300 L-64 300 C-60 220 -60 170 -76 130 C-110 120 -144 90 -150 40 Z" fill="#f6e3d0" stroke="' + INK + '" stroke-width="4.4"/>') + g + (o.lip ? glowC(172, 142, 70, "gR", o.lip * (0.6 + 0.3 * Math.sin(t * 8))) : "") });
}
// ── بكتيريا بوش ──
var BGC = ["#7fb04a", "#5aa9a0", "#a678c4", "#e09a3c", "#d8708a"];
function bug(x, y, s, t, i, o) {
  o = o || {}; var c = o.c || BGC[i % 5], b = Math.sin(t * 7 + i * 1.9), g = P_("M-52 8 q-18 " + f(-12 * b) + " -34 0 t-30 " + f(8 * b), INK, 9) + P_("M-52 8 q-18 " + f(-12 * b) + " -34 0 t-30 " + f(8 * b), c, 4) + P_("M-26 34 l" + f(-6 + 8 * b) + " 24 M0 36 l" + f(-8 * b) + " 24 M26 34 l" + f(6 + 8 * b) + " 24 M-26 -36 l-6 -18 M0 -38 l0 -20 M26 -36 l8 -18", INK, 6);
  g += shape("M-34 -38 H34 C84 -38 84 38 34 38 H-34 C-84 38 -84 -38 -34 -38 Z", c, true, 4.6) + P_("M-38 -24 H-6", "#fff", 7, ' opacity=".55"');
  g += [8, 42].map(function (X) { return circle(X, -6, 14, "#fff", false, 3.4) + circle(X + 4, -5, 6.4, INK, false, 0); }).join("") + P_("M12 18 Q26 30 40 16", INK, 5);
  return GB(x, y + 3 * b, s, o.flip ? '<g transform="scale(-1 1)">' + g + '</g>' : g, 4 * b);
}
// سهم كبير (لفوق d=-1 أو لتحت d=1)
function arrK(x, y, s, d, c) { return GB(x, y, s, '<g transform="scale(1 ' + d + ')">' + shape("M-32 -96 H32 V10 H74 L0 100 L-74 10 H-32 Z", c, false, 5.4) + '</g>'); }
// عداد نص دايرة: v من 0 لـ1 (أخضر → أحمر)
function gaugeK(x, y, s, v, inner) { var a = (-90 + 180 * v) * Math.PI / 180, g = circle(0, 0, 0.1, INK, false, 0), i; for (i = 0; i < 5; i++) { var p = Math.PI * (1 - i / 5), q = Math.PI * (1 - (i + 1) / 5); g += '<path d="M' + f(110 * Math.cos(p)) + ' ' + f(-110 * Math.sin(p)) + ' A110 110 0 0 1 ' + f(110 * Math.cos(q)) + ' ' + f(-110 * Math.sin(q)) + ' L' + f(66 * Math.cos(q)) + ' ' + f(-66 * Math.sin(q)) + ' A66 66 0 0 0 ' + f(66 * Math.cos(p)) + ' ' + f(-66 * Math.sin(p)) + ' Z" fill="' + ["#7fae4a", "#b5c850", "#f2c94c", "#ee9440", "#d8392e"][i] + '" stroke="' + INK + '" stroke-width="4"/>'; } return GB(x, y, s, g + line(0, 0, Math.sin(a) * 92, -Math.cos(a) * 92, INK, 11) + circle(0, 0, 15, INK, false, 0) + (inner || "")); }
// وش صغير: m من -1 زعلان لـ1 مبسوط
function emo(x, y, s, m, c) { return GB(x, y, s, circle(0, 0, 60, c, false, 5) + circle(-20, -12, 8, INK, false, 0) + circle(20, -12, 8, INK, false, 0) + P_("M-28 " + f(22 - 6 * m) + " Q0 " + f(22 + 28 * m) + " 28 " + f(22 - 6 * m), INK, 8)); }
function paperK(x, y, s, t, rot, extra) { return GB(x, y, s, R(-96, -130, 200, 264, INK, 0, 6) + R(-104, -136, 200, 264, "#fdf9ee", 4.6, 6) + R(-82, -112, 116, 20, "#8fb0cf", 0) + P_("M-82 -66 H72 M-82 -36 H72 M-82 -6 H72 M-82 24 H30", "#b8ab92", 8) + (extra || ""), rot); }
function labW(t) { return plainW("#cfdfe4") + R(-300, 640, 1300, 900, "#b9cdd3", 4) + [0, 1].map(function (i) { return R(36 + i * 420, 190, 150, 190, "#eef5f4", 4, 6) + P_("M" + (60 + i * 420) + " 230 h100 M" + (60 + i * 420) + " 262 h100 M" + (60 + i * 420) + " 294 h66", "#9fb5bd", 6); }).join(""); }
function homeW(t) { return plainW("#ead9bd") + R(390, 250, 190, 700, "#a8744a", 4.4, 6) + R(416, 290, 138, 230, "#bd8a5c", 3.4, 4) + R(416, 560, 138, 260, "#bd8a5c", 3.4, 4) + circle(412, 560, 11, "#e5c05a", false, 3) + R(-400, 930, 1500, 500, "#c79b6c", 4.4) + R(60, 260, 150, 120, "#f8f2e4", 4, 4) + P_("M70 370 L110 310 L140 346 L164 322 L200 370", OLIVE, 6); }
