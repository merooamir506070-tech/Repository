// ══ مكتبة القدم والكعب: قدم من الجنب ومن فوق ومن تحت، ساق من ورا، جزم ══
var MUS = "#c9404a", MUSD = "#8f2530", TEN = "#f3ead6", NAIL = "#c8323a", OKG = "#6b8f3c", SKO = "#7d4a33", HOT = "#e0322e";
function hot(x, y, a, b, k) { return k <= 0 ? "" : '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(a) + '" ry="' + f(b) + '" fill="url(#fHot)" opacity="' + f(clamp(k)) + '"/>'; }
function pd(P) { return P.map(function (q) { return f(q[0]) + " " + f(q[1]); }); }
function bg2(wall, flo, y) { return paper() + bgC(wall) + R(-600, y, 1840, 1200, flo, 0) + '<rect x="-600" y="' + y + '" width="1840" height="1200" fill="url(#hatch)" opacity=".35"/>' + line(-600, y, 1240, y, INK, 3); }
function mix(a, b, k) { return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; }
// ── القدم من الجنب: مقدمتها يمين، (x, y) = تحت كورة القدم على الأرض. h = ارتفاع الكعب (0 لـ125)
// o: shoe "pump"|"block"|"low"|"flat", clear 0..1 (شفافة), musc, ten (شد الوتر), ball/heel (حرارة), thigh, hem, bone
function footGeo(h) {
  var a = Math.asin(clamp(h / 150)), c = Math.cos(a), n = Math.sin(a), r = function (x, y) { return [x * c - y * n, x * n + y * c]; }, A = r(-118, -70);
  return { r: r, A: A, a: a, L: function (x, y) { return [A[0] + x, A[1] + y]; } };
}
function footSide(x, y, s, h, t, o) {
  o = o || {}; var g = footGeo(h), r = g.r, L = g.L, H = 370, q = "", hk = clamp(h / 110), sh = o.shoe;
  var P = [L(38, -H), L(42, -290), L(40, -200), L(32, -96), L(29, -42), r(-58, -70), r(-14, -46), [22, -34], [48, -29], [66, -17], [64, -4], [34, 0], [0, 1], r(-40, -6), r(-74, -19), r(-112, -5), r(-146, 0), r(-170, -11), r(-175, -36), L(-39, -44), L(-44, -112), L(-72 - 8 * hk, -205 - 14 * hk), L(-78 - 8 * hk, -280), L(-52, -H)];
  var d = closed(P), cl = o.clear || 0, bk = "", fr = "", gy = 8;
  // الجزمة
  if (sh) {
    var fill = { pump: "url(#fBlk)", block: "url(#fRed)", low: "url(#fRed)", flat: "url(#fTan)" }[sh], tip = sh === "pump" || sh === "block" ? [116, 0] : [88, -8], tt = sh === "pump" || sh === "block" ? [70, -30] : [84, -34];
    var hb = r(-182, 2), hf = r(-128, 5), gx = r(-156, 0)[0], w = sh === "pump" ? 7 : sh === "flat" ? 26 : 25;
    if (h > 6) bk += '<path d="M' + pd([hb])[0] + ' C' + f(gx - w - 6) + ' ' + f(hb[1] + 30) + ' ' + f(gx - w) + ' ' + f(gy - 40) + ' ' + f(gx - w) + ' ' + gy + ' L' + f(gx + w) + ' ' + gy + ' C' + f(gx + w) + ' ' + f(gy - 40) + ' ' + f(gx + w + 8) + ' ' + f(hf[1] + 16) + ' ' + pd([hf])[0] + ' Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + R(gx - w - 1, gy - 6, 2 * w + 2, 7, INK, 0, 2);
    var U = pd([r(-182, 4), r(-190, -30), r(-180, -66), r(-150, -34), r(-90, -24), r(-40, -30), [6, -48], [34, -46], tt, [tip[0], tip[1] - 6], tip, [60, gy], [0, gy], r(-60, -8), r(-110, 6)]);
    var ud = "M" + U[0] + " C" + U[1] + " " + U[1] + " " + U[2] + " C" + U[3] + " " + U[4] + " " + U[5] + " Q" + pd([r(-10, -44)])[0] + " " + U[6] + " C" + U[7] + " " + U[8] + " " + U[9] + " Q" + pd([[tip[0] + 6, tip[1] + 2]])[0] + " " + U[10] + " L" + U[11] + " L" + U[12] + " C" + U[13] + " " + U[14] + " " + U[0] + " Z";
    fr += op(1 - cl * 0.86, '<path d="' + ud + '" fill="' + fill + '"/>') + op(cl * 0.5, '<path d="' + ud + '" fill="#dceaf2"/>') + '<path d="' + ud + '" fill="none" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>';
    fr += op(1 - cl * 0.4, P_("M" + pd([[22, -38]])[0] + " Q" + pd([[60, -30]])[0] + " " + pd([[tip[0] - 22, tip[1] - 9]])[0], "#fff", 4, ' opacity=".55"') + P_("M" + pd([r(-178, -14)])[0] + " Q" + pd([r(-182, -36)])[0] + " " + pd([r(-174, -52)])[0], "#fff", 4, ' opacity=".45"'));
  }
  // الساق والقدم
  if (o.thigh) q += '<path d="' + closed([L(40, -H + 40), L(46, -H - 20), L(52, -H - 50), L(46, -H - 90), L(66, -H - 260), L(74, -H - 420), L(-86, -H - 420), L(-80, -H - 220), L(-54, -H - 70), L(-54, -H + 40)]) + '" fill="url(#fSk)" stroke="' + INK + '" stroke-width="3.4"/>';
  q += '<path d="' + d + '" fill="url(#fSk)" stroke="' + INK + '" stroke-width="3.4" stroke-linejoin="round"/>';
  if (o.thigh) q += '<path d="' + closed([L(37, -H + 60), L(43, -H - 20), L(49, -H - 50), L(43, -H - 80), L(-50, -H - 80), L(-51, -H + 60)]) + '" fill="url(#fSk)"/>' + P_("M" + pd([L(20, -H - 66)])[0] + " Q" + pd([L(4, -H - 42)])[0] + " " + pd([L(22, -H - 16)])[0], SKO, 2.4, ' opacity=".6"');
  var inn = "";
  inn += '<path d="' + smooth([L(24, -350), L(26, -200), L(18, -90)]) + '" stroke="#fff" stroke-width="10" fill="none" opacity=".28" stroke-linecap="round"/>';
  if (o.musc) {   // السمانة والوتر
    var mb = o.short == null ? hk : o.short, yb = lerp(-150, -196, mb), bl = lerp(0, 9, mb), hp = r(-168, -34);
    var tn = [L(-52, yb - 26), L(-46, yb + 30), L(-36, -52), hp];
    inn += op(o.musc, P_(smooth(tn), INK, 21) + P_(smooth(tn), TEN, 16) + P_(smooth(tn), "#cdbd9b", 2) + P_(smooth(tn.map(function (p) { return [p[0] + 5, p[1]]; })), "#cdbd9b", 1.6)
      + (o.ten ? P_(smooth(tn), HOT, 16, ' opacity="' + f(o.ten * (0.45 + 0.3 * Math.sin(t * 9))) + '"') : "")
      + '<path d="' + closed([L(-46, -H + 14), L(-26, -H + 34), L(-16 + bl, lerp(-H, yb, 0.36)), L(-18 + bl, lerp(-H, yb, 0.62)), L(-36, yb - 14), L(-50, yb + 6), L(-60, yb - 12), L(-80 - bl, lerp(-H, yb, 0.66)), L(-84 - bl, lerp(-H, yb, 0.4)), L(-70, -H + 36)]) + '" fill="url(#fMus)" stroke="' + INK + '" stroke-width="2.8"/>'
      + [-16, 0, 16].map(function (z) { return P_("M" + pd([L(-46 + z * 0.4, -H + 30)])[0] + " Q" + pd([L(-46 + z * 1.7, lerp(-H, yb, 0.5))])[0] + " " + pd([L(-48 + z * 0.4, yb - 12)])[0], MUSD, 2, ' opacity=".7"'); }).join(""));
  }
  if (o.ball) inn += hot(6, -8, 62, 34, o.ball) + hot(6, -6, 40, 20, o.ball);
  if (o.heel) inn += hot(r(-146, -6)[0], r(-146, -6)[1], 46, 30, o.heel);
  q += clipD(d, inn);
  // صوابع: ضفر وخط الصباع الكبير
  q += '<path d="M50 -28 Q66 -26 66 -15 Q54 -15 48 -22 Z" fill="' + NAIL + '" stroke="' + INK + '" stroke-width="1.8"/>' + P_("M28 -10 Q20 -18 26 -28", SKO, 2, ' opacity=".7"') + P_("M" + pd([r(-92, -72)])[0] + " q8 -10 16 -2", SKO, 2.2, ' opacity=".7"');
  if (o.hem !== 0 && !o.thigh) { var hx = L(-8, -H + 26), sw = 2 * Math.sin(t * 1.6); q += '<path d="M' + f(hx[0] - 74 + sw) + ' ' + f(hx[1]) + ' Q' + f(hx[0]) + ' ' + f(hx[1] + 18) + ' ' + f(hx[0] + 74 + sw) + ' ' + f(hx[1]) + ' L' + f(hx[0] + 82) + ' ' + f(hx[1] - 700) + ' H' + f(hx[0] - 82) + ' Z" fill="url(#fTr)" stroke="' + INK + '" stroke-width="3.2"/>' + P_("M" + f(hx[0] - 72 + sw) + " " + f(hx[1] - 16) + " q74 18 145 0", "#8a7650", 2.2) + P_("M" + f(hx[0] - 20) + " " + f(hx[1] - 10) + " V" + f(hx[1] - 600), "#a18a60", 2.4); }
  return G(x, y, s, bk + q + fr);
}
// ── القدم من فوق (الصوابع لفوق، الصباع الكبير شمال). o: q زنقة 0..1، bun عضمة، hot، cuff، w عرض
var TOES = [[-64, -138, 92, 56, -3], [-14, -160, 88, 37, 0], [23, -152, 74, 34, 4], [56, -134, 60, 32, 9], [84, -104, 48, 30, 16]], TOEQ = [24, 6, -5, -15, -27];
function toeList(o) { var q = o.q || 0, b = o.bun || 0; return TOES.map(function (T0, i) { return [T0[0] * (1 - 0.14 * q) - (i ? 0 : 8 * b), T0[1] - (i ? 4 : 0) * q, T0[2], T0[3] * (1 - 0.1 * q), i ? lerp(T0[4], TOEQ[i], q) + b * (i === 1 ? 5 : 0) : lerp(T0[4], TOEQ[0], Math.max(q, b))]; }); }
function bodyP(o) { if (o.leg) { var B = bodyP(Object.assign({}, o, { leg: 0 })); return [[62, 90], [57, 150], [62, 260], [86, 400], [96, 520], [88, 700], [80, 900], [-80, 900], [-92, 700], [-100, 520], [-90, 400], [-64, 260], [-58, 150], [-62, 80]].slice(0, 7).concat([[-80, 900], [-92, 700], [-100, 520], [-90, 400], [-64, 260], [-58, 150], [-62, 80]]).concat([B[11], B[10], B[9], B[8], B[7], B[6], B[5], B[4]]); } var q = o.q || 0, b = o.bun || 0, k = 1 - 0.1 * q; return [[0, 262], [50, 244], [66, 178], [62, 90], [82 * k, 0], [102 * k, -70], [94 * k, -112], [50 * k, -140], [-20 * k, -156], [-78 * k, -146], [-98 * k - 32 * b, -104], [-84 * k - 8 * b, -40], [-62, 60], [-62, 178], [-48, 244]]; }
function toeD(T0) { var w = T0[3] / 2, l = T0[2]; return "M" + f(-w * 0.9) + " 30 C" + f(-w * 0.86) + " " + f(-l * 0.3) + " " + f(-w * 1.05) + " " + f(-l * 0.55) + " " + f(-w) + " " + f(-l + w) + " C" + f(-w * 0.95) + " " + f(-l - w * 0.35) + " " + f(w * 0.95) + " " + f(-l - w * 0.35) + " " + f(w) + " " + f(-l + w) + " C" + f(w * 1.05) + " " + f(-l * 0.55) + " " + f(w * 0.86) + " " + f(-l * 0.3) + " " + f(w * 0.9) + " 30 Z"; }
function footTop(x, y, s, t, o) {
  o = o || {}; var TL = toeList(o), bd = closed(bodyP(o)), out = "", fi = "", i, g = "", sole = o.sole;
  for (i = 4; i >= 0; i--) { var T0 = TL[i], dd = toeD(T0), tr = '<g transform="translate(' + f(T0[0]) + ' ' + f(T0[1]) + ') rotate(' + f(T0[4] + (o.wig ? o.wig * 3 * Math.sin(t * 5 + i) : 0)) + ')">';
    out += tr + '<path d="' + dd + '" fill="' + INK + '" stroke="' + INK + '" stroke-width="7" stroke-linejoin="round"/></g>';
    fi += tr + '<path d="' + dd + '" fill="' + (sole ? "#f3bfa0" : "url(#fTop)") + '" stroke="' + SKO + '" stroke-width="1.6"/>';
    if (sole) fi += E(0, -T0[2] + T0[3] * 0.5, T0[3] * 0.4, T0[3] * 0.44, "#fad9c0", 0);
    else fi += '<path d="M' + f(-T0[3] * 0.31) + ' ' + f(-T0[2] + T0[3] * 0.62) + ' Q' + f(-T0[3] * 0.38) + ' ' + f(-T0[2] - T0[3] * 0.02) + ' 0 ' + f(-T0[2] - T0[3] * 0.04) + ' Q' + f(T0[3] * 0.38) + ' ' + f(-T0[2] - T0[3] * 0.02) + ' ' + f(T0[3] * 0.31) + ' ' + f(-T0[2] + T0[3] * 0.62) + ' Q0 ' + f(-T0[2] + T0[3] * 0.8) + ' ' + f(-T0[3] * 0.31) + ' ' + f(-T0[2] + T0[3] * 0.62) + ' Z" fill="' + NAIL + '" stroke="' + INK + '" stroke-width="1.8"/>' + P_("M" + f(-T0[3] * 0.1) + " " + f(-T0[2] + T0[3] * 0.4) + " v" + f(-T0[3] * 0.22), "#fff", 3, ' opacity=".6"') + P_("M" + f(-T0[3] * 0.24) + " " + f(-T0[2] * 0.42) + " q" + f(T0[3] * 0.24) + " -5 " + f(T0[3] * 0.48) + " 0", SKO, 1.8, ' opacity=".5"');
    fi += '</g>'; }
  g += out + '<path d="' + bd + '" fill="' + INK + '" stroke="' + INK + '" stroke-width="7"/>' + fi + '<path d="' + bd + '" fill="url(#' + (sole ? "fSole" : "fTop") + ')"/>';
  var inn = "";
  if (sole) inn += E(2, -76, 88, 56, "#fad6bc", 0) + E(0, 200, 46, 50, "#fad6bc", 0) + E(-46, 60, 30, 90, "#dfa183", 0, ' opacity=".5"') + P_("M-60 -20 C-20 0 30 0 70 -14 M-40 30 C-10 44 20 44 44 36", SKO, 2, ' opacity=".35"');
  else { for (i = 0; i < 5; i++) inn += P_("M" + f(TL[i][0] * 0.96) + " " + f(TL[i][1] + 34) + " Q" + f(TL[i][0] * 0.7) + " -40 " + f(TL[i][0] * 0.42) + " 40", "#d39877", 3, ' opacity=".5"'); inn += P_("M10 90 C40 40 30 0 52 -50 M20 20 C0 0 -10 -20 -14 -60", "#8fa5b8", 3.4, ' opacity=".35"'); }
  if (o.bun) inn += hot(-112, -100, 46, 50, o.bun * 0.9);
  if (o.hot) inn += hot(0, -100, 128, 70, o.hot) + hot(0, -90, 90, 46, o.hot);
  g += clipD(bd, inn);
  if (o.tip) g += hot(-8, -190, 84, 74, o.tip * 0.6);
  if (o.leg) g += P_("M54 128 q-12 14 -2 30 M-55 132 q12 12 3 28", SKO, 3, ' opacity=".5"') + P_("M-26 300 C-34 420 -34 540 -26 660", "#fff", 14, ' opacity=".25"');
  if (o.cuff !== 0 && !sole && !o.leg) g += shape("M-86 190 C-90 130 -50 96 0 96 C50 96 90 130 86 190 C98 250 104 300 108 360 H-108 C-104 300 -98 250 -86 190 Z", "url(#fTr)", false, 3.4) + P_("M-82 176 C-84 134 -48 110 0 110 C48 110 84 134 82 176 M-30 150 C-36 220 -40 290 -42 352 M34 150 C40 220 44 290 46 352", "#8a7650", 2.4);
  return G(x, y, s, g);
}
// رسمة حدود القدم على الورقة: p قد إيه اترسم
function footOutP() { var P = [[-62, 200], [-76, 60], [-96, -40], [-114, -110], [-108, -190], [-88, -244], [-58, -256], [-34, -262], [-8, -272], [16, -258], [40, -246], [64, -218], [90, -184], [116, -140], [118, -70], [96, 10], [78, 100], [78, 200], [48, 270], [0, 284], [-44, 264], [-62, 200]]; return crPts(P, 6); }
function traceL(x, y, s, p, col, w) { var P = footOutP(), n = Math.max(2, Math.round(P.length * clamp(p))); return p <= 0 ? "" : G(x, y, s, P_(poly(P.slice(0, n)), col || INK, w || 5)); }
function tracePt(x, y, s, p) { var P = footOutP(), q = P[Math.min(P.length - 1, Math.round((P.length - 1) * clamp(p)))]; return [x + q[0] * s, y + q[1] * s]; }
// الجزمة من فوق: o.kind "point"|"wide"، clear، line (خط بس)
var SHP = "M0 288 C54 286 82 250 82 178 C82 110 70 60 82 0 C96 -60 92 -130 58 -200 C36 -250 16 -310 4 -334 C-2 -344 -12 -344 -18 -334 C-30 -310 -50 -250 -70 -200 C-98 -130 -98 -60 -84 0 C-72 60 -82 110 -82 178 C-82 250 -54 286 0 288 Z";
var SHW = "M0 288 C58 286 86 250 86 178 C86 110 84 60 100 0 C124 -60 132 -130 122 -190 C106 -276 40 -304 -26 -300 C-96 -296 -128 -240 -128 -170 C-126 -110 -112 -60 -98 0 C-84 60 -86 110 -86 178 C-86 250 -58 286 0 288 Z";
function shoeTop(x, y, s, o) {
  o = o || {}; var W = o.kind === "wide", d = W ? SHW : SHP, g = "";
  if (o.line) return G(x, y, s, P_(d, "#fff", 13) + P_(d, o.line, 8));
  if (o.clear) return G(x, y, s, '<path d="' + d + '" fill="#e4f0f6" opacity=".2"/>' + P_(d, INK, 4) + P_("M-60 -40 Q-6 40 58 -40", INK, 3) + P_("M-70 -120 C-60 -190 -40 -240 -24 -290", "#fff", 8, ' opacity=".8"'));
  g += '<path d="' + d + '" fill="url(#' + (W ? "fRed" : "fBlk") + ')" stroke="' + INK + '" stroke-width="4"/>';
  g += '<path d="M0 270 C44 268 66 236 66 178 C66 110 56 60 62 6 Q50 -30 0 -8 Q-50 -30 -62 6 C-56 60 -66 110 -66 178 C-66 236 -44 268 0 270 Z" fill="#ead9c2" stroke="' + INK + '" stroke-width="3"/><path d="M-62 6 Q-50 -30 0 -8 Q50 -30 62 6 C40 14 20 26 0 30 C-20 26 -40 14 -62 6 Z" fill="#2a1f1c" opacity=".55"/>' + E(0, 200, 34, 40, "#dcc6a8", 0);
  g += P_(W ? "M-96 -120 C-94 -200 -70 -250 -30 -268" : "M-72 -110 C-66 -170 -44 -230 -28 -280", "#fff", 9, ' opacity=".5"');
  return G(x, y, s, g);
}
// ── ساق من ورا: (x, y) الأرض. o: h كعب، shoe، musc، short (قصر العضلة)، roll درجات، block، swell، lig
function legBack(x, y, s, h, t, o) {
  o = o || {}; var g = "", bh = h > 0 ? h + 6 : 0, r = o.roll || 0, B = -bh, bn = o.bend || 0, PV = B - 78, bRot = function (inner, k) { return bn ? '<g transform="rotate(' + f(bn * (k == null ? 1 : k)) + ' 0 ' + f(PV) + ')">' + inner + '</g>' : inner; }, w = o.block ? 30 : 8;
  var P = [[-52, -420], [-64, -330], [-60, -250], [-34, -140], [-27, -70], [-34, -34], [-33, -10], [0, 0], [33, -10], [34, -34], [27, -70], [34, -140], [60, -250], [64, -330], [52, -420]].map(function (p) { if (bn && p[0] > 0 && p[1] > -120 && p[1] < -30) p = [p[0] + 17 * (o.swell || 0), p[1]]; var y = p[1] + B, a = bn * clamp((p[1] + 150) / 105) * Math.PI / 180, dy = y - PV; return a > 0 && bn ? [p[0] * Math.cos(a) - dy * Math.sin(a), PV + p[0] * Math.sin(a) + dy * Math.cos(a)] : [p[0], y]; }), d = closed(P), leg = '<path d="' + d + '" fill="url(#fSk)" stroke="' + INK + '" stroke-width="3.4"/>', inn = "";
  if (o.musc) { var sh_ = o.short || 0, yb = lerp(-196, -232, sh_) + B, yt = -410 + B;
    var tn = [[0, yb - 30], [0, yb + 40], [0, -60 + B], [0, -12 + B]];
    inn += P_("M-22 " + f(yb - 20) + " L-9 " + f(-90 + B) + " L-11 " + f(-14 + B) + " L11 " + f(-14 + B) + " L9 " + f(-90 + B) + " L22 " + f(yb - 20) + " Z", INK, 5).replace('fill="none"', 'fill="' + TEN + '"') + P_("M0 " + f(yb) + " V" + f(-20 + B) + " M-6 " + f(yb + 20) + " V" + f(-60 + B) + " M6 " + f(yb + 20) + " V" + f(-60 + B), "#cdbd9b", 1.8);
    [-1, 1].forEach(function (m) { inn += '<g transform="scale(' + m + ' 1)"><path d="M2 ' + f(yt + 14) + ' C30 ' + f(yt) + ' ' + f(58 + 4 * sh_) + ' ' + f(yt + 50) + ' ' + f(56 + 4 * sh_) + ' ' + f((yt + yb) / 2) + ' C54 ' + f(yb - 30) + ' 34 ' + f(yb + 12 + (m > 0 ? 8 : 0)) + ' 2 ' + f(yb - 4) + ' Z" fill="url(#fMus)" stroke="' + INK + '" stroke-width="2.6"/>' + [14, 28, 42].map(function (z) { return P_("M" + (z * 0.6) + " " + f(yt + 26) + " Q" + z * 1.15 + " " + f((yt + yb) / 2) + " " + z * 0.7 + " " + f(yb - 8), MUSD, 1.8, ' opacity=".7"'); }).join("") + '</g>'; }); }
  else inn += P_("M-4 " + f(-390 + B) + " Q6 " + f(-300 + B) + " 0 " + f(-220 + B), SKO, 2.4, ' opacity=".4"') + P_("M-12 " + f(-110 + B) + " L-10 " + f(-46 + B) + " M12 " + f(-110 + B) + " L10 " + f(-46 + B), SKO, 2.2, ' opacity=".4"');
  if (o.swell) inn += hot(34, -52 + B - (bn ? 14 : 0), bn ? 74 : 56, bn ? 80 : 62, o.swell * (bn ? 1.4 : 1));
  if (o.fore) g += bRot(fs("M-36 " + f(B - 6) + " C-40 " + f(B * 0.6) + " -52 -50 -50 -26 Q-48 -8 0 -8 Q48 -8 50 -26 C52 -50 40 " + f(B * 0.6) + " 36 " + f(B - 6) + " Z", "url(#fBlk)", 3.2, INK) + fs("M-28 " + f(B) + " C-30 " + f(B * 0.6) + " -40 -50 -38 -28 Q-34 -17 0 -17 Q34 -17 38 -28 C40 -50 30 " + f(B * 0.6) + " 28 " + f(B) + " Z", "#c99a6e", 2.2, INK));
  g += leg + clipD(d, inn);
  if (o.swell && !bn) g += '<g>' + '<path d="M28 ' + f(-96 + B) + ' C' + f(30 + 34 * o.swell) + ' ' + f(-84 + B) + ' ' + f(30 + 34 * o.swell) + ' ' + f(-32 + B) + ' 32 ' + f(-22 + B) + '" fill="#ee8a74" stroke="' + INK + '" stroke-width="3"/></g>';
  if (o.lig) g += bRot((bn ? '<g transform="translate(-7 -8)">' : "<g>") + [0, 1, 2].map(function (i) { return P_("M22 " + f(-70 + i * 12 + B) + " q" + f(18 + 3 * Math.sin(t * 9)) + " 8 16 " + f(26 - i * 5), INK, 7) + P_("M22 " + f(-70 + i * 12 + B) + " q" + f(18 + 3 * Math.sin(t * 9)) + " 8 16 " + f(26 - i * 5), "#f2c14e", 4); }).join("") + "</g>", 0.35);
  var g0 = g; g = "";
  if (h > 0) {   // الجزمة من ورا
    g += '<path d="M' + (-18 - w * 0.6) + ' ' + f(B + 4) + ' C' + (-w - 2) + ' ' + f(B * 0.6) + ' ' + -w + ' -30 ' + -w + ' 0 H' + w + ' C' + w + ' -30 ' + (w + 2) + ' ' + f(B * 0.6) + ' ' + (18 + w * 0.6) + ' ' + f(B + 4) + ' Z" fill="url(#' + (o.block ? "fRed" : "fBlk") + ')" stroke="' + INK + '" stroke-width="3"/>' + R(-w - 1, -7, 2 * w + 2, 8, INK, 0, 2);
    g += '<path d="M-40 ' + f(B - 46) + ' Q0 ' + f(B - 62) + ' 40 ' + f(B - 46) + ' C46 ' + f(B - 14) + ' 40 ' + f(B + 12) + ' 0 ' + f(B + 14) + ' C-40 ' + f(B + 12) + ' -46 ' + f(B - 14) + ' -40 ' + f(B - 46) + ' Z" fill="url(#' + (o.block ? "fRed" : "fBlk") + ')" stroke="' + INK + '" stroke-width="3.2"/>' + P_("M-28 " + f(B - 38) + " Q-32 " + f(B - 18) + " -24 " + f(B - 2), "#fff", 5, ' opacity=".5"');
  }
  g = g0 + bRot(g);
  if (o.hem !== 0) g += '<path d="M-76 ' + f(-396 + B) + ' Q0 ' + f(-376 + B) + ' 76 ' + f(-396 + B) + ' L92 -1200 H-92 Z" fill="url(#fTr)" stroke="' + INK + '" stroke-width="3.2"/>' + P_("M-74 " + f(-412 + B) + " q74 18 148 0", "#8a7650", 2.2);
  return G(x, y, s, g, r);
}
function brack(x, y0, y1, col, k, side) { k = ease(clamp(k)); if (k <= 0) return ""; var m = lerp(y0, y1, k), e = 13; return P_("M" + f(x - e) + " " + f(y0) + " H" + f(x + e) + " M" + f(x) + " " + f(y0) + " V" + f(m) + " M" + f(x - e) + " " + f(m) + " H" + f(x + e), "#fff", 12) + P_("M" + f(x - e) + " " + f(y0) + " H" + f(x + e) + " M" + f(x) + " " + f(y0) + " V" + f(m) + " M" + f(x - e) + " " + f(m) + " H" + f(x + e), col, 6); }
function brackH(x0, x1, y, col, k) { k = ease(clamp(k)); if (k <= 0) return ""; var c = (x0 + x1) / 2, h = (x1 - x0) / 2 * k, d = "M" + f(c - h) + " " + f(y - 14) + " v28 M" + f(c - h) + " " + f(y) + " H" + f(c + h) + " M" + f(c + h) + " " + f(y - 14) + " v28"; return P_(d, "#fff", 13) + P_(d, col, 7); }
function pill(text, x, y, k, col, sz) { k = pop(k); if (k <= 0) return ""; var w = text.length * sz * (/[ضصشس]/.test(text) ? 0.64 : 0.57) + 44; return G(x, y, k, R(-w / 2 + 4, -sz * 0.78 + 6, w, sz * 1.5, INK, 0, sz * 0.75) + R(-w / 2, -sz * 0.78, w, sz * 1.5, col, 3, sz * 0.75) + T(text, 0, sz * 0.36, sz, "#fff", 900)); }
function zig(x, y, s, t, k, col) { return op(k * (0.6 + 0.4 * Math.sin(t * 14)), G(x, y, s, shape("M-8 -34 L16 -34 L4 -8 L20 -8 L-12 36 L-4 4 L-18 4 Z", col || "#f2c14e", false, 3))); }
function flame(x, y, s, t) { var w = 5 * Math.sin(t * 11 + x); return G(x, y, s, shape("M0 0 C-30 0 -34 -34 -16 -56 C-14 -42 -6 -40 -4 -50 C-4 -72 " + f(4 + w) + " -84 " + f(10 + w) + " -96 C14 -70 34 -54 30 -28 C28 -8 16 0 0 0 Z", "#f0812c", false, 3) + '<path d="M0 -4 C-14 -6 -14 -24 -4 -36 C0 -26 14 -34 ' + f(8 + w * 0.5) + ' -52 C22 -30 18 -6 0 -4 Z" fill="#ffd45c"/>'); }
function cobble(y, n) { var s = R(-600, y, 1840, 900, "#8d8478", 0), i, j; for (j = 0; j < 6; j++) for (i = 0; i < 9; i++) { var q = hash(i * 7 + j * 31), x = -120 + i * 104 + (j % 2) * 50; s += E(x, y + 26 + j * 62, 47 + q * 7, 27 + q * 5, ["#cfc6b6", "#bdb3a2", "#d9d1c2", "#aea493"][Math.floor(q * 4)], 3) + E(x - 12, y + 17 + j * 62, 18, 7, "#fff", 0, ' opacity=".35"'); } return s; }
// الست واقفة بكعب: mama والكعب تحت رجليها
function mamaH(x, y, s, t, o) { var h = 22; return G(x, y - h * s, s, G(0, 0, 1, mama(0, 0, 1, t, Object.assign({ stand: 1 }, o)))) + [[-24, 0.9], [38, 1]].map(function (q) { return G(x + q[0] * s, y, s * q[1], '<path d="M-24 -26 C-26 -34 -22 -38 -16 -36 C-4 -26 12 -14 34 -4 L36 0 H12 C2 -6 -8 -14 -16 -16 L-18 0 H-22 Z" fill="url(#fBlk)" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>'); }).join(""); }
function shoeOnly(sh, h) { var full = footSide(0, 0, 1, h, 0, { shoe: sh, hem: 0 }), legS = footSide(0, 0, 1, h, 0, { hem: 0 }); var core = legS.slice(legS.indexOf(">") + 1, legS.length - 4), n = core.replace(/cd\d+/g, "@"), F = full.replace(/cd\d+/g, "@"), i = F.indexOf(n); var inner = F.slice(F.indexOf(">") + 1, F.length - 4); inner = inner.replace(n, '<path d="' + closed([footGeo(h).r(-176, -50), footGeo(h).r(-120, -34), footGeo(h).r(-60, -32), [4, -46], footGeo(h).r(-60, -14), footGeo(h).r(-120, -6), footGeo(h).r(-172, -14)]) + '" fill="#ead9c2" stroke="' + INK + '" stroke-width="2.6"/>'); return inner; }
function pumpAlone(x, y, s, rot, o) { o = o || {}; return G(x, y, s, shoeOnly(o.shoe || "pump", o.h == null ? 105 : o.h), rot); }

// ══ القدم من قدام (الصوابع لتحت) جوه جزمة ببوز: زي بداية المرجع. in 0..1 دخول الرجل، clr 0..1 الشفافية بتمشي من البوز
var VAMP = "M-88 -4 C-98 -60 -96 -130 -68 -200 C-48 -250 -28 -310 -16 -336 C-10 -346 2 -346 8 -336 C20 -310 40 -250 60 -200 C94 -130 98 -60 88 -4 Q50 -66 2 -96 Q-50 -66 -88 -4 Z";
var BACKS = "M-88 -4 C-86 60 -82 130 -72 186 C-56 226 56 226 72 186 C82 130 86 60 88 -4 Q50 -66 2 -96 Q-50 -66 -88 -4 Z";
function footIn(x, y, s, t, o) {
  var dy = 210 * (1 - o.in), c = clamp(o.clr), Y = lerp(-350, 240, c), id = "fi" + (++CLIPN), g = "";
  function part(d, blk) { var st = blk ? "" : P_(d, "#b9a6a8", 9) + P_(d, "#fff", 6); return '<path d="' + d + '" fill="' + (blk ? "url(#fBlk)" : "#fff") + '"' + (blk ? ' stroke="' + INK + '" stroke-width="4"' : ' opacity=".24"') + '/>' + st; }
  g += '<clipPath id="' + id + 'a"><rect x="-200" y="-400" width="400" height="' + f(Math.max(0, Y + 400)) + '"/></clipPath><clipPath id="' + id + 'b"><rect x="-200" y="' + f(Y) + '" width="400" height="900"/></clipPath>';
  function two(d, inner) { return '<g clip-path="url(#' + id + 'a)">' + part(d, 0) + '</g><g clip-path="url(#' + id + 'b)">' + part(d, 1) + (inner || "") + '</g>'; }
  g += two(BACKS, '<path d="M-70 0 C-68 60 -66 120 -58 176 C-44 206 44 206 58 176 C66 120 68 60 70 0 Q40 -50 2 -76 Q-40 -50 -70 0 Z" fill="#ead9c2"/>');
  var ft = footTop(0, dy, 0.9, t, { leg: 1, q: o.in * 0.9, tip: o.red });
  g += ft + two(VAMP, P_("M-62 -120 C-54 -180 -36 -240 -20 -290", "#fff", 9, ' opacity=".55"') + P_("M-80 -20 Q-46 -76 2 -106 Q46 -76 80 -20", "#6b6265", 3));
  if (c > 0.01 && c < 0.99) g += '<rect x="-110" y="' + f(Y - 5) + '" width="220" height="10" rx="5" fill="#fff" opacity=".85"/>';
  if (c > 0.5) g += P_("M-54 -170 C-46 -220 -34 -258 -22 -292", "#fff", 7, ' opacity=".9"') + E(-3, -322, 7, 10, "#fff", 0, ' opacity=".8"');
  return G(x, y, s, g, 180);
}
