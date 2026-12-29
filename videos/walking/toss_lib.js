// ══ رسومات فيديو «متراميش الطفل في الهوا»: طفل شفاف بمفاصل، وأب جديد، ومروحة سقف ══
var ONE = "#f0c04f", ONED = "#c9962c", TEE = "#3f8f8a", TEED = "#2f6f6b", CHINO = "#c9b185", CHINOD = "#a68f64", HAIRP = "#4a3020", RED = "#d8362a", GRN = "#4f9a4a", BONEX = "#fdf6e4", XS = "#f4c3ab", XSE = "#c9705a";
function glowDefs() { return '<defs><radialGradient id="gR"><stop offset="0" stop-color="#ff2a1a" stop-opacity=".95"/><stop offset=".5" stop-color="#ff3b28" stop-opacity=".5"/><stop offset="1" stop-color="#ff3b28" stop-opacity="0"/></radialGradient><radialGradient id="gG"><stop offset="0" stop-color="#38b54a" stop-opacity=".9"/><stop offset=".5" stop-color="#4fc45a" stop-opacity=".45"/><stop offset="1" stop-color="#4fc45a" stop-opacity="0"/></radialGradient></defs>'; }
function glowC(x, y, r, id, k) { return k <= 0 ? "" : '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="url(#' + id + ')" opacity="' + f(clamp(k)) + '"/>'; }
function rotP(p, a) { a = a * Math.PI / 180; return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)]; }
function bpath(P, col, w) { var d = smooth(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 2.6) + '" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round"/>'; }
// أوضاع الطفل: زوايا (0 يمين، 90 تحت). n ميل الرقبة، h ميل الراس (+ لقدام)
var BP = {
  UP:   { n: 0, h: 0, ua1: 70, fa1: 30, ua2: 100, fa2: 50, th1: 72, sh1: 96, th2: 88, sh2: 104 },
  FLY:  { n: -16, h: -26, ua1: -38, fa1: -70, ua2: -140, fa2: -100, th1: 60, sh1: 100, th2: 98, sh2: 120 },
  JERK: { n: 30, h: 34, ua1: 24, fa1: 10, ua2: 40, fa2: 14, th1: 48, sh1: 76, th2: 66, sh2: 92 },
  BACK: { n: -28, h: -30, ua1: 20, fa1: -20, ua2: 60, fa2: 20, th1: 60, sh1: 84, th2: 80, sh2: 100 },
  HAPPY:{ n: 5, h: 4, ua1: 10, fa1: -24, ua2: 40, fa2: 0, th1: 58, sh1: 100, th2: 84, sh2: 112 },
  SIT:  { n: 0, h: 0, ua1: 40, fa1: -10, ua2: 60, fa2: 10, th1: 4, sh1: 20, th2: 12, sh2: 26 }
};
var HEADB = "M-20 6 C-58 0 -84 -36 -80 -78 C-76 -130 -22 -154 22 -148 C62 -142 84 -110 80 -74 C80 -66 78 -62 80 -57 C87 -53 92 -46 88 -41 C86 -37 80 -37 78 -36 C84 -33 84 -27 79 -25 C84 -21 82 -15 76 -13 C80 -3 72 7 56 7 C40 9 26 6 14 8 Z";
var BRB = "M-60 -42 C-80 -92 -36 -138 18 -134 C60 -130 74 -98 66 -76 C58 -58 32 -60 14 -48 C-6 -34 -42 -24 -60 -42 Z";
function brainB(o, t) {
  var g = '<path d="' + BRB + '" fill="' + BRAIN + '" stroke="' + INK + '" stroke-width="2"/>';
  ["M-58 -70 C-44 -78 -50 -94 -36 -100", "M-34 -52 C-22 -66 -34 -80 -16 -86", "M-30 -118 C-14 -128 -4 -112 8 -122", "M-8 -100 C6 -108 14 -92 28 -100", "M-10 -62 C2 -74 10 -66 18 -76", "M34 -118 C46 -112 44 -100 58 -98", "M30 -80 C40 -88 48 -76 60 -82", "M-52 -48 C-44 -56 -36 -48 -28 -56"].forEach(function (d) { g += '<path d="' + d + '" stroke="#b9726a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="#fbe1da" stroke-width="1.2" fill="none" stroke-linecap="round" transform="translate(-1.5 -2)"/>'; });
  return g + E(-34, -30, 24, 14, "#dd9d92", 1.8) + '<path d="M-54 -32 q20 -8 40 0 M-52 -26 q18 -7 38 0" stroke="#a9665e" stroke-width="1.4" fill="none"/>';
}
// راس الطفل، الصفر عند مفصل الرقبة. o: xray، mood (smile/calm/worry/sleep/cry/sick)، bx,by إزاحة المخ، csf
function headB(t, o) {
  var x = o.xray || 0, m = o.mood || "calm", g = "", sk = x ? XS : SKINB;
  g += '<path d="' + HEADB + '" fill="' + sk + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><path d="' + HEADB + '" fill="url(#hatch)" opacity=".28"/>';
  if (x) {
    g += '<path d="M-24 0 C-58 -6 -78 -38 -74 -78 C-70 -124 -20 -148 22 -142 C58 -136 78 -106 74 -74 C74 -62 66 -56 62 -52 L40 -44 L8 -30 Z" fill="' + BONEX + '" stroke="' + XSE + '" stroke-width="2"/>';
    g += '<path d="' + BRB + '" fill="#a9cfe6" stroke="#6fa3c4" stroke-width="' + (o.csf || 5) + '"/>' + G(o.bx || 0, o.by || 0, o.bs || 0.96, G(0, -4, 1, brainB(o, t)));
    g += '<path d="M10 2 C30 0 52 -2 62 -10" stroke="' + BONEX + '" stroke-width="8" fill="none" stroke-linecap="round" opacity=".8"/>';
  } else g += '<path d="M-78 -92 C-70 -134 -22 -154 22 -148 C48 -144 66 -130 74 -112 C52 -128 30 -122 14 -110 C-8 -120 -20 -100 -34 -104 C-36 -84 -52 -84 -56 -66 C-66 -62 -74 -72 -78 -92 Z" fill="' + HAIRP + '" stroke="' + INK + '" stroke-width="2"/><path d="M8 -146 C0 -168 22 -174 26 -160 C28 -152 18 -150 18 -156" stroke="' + HAIRP + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
  // ودن
  g += '<path d="M-14 -44 C-22 -62 4 -70 8 -50 C10 -38 0 -26 -8 -28 C-12 -30 -10 -38 -14 -44 Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="2"/><path d="M-6 -50 q8 -2 6 10" stroke="' + INK + '" stroke-width="1.5" fill="none"/>';
  // عين وحاجب
  if (m === "smile" || m === "sleep") g += '<path d="M44 -50 q9 ' + (m === "smile" ? -11 : 8) + ' 19 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
  else g += E(55, -51, 9, m === "worry" ? 11 : 9.5, "#fff", 1.8) + circle(58, -50, 5.4, "#4a3020", false, 0) + circle(60, -52, 1.8, "#fff", false, 0);
  g += m === "worry" || m === "cry" || m === "sick" ? '<path d="M42 -68 q10 -10 22 -10" stroke="' + HAIRP + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>' : '<path d="M42 -72 q12 -8 24 -2" stroke="' + HAIRP + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
  g += '<ellipse cx="44" cy="-28" rx="12" ry="8" fill="#ee8f7a" opacity=".5"/>';
  if (m === "smile") g += '<path d="M54 -27 C62 -22 72 -24 79 -27 C80 -14 72 -7 64 -9 C58 -11 54 -18 54 -27 Z" fill="#8a3a34" stroke="' + INK + '" stroke-width="1.8"/><path d="M61 -13 q7 -5 13 0" stroke="#e98a86" stroke-width="4" fill="none"/>';
  else if (m === "worry") g += E(72, -21, 6, 7, "#8a3a34", 1.8); else if (m === "sick") g += '<path d="M62 -18 q8 -8 17 -5" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
  else g += '<path d="M64 -23 q8 3 15 -1" stroke="' + INK + '" stroke-width="2.2" fill="none"/>';
  return g;
}
// الطفل كامل، الصفر عند الحوض، وشه يمين (flip = شمال). o.neck: "R" / "G" توهج الرقبة وk قوته
function bb(x, y, s, P, t, o) {
  o = o || {}; var X = o.xray || 0, g = "", sk = X ? XS : SKINB, c1 = X ? XS : ONE, S = [2, -98], H = [2, 10], BA = 118;
  var arm = function (a, b, far) { var e = add(S, a, 42), w = add(e, b, 36), r = limb2(S, e, w, 26, 22, 17, X ? (far ? "#e6ae96" : XS) : (far ? ONED : ONE)); if (X) r += bpath([S, e], BONEX, 5) + bpath([e, w], BONEX, 4.4); return r + G(w[0], w[1], 1, E(8, 0, 13, 10, far ? "#e3b08f" : sk, 2) + '<path d="M13 -4 h7 M13 1 h8" stroke="' + INK + '" stroke-width="1.4"/>', b); };
  var leg = function (a, b, far) { var kn = add(H, a, 48), an = add(kn, b, 44), r = limb2(H, kn, an, 38, 30, 20, X ? (far ? "#e6ae96" : XS) : (far ? ONED : ONE)); if (X) r += bpath([H, kn], BONEX, 7) + bpath([kn, an], BONEX, 5.4); return r + G(an[0], an[1], 1, '<path d="M-9 -8 C4 -12 22 -8 28 0 C30 8 20 12 -4 11 C-12 8 -12 -2 -9 -8 Z" fill="' + (far ? "#e3b08f" : sk) + '" stroke="' + INK + '" stroke-width="2"/>', b - 90 + 8); };
  var J = add([0, -BA], -90 + P.n, 32), hr = P.n + P.h, nk = [[-2, -BA + 20], [0, -BA + 4], lp([0, -BA], add([0, -BA], -90 + P.n * 0.6, 18), 1), J];
  g += arm(P.ua2, P.fa2, 1) + leg(P.th2, P.sh2, 1);
  // الرقبة
  var hb = add(J, hr - 90, -4); g += '<path d="M' + f(-22) + ' ' + f(-BA + 14) + ' Q-14 ' + f(-BA - 4) + ' ' + f(hb[0] - 17) + ' ' + f(hb[1]) + ' L' + f(hb[0] + 17) + ' ' + f(hb[1]) + ' Q14 ' + f(-BA - 4) + ' 20 ' + f(-BA + 14) + ' Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="2.4"/>';
  var TB = "M-20 -120 C-40 -114 -46 -86 -42 -52 C-40 -22 -46 8 -34 26 L34 26 C50 6 54 -28 48 -56 C44 -90 36 -114 18 -122 Z";
  g += '<path d="' + TB + '" fill="' + c1 + '" stroke="' + INK + '" stroke-width="2.6"/><path d="' + TB + '" fill="url(#hatch)" opacity=".3"/>';
  if (X) {
    for (var i = 0; i < 7; i++) { var yy = -104 + i * 11; g += '<path d="M-22 ' + yy + ' C-10 ' + (yy + 12) + ' 18 ' + (yy + 17) + ' ' + f(32 - Math.abs(i - 3) * 2) + ' ' + (yy + 9) + '" stroke="' + XSE + '" stroke-width="6.4" fill="none" stroke-linecap="round"/><path d="M-22 ' + yy + ' C-10 ' + (yy + 12) + ' 18 ' + (yy + 17) + ' ' + f(32 - Math.abs(i - 3) * 2) + ' ' + (yy + 9) + '" stroke="' + BONEX + '" stroke-width="4" fill="none" stroke-linecap="round"/>'; }
    for (i = 0; i < 9; i++) g += R(-28 - 3 * Math.sin(i / 3), -106 + i * 13, 14, 10, BONEX, 1.5, 3);
    g += E(-6, 12, 24, 14, BONEX, 1.8) + '<path d="M-38 2 C-14 14 20 14 46 0 L38 30 C14 42 -16 42 -36 30 Z" fill="#f8f5ea" stroke="' + INK + '" stroke-width="2.2"/><path d="M-36 8 l14 4 M44 8 l-14 4" stroke="' + BLUE + '" stroke-width="3"/>';
  } else { g += '<path d="M-16 -118 Q2 -104 16 -119" stroke="#fff" stroke-width="5" fill="none"/>' + star(14, -58, 15, "#fff6dc", 0); }
  g += leg(P.th1, P.sh1, 0);
  if (o.neck) g += glowC(nk[2][0], nk[2][1] - 8, 62 + 5 * Math.sin(t * 7), "g" + o.neck, o.k == null ? 1 : o.k);
  // الراس، وبعدها فقرات الرقبة فوقها عشان تبان
  g += G(J[0], J[1], 1, headB(t, o), hr);
  if (X) { for (i = 0; i <= 5; i++) { var p = along(nk, i / 5), q = along(nk, Math.min(1, i / 5 + 0.05)), r = along(nk, Math.max(0, i / 5 - 0.05)), an = Math.atan2(q[1] - r[1], q[0] - r[0]) * 57.3 + 90; g += G(p[0] - 8, p[1], 1, R(-9, -4.4, 18, 8.8, o.neck === "R" ? mix(BONEX, "#ff7a66", 0.55 * (o.k == null ? 1 : o.k)) : o.neck === "G" ? "#d9f3cf" : BONEX, 1.5, 3) + '<path d="M-9 0 l-7 3" stroke="' + INK + '" stroke-width="2.4"/>', an); } }
  g += arm(P.ua1, P.fa1, 0);
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(o.rot || 0) + ') scale(' + f3(s * (o.flip ? -1 : 1)) + ' ' + f3(s) + ')">' + g + '</g>';
}
function f3(n) { return (+n).toFixed(3); }
// ══ الأب: شعر بني وفرق على جنب، دقن قصيرة، تيشيرت بترولي وبنطلون بيج. الصفر عند الحوض، وشه يمين ══
function ik(a, b, l1, l2, bend) { var dx = b[0] - a[0], dy = b[1] - a[1], d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.5), A = Math.atan2(dy, dx), c = Math.acos(clampR((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))); var e = A + bend * c, E_ = [a[0] + Math.cos(e) * l1, a[1] + Math.sin(e) * l1], W = [a[0] + Math.cos(A) * d, a[1] + Math.sin(A) * d]; return [E_, W, Math.atan2(W[1] - E_[1], W[0] - E_[0]) * 57.3]; }
function clampR(x) { return Math.max(-1, Math.min(1, x)); }
function headD(t, m) {
  var g = '<path d="M-24 14 C-28 -10 -52 -26 -50 -62 C-48 -100 -16 -116 14 -112 C40 -108 52 -88 50 -66 L51 -58 C56 -50 63 -43 60 -38 C58 -34 53 -35 52 -34 C55 -28 54 -25 51 -22 C54 -18 52 -13 48 -12 C50 0 42 9 27 9 C15 9 8 4 4 4 L6 16 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  g += '<path d="M-8 -40 C-4 -26 6 -24 16 -30 C28 -34 40 -36 52 -34 L51 -24 L49 -12 C51 1 42 10 27 10 C12 9 -4 -6 -8 -40 Z" fill="' + HAIRP + '" stroke="' + INK + '" stroke-width="1.6"/>';
  g += '<path d="M-42 -20 C-58 -40 -62 -96 -26 -116 C6 -134 50 -124 54 -84 C38 -94 24 -94 12 -88 C8 -76 2 -72 -2 -58 L-8 -42 L-20 -40 C-26 -30 -34 -22 -42 -20 Z" fill="' + HAIRP + '" stroke="' + INK + '" stroke-width="2.2"/><path d="M-30 -104 C-6 -120 22 -118 40 -104 M-44 -78 C-36 -96 -20 -102 -4 -100" stroke="#6d4a34" stroke-width="2.4" fill="none"/>';
  g += '<path d="M-20 -46 C-26 -66 2 -68 2 -50 C2 -38 -6 -28 -12 -32 C-16 -34 -16 -40 -20 -46 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>';
  if (m === "smile" || m === "laugh") g += '<path d="M27 -61 q8 -8 16 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>'; else g += E(36, -61, 7.5, m === "shock" ? 9 : 6, "#fff", 1.6) + circle(39, -61, 3.8, "#3a2a20", false, 0);
  g += '<path d="M24 ' + (m === "shock" ? -80 : -75) + ' q11 -7 24 -1" stroke="' + HAIRP + '" stroke-width="4.4" fill="none" stroke-linecap="round"/>';
  g += m === "shock" ? E(43, -16, 6, 9, "#7a2f2a", 1.8) : m === "funny" ? '<path d="M34 -24 C40 -20 48 -21 53 -24 L51 -14 C44 -10 36 -14 34 -24 Z" fill="#7a2f2a" stroke="' + INK + '" stroke-width="1.8"/><path d="M44 -16 C54 -18 68 -14 66 -5 C62 3 46 -2 42 -12 Z" fill="#e8737a" stroke="' + INK + '" stroke-width="1.8"/>' : m === "calm" ? '<path d="M38 -22 h13" stroke="#e9b8a8" stroke-width="3.6" stroke-linecap="round"/>' : '<path d="M31 -26 C38 -21 46 -22 53 -25 C53 -14 47 -9 41 -11 C35 -13 31 -19 31 -26 Z" fill="#fff" stroke="' + INK + '" stroke-width="2"/>';
  return g;
}
function handD(w, a, skin, k) { return G(w[0], w[1], k || 1, '<path d="M-10 -12 C4 -16 20 -14 30 -9 C42 -7 46 -1 42 3 C46 7 40 13 30 12 C16 16 -2 15 -10 11 Z" fill="' + skin + '" stroke="' + INK + '" stroke-width="2.2"/><path d="M4 -13 C8 -27 22 -29 22 -18 C20 -12 16 -10 13 -9" fill="' + skin + '" stroke="' + INK + '" stroke-width="2.2"/><path d="M26 -3 h16 M26 4 h15" stroke="' + INK + '" stroke-width="1.5"/>', a); }
// بيرجع {back, front}: back = الدراع البعيد والجسم، front = الدراع القريب (قدام الطفل). h1/h2 مكان الإيدين في العالم
function dad(x, y, s, t, o) {
  o = o || {}; var S = [4, -164], loc = function (p) { return [(p[0] - x) / s, (p[1] - y) / s]; }, wr = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f3(s) + ')">';
  var B = ik(S, loc(o.h2), 90, 88, 1), F = ik(S, loc(o.h1), 90, 88, 1), g = "", fr = "";
  g += limb2(S, B[0], B[1], 34, 25, 19, "#dba683") + '<path d="' + taperPath(S, lp(S, B[0], 0.72), 42, 36) + '" fill="' + TEED + '" stroke="' + INK + '" stroke-width="2.4"/>' + handD(B[1], o.a2 == null ? B[2] : o.a2, "#dba683");
  var L = o.legs || [[[26, 116], [10, 232]], [[-14, 118], [-34, 230]]], sho = function (p, c, r) { return G(p[0], p[1], 1, '<path d="M-20 -10 C-4 -16 12 -14 24 -4 C40 0 50 6 50 16 L-22 16 C-26 6 -24 -4 -20 -10 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.4"/><path d="M-22 14 H50" stroke="#fff" stroke-width="4"/>', r || 0); };
  g += limb2([0, 4], L[1][0], L[1][1], 58, 44, 30, CHINOD) + sho(L[1][1], DOCF ? "#7a4a32" : "#d5d0c2", L[1][2]) + limb2([2, 4], L[0][0], L[0][1], 60, 46, 32, CHINO) + sho(L[0][1], DOCF ? "#94593b" : "#f6f2e6", L[0][2]);
  g += '<path d="M-18 -178 L-20 -200 L20 -202 L24 -174 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.4"/>';
  var tb = "M-32 18 C-42 -30 -50 -90 -44 -140 C-40 -170 -26 -184 -6 -186 C14 -186 34 -176 40 -150 C48 -110 42 -50 36 18 Z";
  g += '<path d="' + tb + '" fill="' + TEE + '" stroke="' + INK + '" stroke-width="2.8"/><path d="' + tb + '" fill="url(#hatch)" opacity=".4"/><path d="M-20 -182 C-6 -170 14 -170 26 -178" stroke="' + TEED + '" stroke-width="5" fill="none"/>';
  g += (DOCF ? "" : shirtD()) + G(4, -200, 1, (DOCF ? headD : headM)(t, o.mood || "smile"), o.tilt || 0);
  fr += limb2(S, F[0], F[1], 36, 27, 20, SKINB) + '<path d="' + taperPath(add(S, 180, 0), lp(S, F[0], 0.74), 46, 39) + '" fill="' + TEE + '" stroke="' + INK + '" stroke-width="2.4"/>' + '<circle cx="' + S[0] + '" cy="' + S[1] + '" r="22" fill="' + TEE + '"/>' + handD(F[1], o.a1 == null ? F[2] : o.a1, SKINB);
  return { back: wr + g + "</g>", front: wr + fr + "</g>" };
}
// الأب والطفل مع بعض. o.lift: ارتفاع الطفل عن إيده، o.P وضع الطفل، o.hx/hy مكان الصدر وهو في إيده
var FYT = 935, DX = 205, DY = 688;
function duo(t, o) {
  var sc = o.bs || 0.62, cx = o.hx || 352, cy = (o.hy || 432) - (o.lift || 0), hy = o.miss != null ? (o.hy || 432) + o.miss : (o.hy || 432) - Math.min(o.lift || 0, 14), hh = [cx - 34 - (o.open || 0), hy + 10];
  var D = dad(DX, DY, 1, t, { mood: o.mood, tilt: o.tilt == null ? -14 : o.tilt, h1: hh, h2: [hh[0] + 8, hh[1] - 12], a1: o.a1, a2: o.a2 });
  var B = bb(cx, cy + 62 * sc, sc, o.P || BP.HAPPY, t, Object.assign({ flip: 1, mood: "smile" }, o.b || {}));
  return D.back + B + D.front;
}
function tossY(t, T0, h) { var p = wrap(t / T0, 0, 1); return p < 0.62 ? h * 4 * (p / 0.62) * (1 - p / 0.62) : -16 * Math.sin((p - 0.62) / 0.38 * Math.PI); }
// ══ الصالة ومروحة السقف ══
function fan(x, y, s, t, k) {
  var g = R(-7, -150, 14, 130, "#8d8778", 2.4) + E(0, -150, 34, 12, "#b9b2a4", 2.4), a0 = t * 9;
  if (k !== 0) g += '<ellipse cx="0" cy="8" rx="236" ry="34" fill="#a8794a" opacity=".16"/><ellipse cx="0" cy="8" rx="236" ry="34" fill="none" stroke="' + INK + '" stroke-width="2" stroke-dasharray="26 18" stroke-dashoffset="' + f(-t * 400) + '" opacity=".5"/>';
  for (var i = 0; i < 4; i++) { var a = a0 + i * Math.PI / 2, c = Math.cos(a), sn = Math.sin(a), px = -sn * 26, py = c * 5; g += '<path d="M' + f(c * 30 + px * 0.5) + ' ' + f(sn * 5 + 8 + py * 0.5) + ' L' + f(c * 230 + px) + ' ' + f(sn * 32 + 8 + py) + ' L' + f(c * 230 - px) + ' ' + f(sn * 32 + 8 - py + 6) + ' L' + f(c * 30 - px * 0.5) + ' ' + f(sn * 5 + 14 - py * 0.5) + ' Z" fill="' + WOOD3 + '" stroke="' + INK + '" stroke-width="2.2"/>'; }
  return G(x, y, s, g + shape("M-36 -24 H36 L42 10 C30 26 -30 26 -42 10 Z", "#d9d2c0", true, 2.6) + '<circle cy="28" r="17" fill="#fff3c4" stroke="' + INK + '" stroke-width="2.2"/>');
}
function lounge(t, o) {
  o = o || {}; var s = glowDefs() + '<rect x="-700" y="-700" width="2040" height="2500" fill="#efe3c8"/>';
  for (var i = -7; i < 14; i++) s += '<rect x="' + i * 100 + '" y="-300" width="46" height="1210" fill="#e7d8b6" opacity=".7"/>';
  s += R(-700, -720, 2040, 420, "#f8f2e4", 0) + line(-700, -300, 1340, -300, INK, 3) + R(-700, FYT - 24, 2040, 24, "#f8f2e4", 2) + R(-700, FYT, 2040, 900, "#cfa97a", 2.6);
  for (i = 0; i < 6; i++) s += line(-700, FYT + 26 + i * 34, 1340, FYT + 26 + i * 34, "#b08856", 2);
  s += R(452, 250, 150, 190, "#f8f2e4", 3, 4) + R(464, 262, 126, 166, "#bcd6e2", 2) + line(527, 262, 527, 428, INK, 2.4) + line(464, 345, 590, 345, INK, 2.4) + shape("M440 236 H470 C474 320 462 400 446 452 H436 Z M614 236 H584 C580 320 592 400 608 452 H618 Z", "#d98f76", true, 2.4);
  s += R(20, 270, 96, 120, "#a8794a", 2.6) + R(30, 280, 76, 100, "#f8f2e4", 1.6) + heart(68, 332, 0.9, "#d98f76");
  if (!o.nosofa) s += R(430, 690, 330, 150, "#9bb0a4", 3, 26) + R(450, 770, 330, 120, "#87a094", 3, 18) + R(420, 740, 60, 160, "#9bb0a4", 3, 20) + '<rect x="430" y="690" width="330" height="200" fill="url(#hatch)" opacity=".6"/>' + pillow(560, 750, 90, 74, 14, "#e2b23c") + R(440, 896, 20, 40, WOOD3, 2.4) + R(620, 896, 20, 40, WOOD3, 2.4);
  s += E(250, FYT + 60, 330, 44, "#c9705a", 2.4) + E(250, FYT + 60, 280, 34, "#e3b98c", 1.6);
  return s;
}
function xpaper(col) { return glowDefs() + paper() + (col ? '<rect x="-700" y="-700" width="2040" height="2500" fill="' + col + '" opacity=".35"/>' : ""); }
function haha(x, y, t, k) { var s = ""; for (var i = 0; i < 3; i++) { var p = wrap(t * 0.8 + i / 3, 0, 1); s += op(k * Math.sin(p * 3.14), T("هه", x + i * 34 - 20, y - p * 50 - i * 8, 34 + i * 4, ORANGE, 900)); } return s; }
// ══ جسم من قدام بنسبة راس متغيرة: fr = نسبة الراس، H الطول، base = القدم ══
function front(x, base, H, hd, kind, t) {
  var b = kind === "baby", sh = b ? 0.105 * H : 0.115 * H, nY = base - H * (b ? 0.75 : 0.875), cr = base - H * (b ? 0.26 : 0.47), w1 = b ? 0.085 * H : 0.062 * H, g = "", nk = b ? 0.012 * H : 0.03 * H;
  var A = function (d) { var S = [x + d * sh, nY + nk + w1 * 0.7], e = [x + d * (sh + 0.05 * H), nY + H * (b ? 0.19 : 0.21)], w = [x + d * (sh + (b ? 0.07 : 0.05) * H), nY + H * (b ? 0.32 : 0.38)]; return limb2(S, e, w, w1, w1 * 0.86, w1 * 0.66, b ? SKINB : (kind === "man" ? "#7d6a99" : SKINB)) + circle(w[0], w[1] + w1 * 0.3, w1 * 0.5, SKINB, false, 2.2); };
  var Lg = function (d) { var S = [x + d * sh * 0.5, cr], k = [x + d * sh * (b ? 0.95 : 0.55), cr + (base - cr) * 0.5], an = [x + d * sh * (b ? 0.7 : 0.55), base - H * 0.03]; return limb2(S, k, an, w1 * 1.35, w1 * 1.1, w1 * 0.8, b ? SKINB : PANTS) + E(an[0] + d * w1 * 0.3, base - H * 0.018, w1 * 0.75, H * 0.02, b ? SKINB : "#2b2a2a", 2.2); };
  g += E(x, base + 4, sh * 2.2, H * 0.018, "#cdbf9e", 0.1) + A(-1) + A(1) + Lg(-1) + Lg(1);
  var yT = nY + nk, yy = cr + H * 0.03;
  g += R(x - sh * 0.3, nY - H * 0.02, sh * 0.6, nk + H * 0.04, SKINB, 2.2) + shape("M" + f(x - sh * 0.5) + " " + f(yT) + " C" + f(x - sh * 1.3) + " " + f(yT + 4) + " " + f(x - sh * 1.15) + " " + f(yT + H * 0.1) + " " + f(x - sh * (b ? 1.12 : 0.86)) + " " + f(yy) + " H" + f(x + sh * (b ? 1.12 : 0.86)) + " C" + f(x + sh * 1.15) + " " + f(yT + H * 0.1) + " " + f(x + sh * 1.3) + " " + f(yT + 4) + " " + f(x + sh * 0.5) + " " + f(yT) + " Z", b ? SKINB : "#7d6a99", true, 2.6);
  if (b) g += shape("M" + f(x - sh * 1.16) + " " + f(cr - H * 0.06) + " H" + f(x + sh * 1.16) + " C" + f(x + sh) + " " + f(cr + H * 0.05) + " " + f(x + sh * 0.3) + " " + f(cr + H * 0.06) + " " + f(x) + " " + f(cr + H * 0.06) + " C" + f(x - sh * 0.3) + " " + f(cr + H * 0.06) + " " + f(x - sh) + " " + f(cr + H * 0.05) + " " + f(x - sh * 1.16) + " " + f(cr - H * 0.06) + " Z", "#f8f5ea", true, 2.4) + circle(x, cr - H * 0.1, 3, "#c98f70", false, 0);
  var r = hd / 2, c = nY - r + 2, q = hd / 100, F = E(-40, 8, 8, 12, SKINB, 2.4) + E(40, 8, 8, 12, SKINB, 2.4) + '<path d="M0 -50 C30 -50 42 -26 40 4 C38 34 20 50 0 50 C-20 50 -38 34 -40 4 C-42 -26 -30 -50 0 -50 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.6"/>';
  F += b ? '<path d="M-39 -10 C-40 -64 40 -64 39 -10 C32 -30 16 -34 6 -28 C-8 -36 -30 -30 -39 -10 Z" fill="' + HAIRP + '" stroke="' + INK + '" stroke-width="1.8"/>' : '<path d="M-42 0 C-48 -66 48 -66 42 0 C36 -18 26 -28 14 -28 C-4 -24 -26 -24 -34 -20 C-38 -14 -40 -8 -42 0 Z" fill="#2f2a26" stroke="' + INK + '" stroke-width="1.8"/>';
  var bl = wrap(t, 0, 3.1) < 0.12; F += [-15, 15].map(function (e) { return (bl ? line(e - 6, 6, e + 6, 6, INK, 2.6) : circle(e, 6, 4.6, INK, false, 0)) + '<path d="M' + (e - 8) + ' -8 q8 -5 16 0" stroke="' + HAIRP + '" stroke-width="2.8" fill="none"/>'; }).join("") + '<path d="M-3 18 q3 4 6 0 M-10 29 q10 8 20 0" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="-25" cy="20" rx="7" ry="5" fill="#ee8f7a" opacity=".5"/><ellipse cx="25" cy="20" rx="7" ry="5" fill="#ee8f7a" opacity=".5"/>';
  return g + G(x, c, q, F);
}
function speedo(x, y, s, v, t) {
  var g = circle(5, 7, 112, INK, false, 0) + circle(0, 0, 112, "#f8f2e4", false, 3.4), P = [], i; for (i = 0; i <= 20; i++) { var a = (-210 + i * 12) * Math.PI / 180; g += line(Math.cos(a) * 92, Math.sin(a) * 92, Math.cos(a) * (i % 5 ? 82 : 74), Math.sin(a) * (i % 5 ? 82 : 74), i > 13 ? RED : INK, i % 5 ? 2.4 : 4.4); }
  g += G(0, 0, 1, shape("M-6 10 L0 -78 L6 10 Z", ORANGE, false, 2), -120 + v / 20 * 240) + circle(0, 0, 11, INK, false, 0);
  return G(x, y, s, g + T(ar(Math.round(v)), 0, 64, 46, INK, 900) + T("كم/ساعة", 0, 92, 22, INK, 800));
}
function ambulance(x, y, s, t) {
  var g = E(0, 62, 150, 12, "#bda77f", 0.1) + shape("M-140 50 V-60 C-140 -72 -132 -78 -122 -78 H50 C76 -78 92 -40 104 -14 L132 -4 C140 0 142 8 142 16 V50 Z", "#fdfaf0", true, 3) + R(-140, 4, 282, 14, RED, 0) + shape("M56 -62 C74 -60 82 -34 90 -14 H50 V-62 Z", "#bcd6e2", false, 2.4) + R(-80, -58, 14, 50, RED, 0) + R(-98, -40, 50, 14, RED, 0);
  [-86, 86].forEach(function (w) { g += circle(w, 50, 27, "#2b2a2a", false, 2.6) + G(w, 50, 1, circle(0, 0, 12, "#cfc8b8", false, 2) + line(-12, 0, 12, 0, INK, 2) + line(0, -12, 0, 12, INK, 2), t * 500 % 360); });
  var on = Math.sin(t * 14) > 0; g += R(-16, -96, 40, 18, on ? RED : "#4f8fd0", 2.4, 5) + '<circle cx="4" cy="-90" r="60" fill="url(#' + (on ? "gR" : "glowW") + ')" opacity=".5"/>';
  return G(x, y + Math.sin(t * 22) * 1.5, s, g);
}
function note(x, y, s, col) { return G(x, y, s, '<path d="M0 0 V-46 L30 -54 V-8" stroke="' + INK + '" stroke-width="5" fill="none"/>' + E(-8, 2, 11, 8, col, 2.2) + E(22, -6, 11, 8, col, 2.2)); }

// اسم جزء في كارت صغير، والخط بيوصله بالجزء
function lb(px, py, cx, cy, text, col, k, sz) { k = clamp(k); if (k <= 0) return ""; sz = sz || 32; var w = text.length * sz * 0.52 + 34, q = clamp(k * 1.6); return line(px, py, lerp(px, cx, q), lerp(py, cy, q), col, 3.4) + circle(px, py, 6, col, false, 2) + pbub(cx, cy, (k - 0.5) * 0.8, R(-w / 2 + 4, -sz * 0.8 + 5, w, sz * 1.6, INK, 0, sz * 0.5) + R(-w / 2, -sz * 0.8, w, sz * 1.6, "#f8f2e4", 2.8, sz * 0.5) + T(text, 0, sz * 0.34, sz, col, 900)); }
