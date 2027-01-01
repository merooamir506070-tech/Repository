// ══ رسومات فيديو نوم الزوجين (كلها جديدة) ══
// الزوجين نايمين على جنبهم ومتصورين من فوق: بروفايل راسه لفوق. (0,0) = الحوض، والوش ناحية اليمين
var DK = "#33272b", RED_ = "#c8392f", GOLDD = "#a8730f", CREAMC = "#f8f2e4", TEAL = "#2f8f86", NAVY = "#2b3a67", ROSE = "#d9657a";
var WHO = {
  m: { skin: "#eab48d", skd: "#c98a63", top: "#3f9188", topD: "#2c6c66", topL: "#63b0a6", pant: "#5b6788", pantD: "#414b68", pantL: "#7b88ab", hair: "#2c201b", hairL: "#5a4438", ln: 1 },
  w: { skin: "#f6cfb2", skd: "#d99b78", top: "#e48a8f", topD: "#b9616a", topL: "#f3b1b0", pant: "#efc9bf", pantD: "#cf9a92", pantL: "#fae3da", hair: "#8a4a2b", hairL: "#c07a4c", ln: 0 } };
function f2(n) { return (+n).toFixed(3); }
function P_(d, col, w, ex) { return '<path d="' + d + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2.4) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function GG(x, y, s, inner, rot, sx) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f2(s * (sx == null ? 1 : sx)) + ' ' + f2(s) + ')">' + inner + '</g>'; }
function fs(d, fill, w, col) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + (col || DK) + '" stroke-width="' + (w == null ? 3 : w) + '" stroke-linejoin="round"/>'; }
function cue(i, word, nth) { var l = LN[i], w = l.text.split(" "), c = 0; for (var k = 0; k < w.length; k++) if (w[k].indexOf(word) === 0 && c++ === (nth || 0)) return l.w[k] - l.start; throw new Error("cue " + i + " " + word); }
function nk(u, i, w, d, n) { return (u - cue(i, w, n) + 0.1) / (d || 0.35); }
function lab(text, x, y, k, col, sz, bg) { k = pop(k); if (k <= 0) return ""; sz = sz || 38; var w = text.length * sz * 0.72 + 44, h = sz * 1.6; return GG(x, y, k, R(-w / 2 + 5, -h / 2 + 6, w, h, INK, 0, 12) + R(-w / 2, -h / 2, w, h, bg || CREAMC, 3, 12) + T(text, 0, sz * 0.36, sz, col || INK, 900)); }
function glo(x, y, rx, ry, id, k) { return k <= 0 ? "" : '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="url(#' + id + ')" opacity="' + f2(clamp(k)) + '"/>'; }
function ht(x, y, s, col, k) { k = pop(k == null ? 1 : k); return k <= 0 ? "" : GG(x, y, s * k, fs("M0 40 C-62 -4 -50 -50 -24 -50 C-8 -50 0 -36 0 -28 C0 -36 8 -50 24 -50 C50 -50 62 -4 0 40 Z", col || RED_, 5 / Math.max(1, s * .7), INK) + P_("M-30 -28 q4 -10 14 -10", "#ffd9d2", 6)); }
function defsC() {
  return '<defs><radialGradient id="cD"><stop offset="0" stop-color="#2a3260" stop-opacity=".38"/><stop offset=".6" stop-color="#2a3260" stop-opacity=".2"/><stop offset="1" stop-color="#2a3260" stop-opacity="0"/></radialGradient><radialGradient id="cY"><stop offset="0" stop-color="#ffd86a" stop-opacity=".95"/><stop offset="1" stop-color="#ffd86a" stop-opacity="0"/></radialGradient><radialGradient id="cR"><stop offset="0" stop-color="#ff4a30" stop-opacity=".9"/><stop offset="1" stop-color="#ff4a30" stop-opacity="0"/></radialGradient><radialGradient id="cB"><stop offset="0" stop-color="#1b2250" stop-opacity="0"/><stop offset=".55" stop-color="#1b2250" stop-opacity=".08"/><stop offset="1" stop-color="#141a40" stop-opacity=".55"/></radialGradient>'
    + '<linearGradient id="cN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#151d40"/><stop offset="1" stop-color="#3d4f86"/></linearGradient><linearGradient id="cS" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef1fa"/><stop offset="1" stop-color="#c6cfe6"/></linearGradient><linearGradient id="cQ" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fa3d1"/><stop offset="1" stop-color="#5b6fa3"/></linearGradient>'
    + ["m", "w"].map(function (k) { var c = WHO[k]; return '<linearGradient id="t' + k + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="' + c.topD + '"/><stop offset=".45" stop-color="' + c.top + '"/><stop offset="1" stop-color="' + c.topL + '"/></linearGradient><linearGradient id="h' + k + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c.hairL + '"/><stop offset=".5" stop-color="' + c.hair + '"/><stop offset="1" stop-color="' + c.hair + '"/></linearGradient><radialGradient id="k' + k + '" cx=".6" cy=".4" r=".75"><stop offset="0" stop-color="' + c.skin + '"/><stop offset=".7" stop-color="' + c.skin + '"/><stop offset="1" stop-color="' + c.skd + '"/></radialGradient>'; }).join("") + '</defs>';
}
// ── طرف ناعم: مفاصل + أنصاف أقطار، خط واحد حواليه ──
function dv(a) { a = a / 57.2958; return [Math.cos(a), Math.sin(a)]; }
function pt(p, a, l) { var d = dv(a); return [p[0] + d[0] * l, p[1] + d[1] * l]; }
function limb(P, r, fill, hi, w) {
  var a = "", i; w = w || 3;
  for (i = 0; i < P.length; i++) { a += '<circle cx="' + f(P[i][0]) + '" cy="' + f(P[i][1]) + '" r="' + f(r[i]) + '"/>'; if (i) { var p = P[i - 1], q = P[i], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, n = [-(q[1] - p[1]) / l, (q[0] - p[0]) / l], A = r[i - 1], B = r[i]; a += '<path d="M' + f(p[0] + n[0] * A) + ' ' + f(p[1] + n[1] * A) + ' L' + f(q[0] + n[0] * B) + ' ' + f(q[1] + n[1] * B) + ' L' + f(q[0] - n[0] * B) + ' ' + f(q[1] - n[1] * B) + ' L' + f(p[0] - n[0] * A) + ' ' + f(p[1] - n[1] * A) + ' Z"/>'; } }
  return '<g fill="' + DK + '" stroke="' + DK + '" stroke-width="' + 2 * w + '" stroke-linejoin="round">' + a + '</g><g fill="' + fill + '">' + a + '</g>' + (hi ? P_("M" + P.map(function (q, i) { return f(q[0] + r[i] * .25) + " " + f(q[1] - r[i] * .25); }).join(" L"), hi, r[1] * 0.5, ' opacity=".4"') : "");
}
function ik(S, T_, a, b, sg) { var dx = T_[0] - S[0], dy = T_[1] - S[1], d = Math.min(a + b - .5, Math.max(Math.abs(a - b) + 1, Math.hypot(dx, dy))), g = Math.atan2(dy, dx), c = Math.acos((a * a + d * d - b * b) / (2 * a * d)), e = [S[0] + a * Math.cos(g + sg * c), S[1] + a * Math.sin(g + sg * c)]; return [e, [S[0] + d * Math.cos(g), S[1] + d * Math.sin(g)]]; }
// إيد صغيرة (آخر الدراع)، صوابعها ناحية +x
function handS(p, a, c, s) { return GG(p[0], p[1], s || 1, fs("M-12 -13 C4 -18 16 -18 28 -17 C42 -16 50 -13 50 -9 C54 -7 54 -2 51 0 C53 4 50 8 46 8 C46 13 40 15 34 14 C20 18 0 17 -12 13 Z", c.skin, 2.6) + P_("M30 -8 L48 -8 M30 0 L49 0 M28 8 L45 8", c.skd, 2) + fs("M2 -13 C8 -28 22 -34 28 -30 C31 -25 22 -20 18 -11 Z", c.skin, 2.6), a); }
function footS(p, a, c, sx) { return GG(p[0], p[1], 1, fs("M-17 -20 C-20 0 -26 14 -18 24 C-8 32 14 30 34 30 C52 31 66 29 66 20 C66 12 50 10 38 4 C26 -2 18 -10 17 -22 Z", c.skin, 2.8) + P_("M52 14 q-2 6 2 8 M43 10 q-2 5 1 8", c.skd, 2), a, sx); }
// ── راس بروفايل ──  mood: calm smile sad mad snore ، open: العين مفتوحة
function headS(who, t, o) {
  var c = WHO[who], m = o.mood || "calm", s = "", w = who === "w", br = Math.sin(t * 1.5 + (w ? 1 : 0));
  if (w) s += fs("M-20 -60 C-80 -40 -108 10 -104 70 C-102 110 " + f(-122 + 2 * br) + " 150 -106 196 C-92 226 -62 218 -58 190 C-46 214 -20 206 -22 176 C-20 130 0 90 2 40 Z", "url(#hw)", 3) + P_("M-84 20 C-92 80 -88 130 -84 190 M-60 30 C-66 90 -52 130 -44 180 M-34 50 C-40 90 -36 120 -30 150", c.hairL, 4, ' opacity=".7"');
  s += fs("M-36 104 L-32 60 C-66 50 -78 14 -76 -14 C-74 -62 -38 -86 4 -86 C44 -86 66 -62 68 -30 C68 -20 65 -13 68 -5 C72 5 " + (w ? "79 12 82 19 C83 25 78 28 72 28" : "82 13 86 21 C88 28 81 31 73 30") + " C72 34 77 37 78 42 C78 46 74 47 " + (m === "snore" ? "66 50 C70 56 74 60 70 66" : "72 49 C76 52 76 57 72 61") + " C68 63 69 67 68 72 C66 82 54 88 42 87 C28 86 20 82 14 78 L20 110 Z", "url(#k" + who + ")", 3);
  s += '<path d="M14 78 C4 74 -8 66 -14 56 L-32 62 L-35 100 C-20 92 0 84 14 78 Z" fill="' + c.skd + '" opacity=".45"/>';
  s += '<ellipse cx="42" cy="30" rx="17" ry="12" fill="#ee6f5c" opacity="' + (w ? .36 : .22) + '"/>';
  if (!w) s += '<path d="M-6 14 L6 16 C10 38 24 50 44 46 C54 39 66 37 76 40 L73 47 L60 51 L73 57 C71 62 69 66 69 72 C66 84 54 90 42 89 C22 88 0 78 -6 48 Z" fill="' + c.hair + '" opacity=".82"/>';
  if (w) s += '<path d="M78 40 C72 38 64 42 60 49 C64 58 70 60 75 57 C77 53 75 50 72 49 C76 47 79 45 78 40 Z" fill="#cf5660"/>';
  if (m === "snore") s += E(68, 53, 9, 9, "#7a2b2b", 2.4); else s += P_(m === "smile" ? "M73 49 C64 51 56 47 51 39" : m === "sad" || m === "mad" ? "M72 49 C64 49 58 52 54 58" : "M73 49 C66 50 62 50 58 48", "#6e2a2a", 4);
  // عين
  if (o.open) s += fs("M36 -4 C44 -18 58 -18 63 -8 C60 2 48 6 36 -4 Z", "#fffaf2", 2.4) + circle(f(54 + (o.look || 0)), -6, 6.4, w ? "#5f7a45" : "#5a3a22", false, 1.4) + circle(55, -7, 2.4, "#140d0a", false, 0) + P_("M34 -5 C44 -20 58 -20 65 -10", DK, 4.4);
  else s += P_("M35 -7 C42 3 56 4 63 -5", DK, 4.4) + (w ? P_("M40 0 l-5 7 M49 3 l-2 8 M58 1 l3 7", DK, 3) : "");
  s += P_(m === "mad" ? "M34 -30 L64 -18" : m === "sad" ? "M34 -24 Q48 -34 64 -32" : "M34 -27 Q50 -38 66 -28", c.hair, w ? 5 : 8);
  // شعر
  if (w) s += fs("M70 -32 C60 -52 40 -54 26 -42 C8 -26 10 8 0 36 C-10 64 -24 70 -38 66 C-76 60 -98 30 -98 -14 C-96 -72 -50 -104 8 -102 C56 -100 82 -70 70 -32 Z", "url(#hw)", 3) + P_("M52 -64 C20 -78 -30 -66 -52 -20 M30 -62 C0 -56 -24 -28 -26 20 M-70 -50 C-86 -20 -82 20 -66 44", c.hairL, 4, ' opacity=".8"');
  else s += fs("M-12 12 C-10 -4 -2 -14 6 -12 C10 -30 18 -42 32 -44 C48 -46 62 -46 70 -36 C76 -52 74 -66 66 -74 C66 -88 48 -102 28 -98 C10 -110 -24 -106 -38 -94 C-62 -88 -82 -64 -82 -38 C-94 -14 -84 22 -66 40 C-58 50 -46 56 -36 58 C-32 42 -28 30 -26 16 Z", "url(#hm)", 3) + P_("M58 -70 C40 -82 18 -78 0 -66 M30 -84 C0 -92 -36 -76 -54 -44 M-64 -24 C-66 0 -58 20 -46 34", c.hairL, 4, ' opacity=".7"');
  s += fs("M-22 2 C-26 -12 -8 -18 -2 -6 C2 4 -6 12 -8 22 C-14 30 -22 24 -20 14 Z", c.skin, 2.6) + P_("M-16 0 q8 -6 8 4 q-4 4 -4 10", c.skd, 2.4) + (w ? circle(-12, 28, 4.4, "#fff3c8", false, 1.6) : "");
  return s;
}
// ── الجسم ── بوز: tr ميل الجذع، hd ميل الراس، th/sh زوايا الرجلين (1 القريبة)، h1/h2 مكان الإيد، e1/e2 اتجاه الكوع، a1/a2 زاوية الكف
var PS = {
  side: { tr: -92, hd: 4, th1: 50, sh1: 128, th2: 66, sh2: 112, h1: [92, -262], h2: [86, -318], e1: 1, e2: 1, a1: -70, a2: -80 },
  hugs: { tr: -94, hd: 8, th1: 30, sh1: 140, th2: 44, sh2: 128, h1: [66, -130], h2: [60, -160], e1: 1, e2: 1, a1: -160, a2: -150 },   // متكوّر ومكشر
  strt: { tr: -90, hd: 2, th1: 76, sh1: 104, th2: 84, sh2: 98, h1: [88, -250], h2: [84, -316], e1: 1, e2: 1, a1: -60, a2: -80 },
  spoon: { tr: -92, hd: 4, th1: 52, sh1: 124, th2: 64, sh2: 112, h1: [150, -120], h2: [110, -330], e1: 1, e2: 1, a1: 10, a2: -60 },
  reach: { tr: -90, hd: 2, th1: 62, sh1: 116, th2: 76, sh2: 104, h1: [170, -150], h2: [84, -316], e1: 1, e2: 1, a1: 0, a2: -80 }
};
function mixP(A, B, k) { k = clamp(k); var P = {}, j; for (j in A) P[j] = A[j].length ? [lerp(A[j][0], B[j][0], k), lerp(A[j][1], B[j][1], k)] : lerp(A[j], B[j], k); return P; }
function wP(P, o) { var q = {}, j; for (j in P) q[j] = P[j]; for (j in o) q[j] = o[j]; return q; }
// بيرجع {b: كل الجسم، a: الدراع القريب} عشان الدراع يتحط فوق الشريك
function slp(who, P, t, o) {
  o = o || {}; var c = WHO[who], w = who === "w", tl = w ? 192 : 208, TH = w ? 168 : 180, SH_ = w ? 152 : 164, br = Math.sin(t * 1.5 + (w ? 1 : 0)), g = "", H = [0, 0], r = P.tr + 90;
  var S = pt(H, P.tr, tl), sh = pt(S, P.tr + 180, 14), C = pt(pt(S, P.tr + 4, 34), P.tr + P.hd + 6, w ? 48 : 52);
  function leg(a, b, bk) { var K = pt(H, a, TH), A = pt(K, b, SH_), sd = pt(A, b, 6); return footS(sd, b - 90 + (P.ft || 24), c) + limb([H, K, A], w ? [47, 33, 23] : [46, 35, 24], bk ? c.pantD : c.pant, c.pantL) + (c.ln ? P_("M" + f(pt(H, a + 8, 50)[0]) + " " + f(pt(H, a + 8, 50)[1]) + " L" + f(pt(K, a, -10)[0]) + " " + f(pt(K, a, -10)[1]) + " L" + f(pt(A, b, -6)[0]) + " " + f(pt(A, b, -6)[1]), c.pantD, 3, ' opacity=".7"') : dotsL(H, K, A, c)); }
  function arm(h, e, a, bk) { var q = ik(sh, h, w ? 98 : 106, w ? 92 : 100, e), E_ = q[0], W = q[1], col = bk ? c.topD : c.top; return handS(W, a, c, w ? .86 : 1) + (w ? limb([sh, E_, W], [25, 21, 17], col, bk ? null : c.topL) + "" : limb([E_, W], [20, 14], c.skin) + limb([sh, lp(sh, E_, .86)], [30, 26], col, null)); }
  g += arm(P.h2, P.e2, P.a2, 1);
  g += leg(P.th2, P.sh2, 1);
  g += limb([pt(S, P.tr, -10), pt(S, P.tr + 6, 34)], [24, 22], c.skd, null);
  // الجذع
  var k = tl / 200, B = [[-34, -208], [-52, -160 * 1], [-45, -92], [-54, -20], [-50, 30], [-10, 52], [38, 34], [44, -18], [w ? 34 : 42, -74], [(w ? 54 : 47) + 2 * br, -130], [32, -192], [2, -214]].map(function (q) { var a = r / 57.3, x = q[0] * (w ? .94 : 1.04), y = q[1] * k; return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]; });
  var d = closedC(B), L1 = leg(P.th1, P.sh1);
  g += L1 + fs(d, "url(#t" + who + ")", 3) + '<path d="' + d + '" fill="url(#hatch)" opacity=".5"/>';
  g += GG(0, 0, 1, P_("M-50 20 C-20 34 20 32 42 16", c.topD, 3) + P_("M-34 -60 q20 14 44 6 M-38 -110 q14 10 30 8", c.topD, 3, ' opacity=".6"') + (w ? P_("M30 " + f(-188 * k) + " q-16 -14 -26 -24", "#fff4ea", 5) : ""), r);
  g += GG(C[0], C[1], w ? .76 : .8, headS(who, t, o), P.tr + 90 + P.hd);
  return { b: g, a: arm(P.h1, P.e1, P.a1) };
}
function dotsL(H, K, A, c) { var s = "", i; for (i = 1; i < 6; i++) { var p = lp(H, K, i / 6), q = lp(K, A, i / 6); s += circle(p[0] + (i % 2 ? 9 : -9), p[1], 3.4, "#fff", false, 0) + circle(q[0] + (i % 2 ? 6 : -6), q[1], 3, "#fff", false, 0); } return s.replace(/stroke-width="2"/g, 'stroke-width="0"'); }
function closedC(P) { var n = P.length, d = "M" + f(P[0][0]) + " " + f(P[0][1]), i; for (i = 0; i < n; i++) { var a = P[(i + n - 1) % n], b = P[i], c = P[(i + 1) % n], e = P[(i + 2) % n]; d += " C" + f(b[0] + (c[0] - a[0]) / 6) + " " + f(b[1] + (c[1] - a[1]) / 6) + " " + f(c[0] - (e[0] - b[0]) / 6) + " " + f(c[1] - (e[1] - b[1]) / 6) + " " + f(c[0]) + " " + f(c[1]); } return d + " Z"; }
// وضعية = {m:{x,y,sx,r,P}, w:{...}, top:"m"|"w" (مين فوق)}  sx = اتجاه الوش (1 يمين، -1 شمال)
var LAY = {
  back: { m: { x: 258, y: 560, sx: -1, r: 0, P: PS.side }, w: { x: 388, y: 566, sx: 1, r: 0, P: PS.side }, top: "w" },
  backT: { m: { x: 268, y: 560, sx: -1, r: 0, P: PS.side }, w: { x: 366, y: 566, sx: 1, r: 0, P: PS.side }, top: "w" },
  apart: { m: { x: 150, y: 560, sx: -1, r: 0, P: PS.strt }, w: { x: 490, y: 566, sx: 1, r: 0, P: PS.strt }, top: "w" },
  spoon: { m: { x: 210, y: 556, sx: 1, r: 0, P: PS.spoon }, w: { x: 312, y: 580, sx: 1, r: 0, P: PS.side }, top: "w", over: "m" },
  face: { m: { x: 212, y: 560, sx: 1, r: 0, P: PS.strt }, w: { x: 428, y: 566, sx: -1, r: 0, P: PS.strt }, top: "w" },
  tang: { m: { x: 244, y: 556, sx: 1, r: 0, P: wP(PS.strt, { h1: [150, -110], a1: 30, h2: [150, -290], th1: 84, sh1: 96, th2: 72, sh2: 110 }) }, w: { x: 372, y: 592, sx: -1, r: 0, P: wP(PS.strt, { h1: [140, -150], a1: -10, th1: 48, sh1: 120, h2: [70, -250] }) }, top: "w", over: "m" }
};
function mixL(A, B, k) { k = ease(k); function q(a, b) { return { x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), sx: lerp(a.sx, b.sx, k), r: lerp(a.r, b.r, k), P: mixP(a.P, b.P, k) }; } return { m: q(A.m, B.m), w: q(A.w, B.w), top: k < .5 ? A.top : B.top, over: k < .5 ? A.over : B.over }; }
function couple(Y, t, o) {
  o = o || {}; var g = "", R_ = {}, ord = Y.top === "w" ? ["m", "w"] : ["w", "m"];
  ["m", "w"].forEach(function (k) { var q = Y[k], sx = Math.abs(q.sx) < .5 ? (q.sx < 0 ? -.5 : .5) : q.sx, r = slp(k, q.P, t, o[k] || {}); R_[k] = { b: GG(q.x, q.y, 1, r.b, q.r, sx), a: GG(q.x, q.y, 1, r.a, q.r, sx), s: '<ellipse cx="' + f(q.x) + '" cy="' + f(q.y - 30) + '" rx="150" ry="400" fill="url(#cD)"/>' }; });
  g += R_.m.s + R_.w.s;
  ord.forEach(function (k) { g += R_[k].b + (Y.over === k ? "" : R_[k].a) + (o.mid && k === ord[0] ? o.mid : ""); });
  return g + (Y.over ? R_[Y.over].a : "");
}
// ── السرير من فوق ──
function pil(x, y, w, h, col, rot) { var a = w / 2, b = h / 2; return GG(x, y, 1, fs("M" + -a + " " + -b + " C" + -a * .4 + " " + -b * 1.25 + " " + a * .4 + " " + -b * 1.25 + " " + a + " " + -b + " C" + a * .92 + " " + -b * .3 + " " + a * .92 + " " + b * .3 + " " + a + " " + b + " C" + a * .4 + " " + b * 1.25 + " " + -a * .4 + " " + b * 1.25 + " " + -a + " " + b + " C" + -a * .92 + " " + b * .3 + " " + -a * .92 + " " + -b * .3 + " " + -a + " " + -b + " Z", col || "#fbf8f0", 3.4) + P_("M" + -a * .8 + " " + -b * .6 + " q" + a * .2 + " " + b * .4 + " " + a * .1 + " " + b * .9 + " M" + a * .8 + " " + b * .6 + " q" + -a * .2 + " " + -b * .4 + " " + -a * .1 + " " + -b * .9, "#c9c2b4", 4), rot); }
function bedT(t, o) {
  o = o || {}; var s = defsC() + '<rect x="-900" y="-900" width="2440" height="2900" fill="' + (o.floor || "#a87b58") + '"/>', i;
  for (i = 0; i < 12; i++) s += P_("M" + (-500 + i * 140) + " -900 V2000", "#8c6244", 4); s += '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".5"/>';
  s += R(-190, 620, 1020, 760, o.rug || "#c96f5a", 4, 40) + R(-166, 644, 972, 712, "none", 4, 30, ' stroke-dasharray="16 12"');
  [-112, 752].forEach(function (x, k) { s += R(x - 74, 70, 148, 150, "#7a5238", 4, 12) + R(x - 62, 82, 124, 126, "#94664a", 2, 8) + (k ? R(x - 40, 110, 62, 84, "#3f6f9a", 3, 5) + R(x - 32, 118, 46, 68, "#f8f2e4", 0, 2) + circle(x + 42, 110, 14, "#cfe6ee", false, 3) : glo(x, 140, 240, 240, "cY", .75 + .08 * Math.sin(t * 3)) + circle(x, 142, 50, "#f4d27a", false, 4) + circle(x, 142, 22, "#fff3cf", false, 2.4)); });
  s += R(-900, -900, 2440, 930, o.wall || "#dcc9a6", 0) + '<rect x="-900" y="-900" width="2440" height="930" fill="url(#hatch)" opacity=".5"/>' + R(-900, 6, 2440, 26, "#f4ecd8", 3.4);
  s += R(0, 46, 640, 64, "#6b4630", 4, 18) + R(14, 90, 612, 1000, "#35406b", 0, 30) + R(8, 84, 612, 1000, o.sheet || "url(#cS)", 4, 30);
  s += P_("M60 700 q40 60 10 150 M590 640 q-40 70 -10 170 M300 820 q40 30 90 0 M230 440 q-20 40 0 90", "#a9b4d2", 5);
  if (!o.nopil) s += pil(166, 246, 268, 170) + pil(474, 246, 268, 170);
  return s;
}
function quilt(y, t) { return fs("M-4 " + y + " C120 " + (y + 26) + " 220 " + (y - 20) + " 330 " + (y + 8) + " C450 " + (y + 30) + " 540 " + (y - 14) + " 636 " + y + " V1300 H-4 Z", "url(#cQ)", 4) + P_("M0 " + (y + 34) + " C120 " + (y + 60) + " 220 " + (y + 14) + " 330 " + (y + 42) + " C450 " + (y + 64) + " 540 " + (y + 20) + " 632 " + (y + 34), "#dfe6f7", 9) + P_("M110 " + (y + 70) + " q20 80 -10 200 M330 " + (y + 80) + " q-20 80 10 200 M530 " + (y + 70) + " q24 90 0 200", "#48598a", 4); }
function night(k) { return '<rect x="-900" y="-900" width="2440" height="2900" fill="#26306b" opacity="' + f2(.09 * (k == null ? 1 : k)) + '"/><ellipse cx="320" cy="520" rx="720" ry="900" fill="url(#cB)" opacity="' + f2(.75 * (k == null ? 1 : k)) + '"/>'; }
function topV(Y, t, o) { o = o || {}; return bedT(t, o) + (o.under || "") + couple(Y, t, o) + (o.noq ? "" : quilt(o.qy || 900, t)) + (o.over || "") + night(o.nt); }
// كارت صغير فيه سرير: ركن وعرض
function miniB(x, y, w, h, Y, t, o, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var z = w / (o && o.vw || 640), d = "M14 0 H" + (w - 14) + " Q" + w + " 0 " + w + " 14 V" + (h - 14) + " Q" + w + " " + h + " " + (w - 14) + " " + h + " H14 Q0 " + h + " 0 " + (h - 14) + " V14 Q0 0 14 0 Z"; return GG(x + w / 2, y + h / 2, k, '<g transform="translate(' + f(-w / 2) + ' ' + f(-h / 2) + ')">' + '<path d="' + d + '" transform="translate(6 7)" fill="' + INK + '"/>' + clipD(d, GG(w / 2, 0, z, '<g transform="translate(-320 ' + f(-(o && o.vy != null ? o.vy : 90)) + ')">' + topV(Y, t, o) + '</g>')) + '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="5"/></g>'); }
// ── راس من الأمام (منظر من آخر السرير) ──
function headF(who, t, o) {
  o = o || {}; var c = WHO[who], w = who === "w", s = "", m = o.mood || "calm", sn = m === "snore" ? .5 + .5 * Math.sin(t * 2.6) : 0;
  if (w) s += fs("M-20 -96 C-96 -92 -112 -20 -106 40 C-104 84 -132 112 -112 150 C-84 166 -58 140 -60 104 L60 104 C58 140 84 166 112 150 C132 112 104 84 106 40 C112 -20 96 -92 20 -96 Z", "url(#hw)", 3.4) + P_("M-88 10 C-96 60 -104 100 -96 140 M88 10 C96 60 104 100 96 140", c.hairL, 5);
  s += limb([[0, 60], [0, 120]], [32, 36], c.skd, null);
  if (!w) s += E(-77, 6, 15, 22, c.skin, 3) + E(77, 6, 15, 22, c.skin, 3);
  s += fs(w ? "M-70 -20 C-72 -70 -40 -88 0 -88 C40 -88 72 -70 70 -20 C70 30 44 84 0 86 C-44 84 -70 30 -70 -20 Z" : "M-76 -20 C-78 -72 -44 -90 0 -90 C44 -90 78 -72 76 -20 C78 28 64 62 40 80 C20 92 -20 92 -40 80 C-64 62 -78 28 -76 -20 Z", "url(#k" + who + ")", 3.4);
  s += '<ellipse cx="-42" cy="26" rx="17" ry="11" fill="#ee6f5c" opacity=".3"/><ellipse cx="42" cy="26" rx="17" ry="11" fill="#ee6f5c" opacity=".3"/>';
  if (!w) s += '<path d="M-75 6 C-66 30 -50 32 -34 34 C-20 28 20 28 34 34 C50 32 66 30 75 6 C76 40 62 66 40 80 C20 92 -20 92 -40 80 C-62 66 -76 40 -75 6 Z" fill="' + c.hair + '" opacity=".82"/>';
  s += P_("M4 -4 C10 10 12 18 6 20 C0 23 -6 22 -9 19", c.skd, 4);
  [-1, 1].forEach(function (q) { s += o.open ? fs("M" + q * 18 + " -6 C" + q * 24 + " -20 " + q * 46 + " -20 " + q * 52 + " -4 C" + q * 44 + " 6 " + q * 26 + " 6 " + q * 18 + " -6 Z", "#fffaf2", 2.6) + circle(q * 35 + (o.look || 0), -6, 8, w ? "#5f7a45" : "#5a3a22", false, 1.6) + circle(q * 35 + (o.look || 0), -6, 3.4, "#140d0a", false, 0) : P_("M" + q * 18 + " -6 Q" + q * 34 + " 8 " + q * 52 + " -6", DK, 5) + (w ? P_("M" + q * 28 + " 1 l" + q * 2 + " 8 M" + q * 38 + " 1 l" + q * 4 + " 8 M" + q * 47 + " -3 l" + q * 6 + " 6", DK, 3) : ""); s += P_(m === "mad" ? "M" + q * 14 + " -24 L" + q * 52 + " -38" : m === "sad" ? "M" + q * 16 + " -40 L" + q * 52 + " -28" : "M" + q * 16 + " -30 Q" + q * 34 + " -44 " + q * 54 + " -30", c.hair, w ? 6 : 9); });
  if (m === "snore") s += E(0, 54, 15 + 4 * sn, 8 + 11 * sn, "#7a2b2b", 3) + P_("M-9 " + f(58 + 9 * sn) + " q9 -7 18 0", "#d97a7a", 6);
  else if (w) s += fs("M-20 49 C-10 42 -4 44 0 47 C4 44 10 42 20 49 C12 60 -12 60 -20 49 Z", "#cf5660", 2) + P_(m === "sad" || m === "mad" ? "M-20 54 Q0 42 20 54" : "M-22 47 Q0 56 22 47", "#7a2b33", 3); else s += P_(m === "smile" ? "M-24 48 Q0 66 24 48" : m === "sad" || m === "mad" ? "M-20 60 Q0 46 20 60" : "M-18 52 Q0 58 18 52", "#f0b79a", 6);
  if (w) s += fs("M-4 -92 C-50 -100 -84 -66 -80 0 C-66 -12 -50 -44 -4 -66 C50 -44 66 -12 80 0 C84 -66 50 -100 -4 -92 Z", "url(#hw)", 3.2) + P_("M-60 -50 C-46 -70 -26 -80 -8 -82 M60 -50 C46 -70 26 -80 8 -82", c.hairL, 4); else s += fs("M-79 -8 C-90 -60 -66 -104 -20 -106 C0 -118 50 -108 62 -92 C84 -78 88 -40 79 -8 C74 -24 68 -40 60 -50 C30 -40 -20 -44 -46 -58 C-62 -48 -72 -30 -79 -8 Z", "url(#hm)", 3.2) + P_("M-50 -74 C-20 -92 20 -90 48 -74 M-62 -50 C-56 -70 -40 -84 -20 -92", c.hairL, 4);
  return s;
}
function moonW(x, y, w, h, t) { var i, g = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="url(#cN)"/>'; for (i = 0; i < 12; i++) g += '<circle cx="' + f(x + hash(i) * w) + '" cy="' + f(y + hash(i + 20) * h) + '" r="' + f(1.6 + 2 * hash(i + 5)) + '" fill="#fff6d8" opacity="' + f2(.4 + .6 * Math.abs(Math.sin(t * 1.4 + i))) + '"/>'; g += fs("M" + (x + w * .7) + " " + (y + 24) + " a34 34 0 1 0 22 58 a28 28 0 1 1 -22 -58 Z", "#ffe9a8", 2.6); return R(x - 14, y - 14, w + 28, h + 28, "#8c5c3c", 4, 6) + g + P_("M" + (x + w / 2) + " " + y + " V" + (y + h) + " M" + x + " " + (y + h / 2) + " H" + (x + w), "#8c5c3c", 9) + R(x - 30, y + h + 12, w + 60, 18, "#8c5c3c", 3.4, 4); }
// السرير من آخره: راسين على المخدات ولحاف. o.m/o.w: خيارات الراس، dx تقارب
function bedFr(t, o) {
  o = o || {}; var bm = 5 * Math.sin(t * 1.5), bw = 5 * Math.sin(t * 1.5 + (o.sync ? 0 : 1.6)), dx = o.dx == null ? 118 : o.dx, s = defsC() + '<rect x="-900" y="-900" width="2440" height="2900" fill="' + (o.wall || "#56618f") + '"/>', i;
  for (i = 0; i < 16; i++) s += P_("M" + (-500 + i * 110) + " -900 V720", "#4b5582", 5);
  s += '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".5"/>' + (o.back || (moonW(400, 110, 180, 200, t) + R(70, 130, 170, 130, "#6b4630", 4, 4) + R(84, 144, 142, 102, "#f4e7cf", 2.4) + ht(155, 198, .7, ROSE)));
  s += R(-900, 980, 2440, 900, "#8a6247", 0) + line(-900, 980, 1540, 980, INK, 4);
  s += R(-20, 420, 680, 420, "#7a4f36", 4.4, 46) + R(8, 448, 624, 380, "#946247", 3, 30) + P_("M164 450 V700 M320 450 V700 M476 450 V700", "#6b4430", 5);
  s += R(-14, 660, 668, 250, "#eef1fa", 4, 20) + pil(168, 600, 300, 180) + pil(472, 600, 300, 180);
  var mm = o.m || {}, ww = o.w || {};
  s += GG(320 - dx, 592 + bm * .3, 1.02, headF("m", t, mm), mm.rot || 0) + GG(320 + dx, 600 + bw * .3, .96, headF("w", t, ww), ww.rot || 0);
  s += o.mid || "";
  s += fs("M-26 760 C40 " + f(706 + bm) + " 110 " + f(686 + bm) + " " + f(320 - dx) + " " + f(688 + bm) + " C" + f(320 - dx * .35) + " " + f(690 + bm) + " 300 728 320 730 C340 728 " + f(320 + dx * .35) + " " + f(694 + bw) + " " + f(320 + dx) + " " + f(692 + bw) + " C540 " + f(690 + bw) + " 610 710 666 760 V1030 H-26 Z", "url(#cQ)", 4.4) + P_("M-20 800 C40 " + f(746 + bm) + " 110 " + f(726 + bm) + " " + f(320 - dx) + " " + f(728 + bm) + " C" + f(320 - dx * .35) + " 730 300 768 320 770 C340 768 " + f(320 + dx * .35) + " " + f(734 + bw) + " " + f(320 + dx) + " " + f(732 + bw) + " C540 730 610 750 660 800", "#dfe6f7", 11) + P_("M100 780 q20 100 -10 240 M250 790 q-10 110 10 230 M390 790 q20 100 0 230 M550 780 q-20 110 10 240", "#48598a", 4.4);
  s += R(-30, 1024, 700, 30, "#6b4630", 4, 8);
  return s + (o.over || "") + night(o.nt == null ? .8 : o.nt);
}
// ── كف كبير من فوق (ضهر الإيد)، صوابعه ناحية +x ──  sp: فتحة الصوابع
function bigH(who, sp, o) {
  var c = WHO[who], s = "", i, sl = who === "w" ? c.top : null, k = who === "w" ? .88 : 1; sp = sp == null ? 1 : sp;
  s += limb([[-420, 0], [-70, 0]], who === "w" ? [78, 66] : [62, 48], sl || c.skin, null, 3.6) + (sl ? R(-92, -72, 34, 144, c.topL, 3.6, 12) + limb([[-62, 0], [-40, 0]], [42, 44], c.skin, null, 3.6) : "");
  s += limb([[10, -58], [78, -108 - 8 * sp], [128, -118 - 20 * sp]], [30, 22, 17], c.skin, null, 3.6) ;
  var F_ = [[-44, -9, 128], [-15, -2, 146], [15, 4, 136], [43, 12, 108]];
  F_.forEach(function (q) { var b = [112, q[0]], m = pt(b, q[1] * sp, q[2] * .5), e = pt(b, q[1] * sp + 2, q[2]); s += limb([b, m, e], [19, 17, 14], c.skin, null, 3.6) + GG(e[0], e[1], 1, fs("M-8 -8 C4 -11 13 -8 13 0 C13 8 4 11 -8 8 Z", who === "w" ? "#d9485c" : "#f8dcc6", 2), q[1] * sp) + P_("M" + f(m[0] - 4) + " " + f(m[1] - 7) + " q5 7 0 14", c.skd, 3); });
  s += fs("M-60 -44 C-20 -62 50 -70 112 -62 C130 -40 132 40 112 60 C50 68 -20 60 -60 44 Z", c.skin, 0) + P_("M-50 -46 C-20 -60 0 -62 14 -64 M-50 46 C-10 60 50 68 112 62", DK, 3.6) + P_("M84 -40 q12 2 20 -2 M86 -12 q12 2 20 -2 M86 18 q12 2 20 -2 M84 42 q10 2 18 -2", c.skd, 4) + P_("M-10 -30 C20 -30 50 -38 76 -40 M-10 0 C20 2 50 -8 78 -12 M-10 24 C20 28 50 20 78 18", c.skd, 3, ' opacity=".5"');
  if (who === "w" && !(o && o.noring)) s += R(128, 4, 12, 30, "#f0c04a", 2.4, 4) + circle(134, 2, 7, "#dff4fa", false, 2);
  return GG(0, 0, k, s);
}
// مقياس سعادة: قلب بيتملّي
var HM = 0;
function heartM(x, y, s, p, t, col, k, txt) { k = pop(k); if (k <= 0) return ""; var d = "M0 96 C-150 -6 -128 -118 -60 -118 C-20 -118 0 -86 0 -68 C0 -86 20 -118 60 -118 C128 -118 150 -6 0 96 Z", yy = lerp(96, -118, p), w = "M-160 " + f(yy) + " q40 " + f(-12 * Math.sin(t * 3)) + " 80 0 t80 0 t80 0 t80 0 V120 H-160 Z"; return GG(x, y, s * k, '<path d="' + d + '" transform="translate(7 8)" fill="' + INK + '"/>' + fs(d, "#fff6ee", 0) + clipD(d, '<path d="' + w + '" fill="' + col + '"/>' + P_("M-82 -74 q8 -20 28 -20", "#fff", 11, ' opacity=".7"')) + P_(d, INK, 6) + '<text x="0" y="18" text-anchor="middle" style="font:900 74px Noto Sans Arabic;fill:#fff;stroke:#2a2622;stroke-width:11px;paint-order:stroke">' + (txt || Math.round(p * 100) + "%") + '</text>'); }
// مسطرة/متر أفقي
function tapeM(x1, x2, y, k, t) { var x = lerp(x1, x2, k), s = R(x1, y - 26, Math.max(1, x - x1), 52, "#ffd24a", 4, 4), i, n = Math.floor((x - x1) / 14); for (i = 1; i < n; i++) s += line(x1 + i * 14, y - 26, x1 + i * 14, y - 26 + (i % 5 ? 14 : 26), INK, 3); return s + R(x - 6, y - 32, 12, 64, "#9aa4ab", 3, 3) + R(x1 - 56, y - 44, 70, 88, "#d8452f", 4, 16) + circle(x1 - 22, y, 20, "#f8f2e4", false, 4); }
function stormC(x, y, s, t, k) { k = pop(k); if (k <= 0) return ""; var fl = Math.sin(t * 9) > .2, g = (fl ? fs("M-6 50 L-46 128 L-14 122 L-34 190 L40 96 L6 102 L26 50 Z", "#ffd24a", 4) : "") + fs("M-120 50 C-170 44 -168 -20 -116 -22 C-112 -76 -40 -92 -10 -54 C24 -96 104 -74 104 -20 C156 -18 158 48 112 52 Z", "#4c4f68", 4.4) + P_("M-90 20 q30 18 60 0 M10 4 q34 20 66 -2", "#7c8099", 6), i; return GG(x, y + 5 * Math.sin(t * 2), s * k, g); }
function zz(x, y, t, n, col, s) { var g = "", i; n = n || 3; for (i = 0; i < n; i++) { var p = wrap(t * .4 + i / n, 0, 1); g += '<g opacity="' + f2(Math.sin(p * 3.14)) + '">' + GG(x + p * 60 + 8 * Math.sin(p * 9), y - p * 130, (.5 + p * .8) * (s || 1), '<text text-anchor="middle" style="font:900 64px Noto Sans Arabic;fill:' + (col || "#fff") + ';stroke:#2a2622;stroke-width:8px;paint-order:stroke">Z</text>', -12) + '</g>'; } return g; }
function catT(x, y, s, t) { var b = 1 + .025 * Math.sin(t * 2); return GG(x, y, s, P_("M52 52 C96 76 70 112 20 104 C-4 100 -30 96 -52 84", DK, 30) + P_("M52 52 C96 76 70 112 20 104 C-4 100 -30 96 -52 84", "#e08a3c", 23) + '<g transform="scale(' + f2(b) + ')">' + fs("M-70 30 C-80 -40 -20 -80 36 -62 C92 -42 92 50 40 76 C-4 92 -60 80 -70 30 Z", "#ee9a48", 4) + P_("M20 -62 q-4 20 8 34 M50 -52 q-10 18 2 34 M76 -20 q-22 6 -24 20", "#b9611f", 8) + '</g>' + fs("M-78 20 L-92 -26 L-56 -14 C-44 -18 -32 -18 -22 -14 L8 -30 L2 18 C2 48 -20 60 -40 60 C-62 60 -80 46 -78 20 Z", "#f3a957", 4) + P_("M-62 22 q8 8 16 0 M-28 22 q8 8 16 0 M-42 36 q4 5 8 0", DK, 4) + P_("M-82 34 h-26 M-80 44 l-24 8 M4 34 h24 M2 44 l22 8", DK, 2.4) + P_("M-50 -6 v12 M-38 -8 v14 M-26 -6 v12", "#b9611f", 5)); }
function spB(x, y, w, h, k, inner, tail) { k = pop(k); if (k <= 0) return ""; var q = tail || -1, d = "M" + -w / 2 + " " + (-h / 2 + 30) + " q0 -30 30 -30 H" + (w / 2 - 30) + " q30 0 30 30 V" + (h / 2 - 30) + " q0 30 -30 30 H" + (q * w * .2 + 22) + " L" + q * w * .36 + " " + (h / 2 + 44) + " L" + (q * w * .2 - 22) + " " + h / 2 + " H" + (-w / 2 + 30) + " q-30 0 -30 -30 Z"; return GG(x, y, k, '<path d="' + d + '" transform="translate(5 6)" fill="' + INK + '"/>' + fs(d, "#fffdf6", 4) + inner); }
function plain(c, c2) { return defsC() + '<rect x="-900" y="-900" width="2440" height="2900" fill="' + c + '"/><rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)" opacity=".4"/>' + (c2 ? '<circle cx="320" cy="500" r="400" fill="' + c2 + '"/>' : ""); }
