// ══ رسومات فيديو «تعليم المشي»: طفل بيمشي من الجنب tod()/stT()، ومن قدام وضهر fv()، وعمود فقري منوّر، وقطاع الكوع، وكنبة ══
var ROMP = "#9b86c9", ROMPD = "#7a66a8", CURLH = "#2a2322", TL = {}, L1 = 60, L2 = 56, A1 = 56, A2 = 50, SPR = "#e8412f", SPG = "#4aa84a";
var KID = { c: ROMP, cd: ROMPD, hair: CURLH, st: 1 }, KID2 = { c: "#8fa9d6", cd: "#6f8abc", hair: "#a5672f" };
// راس الطفل: شكل headB وفوقها شعر كيرلي
// شعر ناعم من الجنب: قصة قصيرة بغرة على الجبهة
function headS(t, mood, hair) {
  var sv = HAIRP; HAIRP = hair; var g = headB(t, { mood: mood }), hl = mix(hair, "#ffffff", 0.3); HAIRP = sv;
  g += '<path d="M-52 -34 C-74 -44 -88 -76 -82 -106 C-74 -146 -28 -164 18 -158 C52 -154 74 -136 77 -110 C76 -100 72 -94 66 -90 C64 -98 60 -102 56 -104 C56 -96 52 -90 46 -86 C44 -94 40 -100 34 -102 C34 -92 28 -86 22 -84 C20 -92 16 -98 10 -100 C10 -84 6 -74 -2 -68 C-16 -70 -24 -60 -24 -46 C-30 -36 -42 -30 -52 -34 Z" fill="' + hair + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  g += P_("M-4 -156 C-14 -172 -2 -182 8 -176 M2 -157 C2 -170 14 -174 20 -168", hair, 6) + P_("M-66 -96 C-58 -124 -34 -140 -6 -142 M-60 -74 C-58 -94 -46 -112 -28 -120 M14 -140 C34 -138 50 -130 58 -118", hl, 2.6);
  return g;
}
function headT(t, mood, hair) {
  if (hair === KID.hair) return headS(t, mood, hair);
  var g = headB(t, { mood: mood }), C = [[-66, -62, 17], [-74, -84, 19], [-66, -108, 21], [-46, -126, 22], [-20, -140, 22], [8, -146, 21], [34, -140, 19], [54, -124, 16], [-42, -96, 24], [-14, -114, 24], [16, -122, 20], [-52, -74, 18], [-34, -72, 13]];
  C.forEach(function (c) { g += circle(c[0], c[1], c[2], hair, false, 2.6); }); C.forEach(function (c) { g += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + (c[2] - 1) + '" fill="' + hair + '"/>'; });
  C.forEach(function (c, i) { if (i < 11) g += '<path d="M' + (c[0] - 9) + ' ' + (c[1] + 3) + ' a9 9 0 1 1 13 6" stroke="' + mix(hair, "#ffffff", 0.28) + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>'; });
  return g;
}
function dotsT() { var g = ""; for (var i = 0; i < 7; i++) for (var j = 0; j < 5; j++) g += circle(-44 + j * 22 + (i % 2) * 11, -106 + i * 21, 4.6, "#f8f2e4", false, 0); return g; }
function spineG(P, col, k, t) {   // فقرات على خط P، وتوهج بلون col
  var d = smooth(P), g = "", pu = 0.85 + 0.15 * Math.sin(t * 5), c = mix(BONEX, col, k * 0.85); if (k > 0) g += op(k * pu, P_(d, col, 50, ' opacity=".22"') + P_(d, col, 34, ' opacity=".35"'));
  for (var i = 0; i < 13; i++) { var p = i / 12, q = along(P, p), a = along(P, Math.max(0, p - 0.04)), b = along(P, Math.min(1, p + 0.04)), an = Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.3 + 90, w = lerp(20, 13, p); g += G(q[0], q[1], 1, R(-w / 2, -4, w, 8, c, 1.4, 2.6) + '<path d="M' + f(-w / 2) + ' 0 l-6 3" stroke="' + INK + '" stroke-width="2"/>', an); }
  return g;
}
// الطفل من الجنب. الصفر عند الحوض، وشه يمين. o: lean, na, ha, f1/f2 كعب محلي [x,y,زاوية] أو l1/l2 زوايا، h1/h2 إيدين في العالم أو a1/a2 زوايا، x=شفاف، sp=[لون,قوة]، mus={belly,back,leg}
function tod(x, y, s, t, o) {
  o = o || {}; var K = o.kid || KID, X = o.x, fl = o.flip ? -1 : 1, lean = o.lean || 0, na = o.na == null ? lean * 0.6 : o.na, ha = o.ha == null ? lean * 0.4 : o.ha, up = o.up || 0, m = o.mus || {}, sk = SKINB, skf = "#e3b08f", g = "";
  var S = rotP([2, -92 - 16 * up], lean), J = add(rotP([0, -112], lean), -90 + na, 18), loc = function (p) { return [(p[0] - x) / s * fl, (p[1] - y) / s]; }, wld = function (p) { return [x + p[0] * s * fl, y + p[1] * s]; };
  var arm = function (n) {
    var far = n === 2, A = o["a" + n], e, w, a; if (o["h" + n]) { var q = ik(S, loc(o["h" + n]), A1, A2, o.be || 1); e = q[0]; w = q[1]; a = q[2]; } else { A = A || [80, 60]; e = add(S, A[0], A1); w = add(e, A[1], A2); a = A[1]; }
    TL["h" + n] = wld(add(w, a, 8)); var r = limb2(S, e, w, 25, 21, 16, X ? (far ? "#e6ae96" : XS) : (far ? skf : sk)); if (X) r += bpath([S, e], BONEX, 5) + bpath([e, w], BONEX, 4.4); else r += '<path d="' + taperPath(S, lp(S, e, 0.45), 30, 28) + '" fill="' + (far ? K.cd : K.c) + '" stroke="' + INK + '" stroke-width="2.2"/><circle cx="' + f(S[0]) + '" cy="' + f(S[1]) + '" r="13" fill="' + (far ? K.cd : K.c) + '"/>';
    return r + G(w[0], w[1], 1, E(8, 0, 13, 10, far ? skf : sk, 2) + '<path d="M12 -4 h8 M12 1 h9" stroke="' + INK + '" stroke-width="1.4"/>', a);
  };
  var leg = function (n) {
    var far = n === 2, H = [far ? 5 : -2, 2], F = o["f" + n], kn, an, fa; if (F) { var q = ik(H, F, L1, L2, -1); kn = q[0]; an = q[1]; fa = F[2] || 0; } else { var A = o["l" + n] || [88, 92]; kn = add(H, A[0], L1); an = add(kn, A[1], L2); fa = A[2] == null ? A[1] - 90 : A[2]; }
    var r = limb2(H, kn, an, 42, 31, 21, X ? (far ? "#e6ae96" : XS) : (far ? skf : sk)); if (X) { if (o.lg) r += op(o.lg[1] * (0.8 + 0.2 * Math.sin(t * 5)), P_("M" + H + " L" + kn, o.lg[0], 38, ' opacity=".4"')); r += bpath([H, kn], o.lg ? mix(BONEX, o.lg[0], o.lg[1] * 0.85) : BONEX, 7.5) + bpath([kn, an], BONEX, 6) + circle(kn[0], kn[1], 7, BONEX, false, 1.6); }
    TL["f" + n] = wld(an); if (m.leg && !far) r += op(m.leg, '<path d="' + taperPath(lp(H, kn, 0.2), lp(H, kn, 0.9), 30, 18) + '" fill="' + SPG + '" opacity=".6"/><path d="' + taperPath(lp(kn, an, 0.12), lp(kn, an, 0.7), 22, 10) + '" fill="' + SPG + '" opacity=".6"/>');
    r += '<path d="' + taperPath(H, lp(H, kn, 0.55), 47, 42) + '" fill="' + (far ? K.cd : K.c) + '" stroke="' + INK + '" stroke-width="2.4"' + (X ? ' opacity=".55"' : "") + '/>' + (X ? "" : '<circle cx="' + f(H[0]) + '" cy="' + f(H[1]) + '" r="22.5" fill="' + (far ? K.cd : K.c) + '"/>');
    return r + G(an[0], an[1], 1, '<path d="M-10 -9 C4 -12 20 -8 29 0 C32 8 20 12 -4 11 C-13 8 -13 -2 -10 -9 Z" fill="' + (far ? skf : sk) + '" stroke="' + INK + '" stroke-width="2.2"/><path d="M22 1 v5 M17 -1 v5" stroke="' + INK + '" stroke-width="1.3"/>' + (X ? footB(o.ft, t) : ""), fa);
  };
  g += arm(2) + leg(2);
  var hb = add(J, na - 90, -2); g += limb2(rotP([-1, -104], lean), lp(rotP([0, -112], lean), J, 0.5), hb, 34, 31, 29, sk);
  var TB = "M-19 -114 C-36 -108 -40 -84 -36 -52 C-34 -30 -42 -6 -32 20 C-20 30 18 30 30 18 C46 0 48 -26 42 -52 C38 -86 32 -108 17 -116 Z", b = "";
  b += '<path d="' + TB + '" fill="' + (X ? XS : K.c) + '" stroke="' + INK + '" stroke-width="2.6"/>';
  if (!X) b += (K.st ? clipD(TB, dotsT()) : clipD(TB, [0, 1, 2, 3, 4, 5].map(function (i) { return '<path d="M-60 ' + (-98 + i * 22) + ' q60 14 120 0" stroke="#f8f2e4" stroke-width="6" fill="none"/>'; }).join(""))) + '<path d="' + TB + '" fill="url(#hatch)" opacity=".3"/>';
  else {
    b += clipD(TB, '<path d="M-60 -20 C-20 -6 20 -6 60 -22 V40 H-60 Z" fill="' + K.c + '" opacity=".6"/>');
    for (var i = 0; i < 6; i++) { var yy = -98 + i * 11, rd = "M-20 " + yy + " C-8 " + (yy + 11) + " 16 " + (yy + 15) + " " + f(29 - Math.abs(i - 3) * 2) + " " + (yy + 8); b += P_(rd, XSE, 6) + P_(rd, BONEX, 3.8); }
    if (m.belly) b += op(m.belly, '<path d="M30 -46 C42 -26 40 -4 26 14 C16 6 20 -30 30 -46 Z" fill="' + SPG + '" stroke="#2f7a34" stroke-width="2"/><path d="M27 -30 h11 M25 -14 h14 M25 0 h9" stroke="#e6f5dc" stroke-width="2.4"/>');
    b += '<path d="M-28 -4 C-8 8 14 8 28 -6 C32 10 20 24 2 22 C-16 26 -30 12 -28 -4 Z" fill="' + (o.lg ? mix(BONEX, o.lg[0], o.lg[1] * 0.85) : BONEX) + '" stroke="' + XSE + '" stroke-width="2"/>' + (o.lg ? op(o.lg[1] * 0.5, '<ellipse cx="0" cy="8" rx="42" ry="28" fill="' + o.lg[0] + '" opacity=".6"/>') : "");
    if (m.back) b += op(m.back, '<path d="M-34 -96 C-40 -60 -38 -30 -36 6 L-26 4 C-28 -30 -28 -60 -24 -96 Z" fill="' + SPG + '" stroke="#2f7a34" stroke-width="2"/>');
  }
  g += '<g transform="rotate(' + f(lean) + ')">' + b + '</g>' + leg(1);
  if (X) g += spineG([[-12, 8], [-20, -20], [-17, -50], [-20, -80], [-12, -106]].map(function (p) { return rotP(p, lean); }).concat([J]), o.sp ? o.sp[0] : BONEX, o.sp ? o.sp[1] : 0, t);
  g += G(J[0], J[1], 0.64, headT(t, o.mood || "calm", K.hair), ha) + arm(1);
  TL.head = wld(add(J, -90 + ha, 46)); TL.S = wld(S); TL.hip = [x, y];
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f((o.rot || 0)) + ') scale(' + f3(s * fl) + ' ' + f3(s) + ')">' + g + '</g>';
}
function wFoot(p, A, h) { p = wrap(p, 0, 1); return p < 0.5 ? [lerp(A, -A, p * 2), 0] : [lerp(-A, A, ease(p * 2 - 1)), h * Math.sin((p * 2 - 1) * Math.PI)]; }
// طفل واقف على رجليه عند X. o.lean ميل الجسم كله من القدم، tip على طراطيف صوابعه، w = سعة الخطوة، ph = طور المشي
function stT(X, FL, s, t, o) {
  o = Object.assign({}, o); var fl = o.flip ? -1 : 1, L = 111, le = o.lean || 0, tip = o.tip || 0, a = rotP([0, L], le), ah = lerp(11, 25, tip), w = o.w || 0, p = o.ph == null ? t / 0.9 : o.ph, F1 = w ? wFoot(p, w, 13) : [-3, 0], F2 = w ? wFoot(p + 0.5, w, 13) : [7, 0], bob = w ? 2 * Math.abs(Math.sin(p * Math.PI * 2)) : 0, fa = 46 * tip;
  o.f1 = [a[0] + F1[0], a[1] - F1[1] + bob, fa + F1[1]]; o.f2 = [a[0] + F2[0], a[1] - F2[1] + bob, fa + F2[1]];
  var y = FL - (a[1] + ah + bob) * s, x = X - a[0] * s * fl; return E(X + 6, FL + 3, 46 * s, 7 * s, "#a98d62", 0, ' opacity=".5"') + tod(x, y, s, t, o);
}
// الطفل من قدام أو من ضهره. الصفر على الأرض
function fv(x, y, s, t, o) {
  o = o || {}; var K = o.kid || KID, X = o.x, g = "", p = (o.ph == null ? t / 0.9 : o.ph) * Math.PI * 2, w = o.w || 0, sx = o.side || 0, sq = o.sq || 0, back = o.back, sw = w ? 4 * Math.sin(p) : 0, hy = -120 + 62 * sq;
  var lg = function (d) { var l = w * Math.max(0, Math.sin(p) * d), H = [d * 20 + sw, hy], an = [d * (24 + sx) , -12 - l], kn = [d * (30 + sx * 0.6 + 26 * sq) + sw * 0.5, lerp(hy, -12, 0.5) - l * 0.7], r = limb2(H, kn, an, 42, 31, 22, X ? XS : SKINB); if (X) r += bpath([H, kn], BONEX, 7.5) + bpath([kn, an], BONEX, 6) + circle(kn[0], kn[1], 7, BONEX, false, 1.6); r += '<path d="' + taperPath(H, lp(H, kn, 0.6), 48, 44) + '" fill="' + K.c + '" stroke="' + INK + '" stroke-width="2.4"' + (X ? ' opacity=".55"' : "") + '/>'; return r + (back ? E(an[0] + d * 2, an[1] + 5, 14, 9, SKINB, 2.2) : E(an[0] + d * 4, an[1] + 5, 17, 10, SKINB, 2.2) + [-8, -2, 4, 10].map(function (q) { return circle(an[0] + d * 4 + q, an[1] + 11, 3.4, SKINB, false, 1.2); }).join("")); };
  var S = function (d) { return [d * 36 + sw * 0.6, hy - 92]; }, ar_ = function (d) { var h = d < 0 ? o.hl : o.hr, q = ik(S(d), h ? [(h[0] - x) / s, (h[1] - y) / s] : [d * (126 + 4 * Math.sin(t * 5)), hy - 128 - 12 * Math.sin(t * 5 + d)], A1, A2, d), r = limb2(S(d), q[0], q[1], 26, 21, 16, X ? XS : SKINB); if (X) r += bpath([S(d), q[0]], BONEX, 5) + bpath([q[0], q[1]], BONEX, 4.4); else r += '<path d="' + taperPath(S(d), lp(S(d), q[0], 0.45), 32, 28) + '" fill="' + K.c + '" stroke="' + INK + '" stroke-width="2.2"/>'; return r + G(q[1][0], q[1][1], 1, E(8, 0, 13, 11, SKINB, 2) + '<path d="M13 -5 h7 M14 0 h8 M13 5 h7" stroke="' + INK + '" stroke-width="1.4"/>', q[2]); };
  g += lg(-1) + lg(1); if (back) g += ar_(-1) + ar_(1);
  var TB = "M-18 -112 C-44 -112 -52 -96 -46 -58 C-44 -34 -50 -6 -42 18 C-26 32 26 32 42 18 C50 -6 44 -34 46 -58 C52 -96 44 -112 18 -112 Z", b = '<path d="' + TB + '" fill="' + (X ? XS : K.c) + '" stroke="' + INK + '" stroke-width="2.6"/>';
  if (!X) b += (K.st ? clipD(TB, dotsT()) : clipD(TB, [0, 1, 2, 3, 4, 5].map(function (i) { return '<path d="M-60 ' + (-94 + i * 22) + ' q60 12 120 0" stroke="#f8f2e4" stroke-width="6" fill="none"/>'; }).join(""))) + '<path d="' + TB + '" fill="url(#hatch)" opacity=".3"/>';
  else { b += clipD(TB, '<rect x="-60" y="-16" width="120" height="60" fill="' + K.c + '" opacity=".6"/>'); for (var i = 0; i < 6; i++) [-1, 1].forEach(function (d) { var yy = -100 + i * 12, rd = "M" + d * 5 + " " + yy + " C" + d * 24 + " " + (yy - 6) + " " + d * 42 + " " + (yy + 2) + " " + d * (36 - Math.abs(i - 3)) + " " + (yy + 15) + (i < 4 ? " Q" + d * 24 + " " + (yy + 20) + " " + d * 14 + " " + (yy + 16) : ""); b += P_(rd, XSE, 5.6) + P_(rd, BONEX, 3.4); }); b += '<path d="M0 2 C-14 -8 -36 -10 -36 2 C-34 18 -16 26 0 18 C16 26 34 18 36 2 C36 -10 14 -8 0 2 Z" fill="' + BONEX + '" stroke="' + XSE + '" stroke-width="2"/>' + spineG([[0, 6], [0, -50], [0, -112]], o.sp ? o.sp[0] : BONEX, o.sp ? o.sp[1] : 0, t); }
  g += R(-13 + sw, hy - 126, 26, 26, SKINB, 2.2) + G(sw * 0.8, hy, 1, b);
  var hd = "", m = o.mood || "smile", C = [];
  if (back) hd = E(-50, 2, 9, 13, SKINB, 2.2) + E(50, 2, 9, 13, SKINB, 2.2);
  else {
    hd = E(-50, 4, 9, 13, SKINB, 2.2) + E(50, 4, 9, 13, SKINB, 2.2) + '<path d="M0 -58 C36 -58 52 -32 50 2 C50 36 26 54 0 54 C-26 54 -50 36 -50 2 C-52 -32 -36 -58 0 -58 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.6"/>';
    var bl = wrap(t, 0, 2.9) < 0.12; hd += [-20, 20].map(function (e) { return (bl ? line(e - 7, 4, e + 7, 4, INK, 3) : E(e, 4, 8.5, 9.5, "#fff", 1.8) + circle(e, 5, 5.6, "#4a3020", false, 0) + circle(e + 2, 3, 1.9, "#fff", false, 0)) + P_("M" + (e - 9) + " -14 q9 -6 18 0", K.hair, 3.2); }).join("") + P_("M-4 16 q4 4 8 0", INK, 2.2) + '<ellipse cx="-33" cy="22" rx="9" ry="6" fill="#ee8f7a" opacity=".5"/><ellipse cx="33" cy="22" rx="9" ry="6" fill="#ee8f7a" opacity=".5"/>' + (m === "smile" ? '<path d="M-15 25 C-6 30 6 30 15 25 C14 40 6 44 0 44 C-6 44 -14 40 -15 25 Z" fill="#8a3a34" stroke="' + INK + '" stroke-width="1.8"/><path d="M-7 39 q7 -5 14 0" stroke="#e98a86" stroke-width="4" fill="none"/>' : P_("M-9 32 q9 " + (m === "worry" ? -7 : 5) + " 18 0", INK, 2.6));
  }
  if (K.st) {
    var hl = mix(K.hair, "#ffffff", 0.3);
    hd += back ? '<path d="M0 -70 C42 -70 62 -42 58 -4 C57 24 44 42 26 46 L18 40 L8 48 L-4 41 L-14 48 L-24 42 C-44 40 -57 24 -58 -4 C-62 -42 -42 -70 0 -70 Z" fill="' + K.hair + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' + P_("M0 -52 C-20 -40 -34 -18 -36 10 M4 -52 C22 -38 34 -16 36 10 M0 -44 C-6 -20 -8 6 -6 26 M6 -40 C14 -18 16 6 14 24", hl, 2.6)
      : '<path d="M-54 2 C-64 -40 -42 -72 0 -72 C42 -72 64 -40 54 2 C48 -8 46 -18 44 -28 C38 -24 32 -24 26 -30 C22 -22 12 -20 4 -28 C-2 -20 -12 -20 -18 -29 C-26 -22 -34 -22 -42 -28 C-46 -18 -48 -8 -54 2 Z" fill="' + K.hair + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' + P_("M-38 -44 C-28 -56 -14 -62 0 -62 M12 -60 C26 -58 36 -50 42 -40", hl, 2.6);
    hd += P_("M-2 -70 C-8 -84 4 -92 12 -84 M4 -70 C6 -80 14 -82 18 -78", K.hair, 6);
  } else {
  var cc = back ? [[-34, 22, 17], [-12, 32, 17], [12, 32, 17], [34, 22, 17], [-44, -2, 18], [44, -2, 18], [0, 8, 26], [-22, 0, 24], [22, 0, 24], [-40, -28, 20], [40, -28, 20], [-22, -48, 20], [22, -48, 20], [0, -56, 20], [0, -28, 28], [-22, -26, 22], [22, -26, 22]] : [[-46, -26, 15], [46, -26, 15], [-38, -44, 18], [38, -44, 18], [-18, -56, 19], [18, -56, 19], [0, -62, 19], [-16, -40, 14], [8, -42, 15], [28, -36, 12]];
  cc.forEach(function (c) { hd += circle(c[0], c[1], c[2], K.hair, false, 2.6); }); cc.forEach(function (c) { hd += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + (c[2] - 1) + '" fill="' + K.hair + '"/>'; }); cc.forEach(function (c) { hd += P_("M" + (c[0] - 7) + " " + (c[1] + 2) + " a8 8 0 1 1 11 5", mix(K.hair, "#ffffff", 0.28), 2.2); });
  }
  g += G(sw * 1.2 + (o.hx || 0), hy - 164, 0.98, hd, (o.hr_ || 0) + sw * 0.7); if (!back) g += ar_(-1) + ar_(1);
  return E(x, y + 2, 62 * s, 9 * s, "#a98d62", 0, ' opacity=".5"') + G(x, y, s, g);
}
// إيد كبير جاية من (x0,y0) وماسكة عند p
function grab(x0, y0, p, s, a, sleeve) { var d = Math.atan2(p[1] - y0, p[0] - x0) * 57.3, w = add(p, d, -30 * s); return '<path d="' + taperPath([x0, y0], w, 44 * s, 27 * s) + '" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="3"/>' + (sleeve === 0 ? "" : '<path d="' + taperPath([x0, y0], lp([x0, y0], w, sleeve || 0.55), 60 * s, 48 * s) + '" fill="' + TEE + '" stroke="' + INK + '" stroke-width="3"/><path d="' + taperPath([x0, y0], lp([x0, y0], w, sleeve || 0.55), 60 * s, 48 * s) + '" fill="url(#hatch)" opacity=".4"/>') + handD(w, a == null ? d : a, SKINB, s); }
var KNEEL = [[[104, -22], [96, 44], 0], [[84, 10], [-6, 40], 0]];
function dLegs(y, a, b) { var q = function (p) { var k = ik([2, 4], [p[0], FYT - 14 - p[1] - y], 117, 117, -1); return [k[0], k[1], 0]; }; return [q(a), q(b)]; }
function lerpL(A, B, k) { return A.map(function (l, i) { return [lp(l[0], B[i][0], k), lp(l[1], B[i][1], k), 0]; }); }
// الأب ماشي ورا الطفل بالطريقة الغلط. x مكان قدم الطفل
function wrongWalk(x, t, o) {
  o = o || {}; var s = 0.7, dy = 716, kid = stT(x, FYT, s, t, Object.assign({ lean: 13, tip: 0.8, up: 1, w: 17, h1: [x + 26, 640], h2: [x + 40, 640], mood: "worry", be: -1 }, o.k || {})), a = wFoot(t / 1.4, 17, 14), b = wFoot(t / 1.4 + 0.5, 17, 14), dx = x - 62;
  var D = dad(dx, dy, 1, t, { mood: o.mood || "smile", tilt: 14, h1: TL.h1, h2: TL.h2, a1: 80, a2: 80, legs: dLegs(dy, a, b) }); return E(dx, FYT + 4, 90, 12, "#a98d62", 0, ' opacity=".4"') + D.back + kid + D.front;
}
// الأب نازل لمستوى الطفل والطفل ماشي ناحيته. rel: كل إيد سابت قد إيه
function rightWalk(x, t, o) {
  o = o || {}; var s = 0.7, y = 890, sh = FYT - 0.7 * (11 + 111 + 92), kid = stT(x, FYT, s, t, Object.assign({ flip: 1, lean: 3, w: 12, h1: [x - 74, sh + 10], h2: [x - 78, sh + 2], mood: "smile" }, o.k || {})), r1 = o.r1 || 0, r2 = o.r2 || 0, h1 = lp(TL.h1, [TL.h1[0] - 80, TL.h1[1] + 90], r1), h2 = lp(TL.h2, [TL.h2[0] - 90, TL.h2[1] + 60], r2);
  var D = dad(o.dx || 170, y, 1, t, { mood: "smile", tilt: 6, h1: add(h1, 0, -20), h2: add(h2, 0, -20), a1: 4 + 20 * r1, a2: 4 + 20 * r2, legs: KNEEL }); return D.back + kid + D.front;
}
// قطاع الكوع: out = راس الكعبرة سابت مكانها
function elbowB(t, out, glow) {
  var g = '<path d="M-74 340 C-84 200 -92 110 -80 20 C-72 -90 -56 -210 -44 -330 L44 -330 C62 -210 82 -100 84 20 C92 110 84 200 76 340 Z" fill="' + XS + '" stroke="' + INK + '" stroke-width="4"/><path d="M-74 340 C-84 200 -92 110 -80 20 C-72 -90 -56 -210 -44 -330 L44 -330 C62 -210 82 -100 84 20 C92 110 84 200 76 340 Z" fill="url(#hatch)" opacity=".3"/>';
  g += shape("M-20 340 L-18 110 C-22 80 -56 66 -58 40 C-60 16 -36 6 -14 20 C-4 26 4 24 12 14 C28 0 58 8 58 36 C58 62 24 80 20 110 L22 340 Z", BONEX, false, 3.4);
  g += shape("M-50 34 C-64 10 -56 -24 -38 -34 L-34 -330 H-12 L-8 -34 C-2 -14 -8 -2 -16 6 C-28 2 -40 14 -50 34 Z", BONEX, false, 3.4);
  g += G(0, -46 * out, 1, shape("M14 -6 C14 -14 56 -14 56 -4 V-20 C56 -28 46 -28 44 -40 L38 -330 H18 L22 -40 C20 -28 12 -28 12 -20 Z", BONEX, false, 3.4));
  g += '<ellipse cx="33" cy="' + f(-26 + 20 * out) + '" rx="' + f(32 - 4 * out) + '" ry="12" fill="none" stroke="' + INK + '" stroke-width="15" transform="rotate(' + f(-16 * out) + ' 33 -20)"/><ellipse cx="33" cy="' + f(-26 + 20 * out) + '" rx="' + f(32 - 4 * out) + '" ry="12" fill="none" stroke="#8fb0cf" stroke-width="10" transform="rotate(' + f(-16 * out) + ' 33 -20)"/>';
  return g + glowC(34, -14, 130 + 8 * Math.sin(t * 8), "gR", glow * 0.5);
}
// كنبة من قدام
function sofaF(t) {
  var s = glowDefs() + '<rect x="-700" y="-700" width="2040" height="2500" fill="#efe3c8"/>'; for (var i = -7; i < 14; i++) s += '<rect x="' + i * 100 + '" y="-300" width="46" height="1210" fill="#e7d8b6" opacity=".7"/>';
  s += R(-700, 911, 2040, 24, "#f8f2e4", 2) + R(-700, FYT, 2040, 900, "#cfa97a", 2.6); for (i = 0; i < 6; i++) s += line(-700, FYT + 26 + i * 34, 1340, FYT + 26 + i * 34, "#b08856", 2);
  s += R(70, 250, 110, 140, "#a8794a", 2.6) + R(82, 262, 86, 116, "#f8f2e4", 1.6) + heart(126, 324, 1, "#d98f76") + R(470, 230, 120, 120, "#a8794a", 2.6) + R(482, 242, 96, 96, "#bcd6e2", 1.6) + circle(550, 270, 14, "#f2cf5a", false, 2) + P_("M484 336 l28 -40 l22 24 l18 -20 l24 36", OLIVE, 5);
  s += R(-60, 500, 760, 390, "#87a094", 3, 34); [-40, 206, 452].forEach(function (x) { s += R(x, 516, 238, 210, "#9bb0a4", 3, 26) + R(x, 704, 238, 84, "#a9bdb1", 3, 20); }); s += R(-60, 780, 760, 116, "#87a094", 3, 10) + '<rect x="-60" y="500" width="760" height="396" fill="url(#hatch)" opacity=".4"/>' + R(0, 896, 22, 38, WOOD3, 2.4) + R(610, 896, 22, 38, WOOD3, 2.4) + pillow(560, 640, 110, 90, 12, "#e2b23c");
  return s + E(320, FYT + 58, 380, 40, "#c9705a", 2.4) + E(320, FYT + 58, 330, 30, "#e3b98c", 1.6);
}
function ball(x, y, r, a) { return G(x, y, r / 40, circle(0, 0, 40, "#e2705e", true, 3) + '<path d="M-38 -10 Q0 -34 38 -10 M-38 12 Q0 36 38 12" stroke="#f8f2e4" stroke-width="8" fill="none"/>', a); }
function footPr(x, y, a, s, L, col) { return G(x, y, s, '<g transform="scale(' + (L ? -1 : 1) + ' 1)"><path d="M-7 14 C-13 4 -11 -12 -3 -16 C8 -20 13 -8 9 2 C6 8 8 14 5 20 C1 26 -5 22 -7 14 Z" fill="' + col + '"/><circle cx="-6" cy="-23" r="4.4" fill="' + col + '"/><circle cx="2" cy="-25" r="3.4" fill="' + col + '"/><circle cx="8" cy="-22" r="3" fill="' + col + '"/><circle cx="12.5" cy="-17" r="2.6" fill="' + col + '"/></g>', a); }
// دكتور أطفال: نفس جسم الأب بألوان تانية
function doctor(x, y, t, o) {
  var sv = [TEE, TEED, CHINO, CHINOD, HAIRP]; TEE = "#fbf8ee"; TEED = "#d9d6ca"; CHINO = "#5c7f8c"; CHINOD = "#48666f"; HAIRP = "#9a958c"; DOCF = 1; var D = dad(x, y, 1, t, o); DOCF = 0; TEE = sv[0]; TEED = sv[1]; CHINO = sv[2]; CHINOD = sv[3]; HAIRP = sv[4];
  D.back += G(x, y, 1, P_("M-16 -178 C-14 -120 10 -110 24 -120 C34 -130 30 -160 24 -176", "#36424a", 6) + G(30, -262, 1, circle(4, 0, 15, "none", false, 3) + line(-11, 0, -34, 2, INK, 3)));
  return D;
}

// ══ الأب الجديد: شعر أسود كيرلي، دقن خفيفة، قميص نبيتي بكم مرفوع، جينز وكوتشي أبيض ══
var DOCF = 0, HAIRM = "#241d1b"; TEE = "#3f7f86"; TEED = "#2f6269"; CHINO = "#4d6a8c"; CHINOD = "#3b5470";
function shirtD() { return P_("M31 -168 C40 -120 36 -50 30 16", TEED, 4) + [-140, -106, -72, -38].map(function (y) { return circle(37, y, 2.8, "#f3e6d0", false, 1.2); }).join("") + shape("M-20 -186 C-8 -176 8 -172 20 -178 L34 -160 C22 -154 4 -158 -8 -164 Z", "#5a9aa0", false, 2.4) + P_("M-26 -4 q6 -14 2 -30", TEED, 3); }
function headM(t, m) {
  var FC = "M-24 14 C-28 -10 -50 -26 -48 -62 C-46 -100 -14 -114 14 -110 C40 -106 51 -88 49 -66 L51 -58 C57 -50 66 -42 62 -37 C59 -33 53 -35 52 -34 C55 -28 54 -25 51 -22 C54 -18 52 -13 49 -11 C52 2 42 12 27 11 C15 10 8 4 4 4 L6 16 Z", g = '<path d="' + FC + '" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  g += clipD(FC, '<path d="M-14 -46 C-8 -30 6 -26 20 -29 C34 -34 44 -36 60 -34 L60 20 H0 C-8 0 -14 -20 -14 -46 Z" fill="' + HAIRM + '" opacity=".24"/>' + [[2, -14], [10, -4], [18, 4], [28, 6], [38, 4], [12, -18], [22, -8], [32, -2], [43, -3], [0, -26], [-6, -34]].map(function (p) { return line(p[0], p[1], p[0] + 1.5, p[1] + 3.5, HAIRM, 1.6); }).join(""));
  var C = [[-34, -26, 11], [-44, -42, 14], [-50, -62, 16], [-48, -84, 18], [-34, -104, 19], [-12, -118, 20], [12, -122, 20], [34, -114, 18], [50, -98, 14], [-28, -52, 14], [-30, -76, 19], [-8, -94, 21], [16, -100, 18], [36, -94, 12], [-16, -66, 11]];
  C.forEach(function (c) { g += circle(c[0], c[1], c[2], HAIRM, false, 2.6); }); C.forEach(function (c) { g += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + (c[2] - 1) + '" fill="' + HAIRM + '"/>'; });
  C.forEach(function (c, i) { if (i !== 14) g += P_("M" + (c[0] - 8) + " " + (c[1] + 2) + " a8 8 0 1 1 11 5", "#5c4c46", 2.2); });
  g += '<path d="M-20 -46 C-26 -66 2 -68 2 -50 C2 -38 -6 -28 -12 -32 C-16 -34 -16 -40 -20 -46 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>' + P_("M-12 -50 q8 -4 8 6", INK, 1.5);
  if (m === "smile" || m === "laugh") g += P_("M27 -61 q8 -8 16 0", INK, 3); else g += E(36, -61, 7.5, 6.5, "#fff", 1.6) + circle(39, -61, 3.8, "#3a2a20", false, 0);
  g += P_("M23 -76 q12 -8 26 0", HAIRM, 5.4);
  return g + (m === "calm" ? P_("M36 -20 q7 2 14 -2", "#8a4a40", 3) : '<path d="M29 -25 C37 -20 46 -21 52 -25 C52 -13 46 -7 40 -9 C34 -11 30 -17 29 -25 Z" fill="#fff" stroke="' + INK + '" stroke-width="2"/>');
}
