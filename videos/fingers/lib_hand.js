// ══════════════ فيديو البنصر ══════════════
function reach(x, y, s, P, flip, tx, ty, arm) {
  P = lerpPose(P, P, 0); var J = joints(P), lx = (tx - x) / s * (flip ? -1 : 1), ly = (ty - y) / s, dx = lx - J.S[0], dy = ly - J.S[1], d = Math.min(Math.hypot(dx, dy), 57.5), a = Math.atan2(dy, dx);
  var al = Math.acos(clamp((30 * 30 + d * d - 28 * 28) / (2 * 30 * d))), ua = a + al, E_ = [J.S[0] + Math.cos(ua) * 30, J.S[1] + Math.sin(ua) * 30];
  P["ua" + (arm || 1)] = ua * 180 / Math.PI; P["fa" + (arm || 1)] = Math.atan2(ly - E_[1], lx - E_[0]) * 180 / Math.PI; return P;
}
var NAILC = "#f8e2d6", MUS = "#c4564a", MUSD = "#8f3a32", TEND = "#f3ead2", TENDD = "#cdbf98", SLV = "#c79a3b", SLVD = "#a37c28", WOODC = "#c89b66", WOODD = "#a87c4c", EIC = "#5b86ad", EDMC = "#8a9c4c", JNC = "#e07a35";
function S(u, a, b) { return ease((u - a) / (b - a)); }                      // دخول ناعم بين ثانيتين
function hump(u, a, b, c, d) { return S(u, a, b) * (1 - S(u, c, d)); }

// ══ ضهر إيد يمين، الصوابع لفوق، الرسغ عند (0,0)، والكوع تحت عند y = 470. ══
// الصوابع بالترتيب: سبابة، وسطاني، بنصر، خنصر: [x المفصل, y, ميل, طول, عرض]
var DF = [[-64, -190, -8, 158, 41], [-20, -206, -2, 178, 43], [25, -200, 4, 164, 41], [66, -178, 12, 126, 35]];
var ARM = "M-56 -10 C-60 60 -78 180 -92 300 C-98 370 -96 420 -86 480 L88 480 C100 420 100 360 92 300 C82 180 66 60 62 -10 Z";
var PALM = "M-58 6 C-66 -30 -88 -70 -92 -118 C-95 -160 -92 -190 -82 -204 C-66 -216 -48 -212 -38 -220 C-20 -232 0 -226 8 -218 C24 -222 42 -214 48 -206 C64 -202 82 -190 85 -172 C90 -120 78 -50 64 6 Z";
function fingerPath(L_, w, tip) { var a = w / 2, b = tip * w / 2; return "M" + f(-a) + " 24 C" + f(-a * 1.04) + " " + f(-L_ * 0.3) + " " + f(-b * 1.06) + " " + f(-L_ * 0.6) + " " + f(-b) + " " + f(-L_ + b) + " C" + f(-b) + " " + f(-L_ - b * 0.32) + " " + f(b) + " " + f(-L_ - b * 0.32) + " " + f(b) + " " + f(-L_ + b) + " C" + f(b * 1.06) + " " + f(-L_ * 0.6) + " " + f(a * 1.04) + " " + f(-L_ * 0.3) + " " + f(a) + " 24 Z"; }
function bone(y1, y2, w) { var h = w * 0.62; return '<path d="M' + f(-h) + ' ' + f(y1) + ' C' + f(-h) + ' ' + f(y1 - 8) + ' ' + f(-w * 0.32) + ' ' + f(y1 - 12) + ' ' + f(-w * 0.32) + ' ' + f((y1 + y2) / 2) + ' C' + f(-w * 0.32) + ' ' + f(y2 + 12) + ' ' + f(-h * 0.9) + ' ' + f(y2 + 8) + ' ' + f(-h * 0.8) + ' ' + f(y2) + ' Q0 ' + f(y2 - 6) + ' ' + f(h * 0.8) + ' ' + f(y2) + ' C' + f(h * 0.9) + ' ' + f(y2 + 8) + ' ' + f(w * 0.32) + ' ' + f(y2 + 12) + ' ' + f(w * 0.32) + ' ' + f((y1 + y2) / 2) + ' C' + f(w * 0.32) + ' ' + f(y1 - 12) + ' ' + f(h) + ' ' + f(y1 - 8) + ' ' + f(h) + ' ' + f(y1) + ' Q0 ' + f(y1 + 6) + ' ' + f(-h) + ' ' + f(y1) + ' Z" fill="' + BONE + '" stroke="' + INK + '" stroke-width="1.6"/>'; }
// وتر: خط أبيض بحدود، وعليه علامات بتتحرك مع الشد (mv)
function tendon(P, w, col, mv, glow) {
  var d = smooth(P), s = glow > 0 ? '<path d="' + d + '" stroke="' + (typeof glow === "string" ? glow : ORANGE) + '" stroke-width="' + f(w + 16) + '" fill="none" stroke-linecap="round" opacity="' + f(0.35 * glow) + '"/>' : "";
  s += '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 3) + '" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + (col || TEND) + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round"/>';
  if (mv != null) s += '<path d="' + d + '" stroke="' + TENDD + '" stroke-width="' + f(w * 0.7) + '" fill="none" stroke-dasharray="3 15" stroke-dashoffset="' + f(-mv) + '"/>';
  return s;
}
// عضلة مغزلية على مسار، بتتنفخ مع الشد (k)
function muscle(P, w, col, colD, k, t) {
  P = crPts(P, 8); var N = 26, A = [], B = [], i, F = []; for (i = 0; i <= N; i++) F.push(along(P, i / N));
  for (i = 0; i <= N; i++) { var a = F[Math.max(0, i - 1)], b = F[Math.min(N, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, h = (w * (1 + 0.22 * k)) / 2 * Math.pow(Math.sin(Math.PI * (0.05 + 0.9 * i / N)), 0.75); A.push([F[i][0] - dy / l * h, F[i][1] + dx / l * h]); B.push([F[i][0] + dy / l * h, F[i][1] - dx / l * h]); }
  var d = poly(A.concat(B.reverse())) + " Z", s = '<path d="' + d + '" fill="' + col + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>', fib = "";
  [-0.55, -0.2, 0.2, 0.55].forEach(function (q) { fib += '<path d="' + poly(A.map(function (p, j) { var o = B[N - j]; return [lerp(p[0], o[0], 0.5 + q / 2), lerp(p[1], o[1], 0.5 + q / 2)]; })) + '" stroke="' + colD + '" stroke-width="2" fill="none" opacity=".6"/>'; });
  return s + fib + (k > 0 ? '<path d="' + d + '" fill="#ffd9a0" opacity="' + f(0.28 * k * (0.6 + 0.4 * Math.sin(t * 7))) + '"/>' : "");
}
// o: t, e[4] فرد الصباع (1 مفرود، 0 متني)، lift[4] مرفوع عن الترابيزة، th الإبهام مرفوع، jit رعشة البنصر، table (ضل)، sleeve، xr (شفاف)، bones، md (العضلات والأوتار)
//    ed/ei/edm قوة كل عضلة، kEI/kEDM ظهور العضلات الزيادة، jn ظهور الوصلات، jh توهجها، pull الوسطاني بيشد لقدام، drag البنصر متشد معاه، cut، dim[4]، hot (صباع منوّر)
function dhand(x, y, s, o) {
  o = o || {}; var t = o.t || 0, g = "", xr = o.xr || 0, e = o.e || [1, 1, 1, 1], lf = o.lift || [0, 0, 0, 0], sk = xr > 0.5 ? "#f4dcc8" : SKINB, i;
  if (o.table) g += '<g transform="translate(12 14)" opacity=".2"><path d="' + ARM + '" fill="#2a2622"/><path d="' + PALM + '" fill="#2a2622"/></g>';
  g += shape(ARM, sk, false, 2.6) + '<path d="' + ARM + '" fill="url(#hatch)" opacity=".25"/>';
  if (o.sleeve) g += shape("M-72 118 C-20 130 30 130 78 118 C92 220 104 340 106 700 L-110 700 C-108 340 -88 220 -72 118 Z", SLV, true, 2.6) + shape("M-74 112 C-20 126 30 126 80 112 L84 146 C30 160 -20 160 -78 146 Z", SLVD, false, 2.4);
  // الإبهام
  var tl = o.th || 0, thb = '<path d="M26 30 C-4 6 -38 -34 -58 -78 C-68 -102 -74 -122 -66 -134 C-56 -146 -40 -140 -32 -126 C-18 -100 6 -66 34 -46 Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' + (xr > 0.5 ? "" : '<path d="M-62 -116 C-66 -130 -54 -138 -44 -128 L-36 -112 C-42 -104 -54 -104 -62 -116 Z" fill="' + NAILC + '" stroke="' + INK + '" stroke-width="1.5"/><path d="M-46 -72 q8 -2 13 -9 M-43 -66 q8 -2 13 -9" stroke="' + INK + '" stroke-width="1.3" fill="none" opacity=".45"/>');
  if (tl > 0) g += '<g transform="translate(' + f(-60 + 16 * tl) + ' ' + f(-60 + 34 * tl) + ')" opacity="' + f(0.22 * tl) + '"><path d="M26 30 C-4 6 -38 -34 -58 -78 C-68 -102 -74 -122 -66 -134 C-56 -146 -40 -140 -32 -126 C-18 -100 6 -66 34 -46 Z" fill="#2a2622"/></g>';
  g += G(-66, -56 - 6 * tl, 1 + 0.13 * tl, thb, -6 * tl);
  // الصوابع
  var tips = [];
  DF.forEach(function (q, i) {
    var L_ = lerp(q[3] * 0.3, q[3], e[i]), w = q[4], l = lf[i], rot = q[2] + (i === 2 ? (o.jit || 0) * Math.sin(t * 38) : 0), fp = fingerPath(L_, w, e[i] > 0.7 ? 0.82 : 0.95), a = rot * Math.PI / 180, dimC = o.dim && o.dim[i] ? "#c9c2b4" : sk;
    var fg = '<path d="' + fp + '" fill="' + dimC + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><path d="' + fp + '" fill="url(#hatch)" opacity=".18"/>';
    if (o.hot === i) fg += '<path d="' + fp + '" fill="' + ORANGE + '" opacity="' + f(0.16 + 0.1 * Math.sin(t * 5)) + '"/>';
    if (e[i] > 0.75 && xr <= 0.5) fg += '<path d="M' + f(-w * 0.27) + ' ' + f(-L_ + 30) + ' C' + f(-w * 0.3) + ' ' + f(-L_ + 2) + ' ' + f(w * 0.3) + ' ' + f(-L_ + 2) + ' ' + f(w * 0.27) + ' ' + f(-L_ + 30) + ' Q0 ' + f(-L_ + 37) + ' ' + f(-w * 0.27) + ' ' + f(-L_ + 30) + ' Z" fill="' + NAILC + '" stroke="' + INK + '" stroke-width="1.5"/>';
    if (xr <= 0.5) [0.42, 0.7].forEach(function (k, j) { if (e[i] < 0.75) return; for (var m = -1; m < 2; m++) fg += '<path d="M' + f(-w * 0.24) + ' ' + f(-L_ * k + m * 6) + ' q' + f(w * 0.24) + ' ' + f(m * 4) + ' ' + f(w * 0.48) + ' 0" stroke="' + INK + '" stroke-width="1.2" fill="none" opacity=".4"/>'; });
    if (o.bones && e[i] > 0.6) fg += op(o.bones, bone(-6, -L_ * 0.44, w * 0.5) + bone(-L_ * 0.48, -L_ * 0.72, w * 0.44) + bone(-L_ * 0.76, -L_ + 9, w * 0.38));
    if (l > 0) g += G(q[0] + 20 * l, q[1] + 34 * l, 1, '<path d="' + fp + '" fill="#2a2622" opacity="' + f(0.22 * l) + '"/>', rot);
    g += G(q[0], q[1] - 5 * l, 1 + 0.12 * l, fg, rot);
    tips.push([q[0] + Math.sin(a) * L_, q[1] - Math.cos(a) * L_]);
  });
  g += '<path d="' + PALM + '" fill="' + sk + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><path d="' + PALM + '" fill="url(#hatch)" opacity=".18"/><path d="M-55.5 -14 H60.5 L62.5 40 H-57 Z" fill="' + sk + '"/>';
  if (o.bones) { var bb = ""; DF.forEach(function (q) { var r = Math.atan2(q[0] * 0.55, 150) * 180 / Math.PI; bb += G(q[0] * 0.42, -52, 1, bone(0, -Math.hypot(q[0] * 0.58, q[1] + 58), q[4] * 0.5), r); }); for (i = 0; i < 7; i++) bb += circle(-34 + (i % 4) * 22 + (i > 3 ? 12 : 0), -34 + (i > 3 ? 22 : 0), 11.5, BONE, false, 1.6); g += op(o.bones, bb); }
  if (xr <= 0.5) DF.forEach(function (q, i) { g += '<path d="M' + f(q[0] * 0.4) + ' -30 Q' + f(q[0] * 0.75) + ' -110 ' + f(q[0]) + ' ' + f(q[1] + 26) + '" stroke="#dba585" stroke-width="3" fill="none" opacity=".7"/><path d="M' + f(q[0] - 13) + ' ' + f(q[1] + 14) + ' q13 -11 26 0 M' + f(q[0] - 10) + ' ' + f(q[1] + 20) + ' q10 -7 20 0" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".45"/>'; });
  // العضلات والأوتار
  if (o.md) {
    var m = "", ed = o.ed || 0, pl = o.pull || 0, dg = o.drag || 0, mv = [-ed * 16, pl * 22 - ed * 16 * (1 - pl), dg * 16 - ed * 10 * (1 - dg), -ed * 16], TP = [], root = [-6, 96];
    DF.forEach(function (q, i) {
      var tp = [lerp(q[0], tips[i][0], e[i] > 0.6 ? 0.8 : 0.7), lerp(q[1], tips[i][1], e[i] > 0.6 ? 0.8 : 0.7)], ox = (i - 1.5) * 9;
      var P = [[root[0] + ox * 0.6, root[1]], [ox - 2, 30], [ox, -6], [lerp(ox, q[0], 0.55), -92], [q[0], q[1] + 20], tp];
      if (i === 2 && dg > 0) P[3] = [P[3][0] - 7 * dg, P[3][1]]; TP.push(P);
    });
    // العضلات الزيادة: السبابة (عميقة)، والخنصر (رفيعة على الجنب)
    if (o.kEI) { var PI = [[34, 250], [18, 170], [4, 96], [-6, 10], [-26, -90], [-55, -168]]; m += op(o.kEI, tendon(PI.slice(2), 8, "#bcd3e6", -(o.ei || 0) * 16, (o.ei || 0)) + muscle([[46, 292], [34, 215], [14, 130], [6, 92]], 42, EIC, "#36597a", o.ei || 0, t)); }
    if (o.kEDM) { var PM = [[62, 180], [50, 90], [40, 10], [58, -80], [76, -160], [DF[3][0] + 14, -190]]; m += op(o.kEDM, tendon(PM, 8, "#dbe3b4", -(o.edm || 0) * 16, (o.edm || 0)) + muscle([[14, 440], [54, 360], [68, 260], [60, 160]], 34, EDMC, "#5c6b2a", o.edm || 0, t)); }
    DF.forEach(function (q, i) { m += tendon(TP[i], 10, o.dim && o.dim[i] ? "#d8d2c4" : TEND, mv[i], (o.gl && o.gl[i]) || 0); });
    m += muscle([[-52, 466], [-44, 380], [-26, 270], [-10, 160], [-6, 74]], 86, MUS, MUSD, ed, t);
    // الوصلات بين الأوتار، عند ضهر الإيد قبل المفاصل
    if (o.jn) {
      var ja = function (i, dy) { var P = TP[i], a = P[3], b = P[4], k = 0.52 + dy; return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; };
      [[1, 2, 0.26 + 0.24 * pl, 0.02 + 0.16 * dg, 0], [3, 2, 0.28, -0.04 + 0.16 * dg, 1]].forEach(function (c) {
        var a = ja(c[0], c[2]), b = ja(c[1], c[3]), k = clamp((o.jn - c[4] * 0.5) * 2); if (k <= 0) return;
        var draw = function (p, q) { if (o.jh) m += line(p[0], p[1], q[0], q[1], ORANGE, 26, ' opacity="' + f(0.35 * o.jh * (0.7 + 0.3 * Math.sin(t * 6))) + '"'); m += line(p[0], p[1], q[0], q[1], INK, 14) + line(p[0], p[1], q[0], q[1], JNC, 10); };
        var cu = c[4] === 0 ? clamp((o.cut || 0) * 2) : clamp((o.cut || 0) * 2 - 1), en = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
        if (cu <= 0) draw(a, en); else { draw(a, [lerp(a[0], b[0], 0.5 - 0.22 * cu), lerp(a[1], b[1], 0.5 - 0.22 * cu)]); draw(b, [lerp(a[0], b[0], 0.5 + 0.22 * cu), lerp(a[1], b[1], 0.5 + 0.22 * cu)]); }
      });
    }
    g += op(o.md, m);
  }
  return G(x, y, s, g, o.rot || 0);
}
function tipOf(x, y, s, i, L_) { var q = DF[i], a = q[2] * Math.PI / 180, l = q[3] * (L_ || 1); return [x + s * (q[0] + Math.sin(a) * l), y + s * (q[1] - Math.cos(a) * l)]; }

// اسم جزء: نقطة على الجزء وخط لكارت صغير مركزه (cx, cy)
function LB(px, py, cx, cy, text, col, k, sz) { k = clamp(k); if (k <= 0) return ""; var a = clamp(k * 1.7); return line(px, py, lerp(px, cx, a), lerp(py, cy, a), INK, 2.2) + circle(px, py, 6, col, false, 1.8) + tag(text, cx, cy, (k - 0.45) / 0.55, col, sz); }
// ══ ترابيزة خشب من فوق ══
function tableTop(t) { var g = '<rect x="-600" y="-600" width="1840" height="2400" fill="' + WOODC + '"/>'; for (var i = 0; i < 12; i++) { var y = -300 + i * 150; g += '<path d="M-600 ' + y + ' H1240" stroke="' + WOODD + '" stroke-width="3"/>'; for (var j = 0; j < 3; j++) g += '<path d="M' + f(-500 + j * 560 + hash(i * 3 + j) * 200) + ' ' + f(y + 50 + j * 24) + ' q90 -16 190 0 t170 0" stroke="' + WOODD + '" stroke-width="2" fill="none" opacity=".6"/>'; } return g + '<rect x="-600" y="-600" width="1840" height="2400" fill="url(#hatch)" opacity=".3"/>'; }
// كارت: الإيد من الجنب على الترابيزة، وصباع واحد بيترفع (k)، ولو stuck بيرتعش
function sideCard(x, y, s, k, t, o) {
  o = o || {}; var ang = -34 * k + (o.stuck ? Math.sin(t * 38) * 1.4 : 0), g = card(-250, -120, 500, 225);
  g += clipD("M-248 -118 H248 V103 H-248 Z", R(-260, 52, 520, 60, WOODC, 2.4));
  var fin = '<path d="M0 -17 C50 -20 100 -16 140 -8 C160 -4 162 14 142 16 C100 18 50 18 0 17 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M132 -8 q18 0 22 10 l-22 -2 Z" fill="' + NAILC + '" stroke="' + INK + '" stroke-width="1.4"/><path d="M54 -17 v10 M96 -15 v8" stroke="' + INK + '" stroke-width="1.3" opacity=".5"/>';
  if (k > 0.05) g += '<path d="M192 32 A170 170 0 0 0 ' + f(20 + 172 * Math.cos(34 * k * Math.PI / 180)) + ' ' + f(32 - 172 * Math.sin(34 * k * Math.PI / 180)) + '" stroke="' + OLIVE + '" stroke-width="5" stroke-dasharray="9 8" fill="none"/>';
  g += G(20, 34, 1, '<g opacity=".55">' + fin + '</g>');
  g += shape("M-246 -34 C-190 -38 -150 -36 -110 -28 C-60 -26 -10 0 24 14 L26 50 C-30 54 -90 52 -120 44 C-160 34 -200 30 -246 32 Z", SKINB, false, 2.6) + shape("M-248 -46 L-176 -44 L-176 40 L-248 42 Z", SLV, true, 2.4);
  g += G(20, 33, 1, fin, ang);
  if (o.stuck) g += [70, 120].map(function (px) { return G(px + 20, 12, 1, '<path d="M0 0 V34" stroke="#6b6f75" stroke-width="7"/>' + E(0, 0, 13, 5, "#b9bcc0", 2)); }).join("");
  return G(x, y, s, g);
}
function nail(x, y, k, t) { k = pop(k); return k <= 0 ? "" : G(x, y, k, circle(4, 6, 15, "rgba(42,38,34,.3)", false, 0) + circle(0, 0, 14, "#b9bcc0", false, 2.6) + '<path d="M-6 -5 a8 8 0 0 1 8 -3" stroke="#fff" stroke-width="2.6" fill="none"/>'); }
function okTip(x, y, k) { return check(x, y, k).replace(/scale\(([\d.]+)\)/, function (m, v) { return "scale(" + (+v * 0.62).toFixed(3) + ")"; }); }
function upA(x, y, k, t, col) { return k <= 0 ? "" : op(k, arrow(x, y + 6 * Math.sin(t * 6), x, y - 62 + 6 * Math.sin(t * 6), col || OLIVE, 9)); }
function wall(t) { return paper() + '<rect x="-600" y="850" width="1840" height="900" fill="' + FLOORC + '"/><path d="M-600 850 H1240" stroke="' + INK + '" stroke-width="3"/><path d="M-600 850 h1840 v-24 h-1840 Z" fill="#d9ccb0" stroke="' + INK + '" stroke-width="2"/>'; }
function lampH(x, t) { var a = Math.sin(t * 1.3) * 3; return '<g transform="rotate(' + f(a) + ' ' + x + ' -40)">' + line(x, -60, x, 90, INK, 4) + shape("M" + (x - 60) + " 150 L" + (x - 28) + " 90 H" + (x + 28) + " L" + (x + 60) + " 150 Z", ORANGE, true, 2.6) + circle(x, 156, 13, "#ffe9a8", false, 2) + '<circle cx="' + x + '" cy="180" r="120" fill="url(#glowW)" opacity=".8"/></g>'; }
function windowW(x, y, t) { return R(x, y, 170, 210, "#bcd3de", 4, 6) + clipD("M" + x + " " + y + " h170 v210 h-170 Z", G(wrap(x + t * 9, x - 60, x + 230), y + 60, 1, E(0, 0, 34, 16, "#fff", 0) + E(22, -8, 24, 16, "#fff", 0) + E(-20, 6, 24, 11, "#fff", 0))) + line(x + 85, y, x + 85, y + 210, INK, 4) + line(x, y + 105, x + 170, y + 105, INK, 4) + R(x - 10, y + 206, 190, 14, "#d9ccb0", 2.4, 3); }
var HOLD = { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 62, fa1: -62, ua2: 96, fa2: 92, hd: 6 };
function bigInset(cx, cy, r, k, inner) { return inset(cx, cy, r, '<rect x="' + (-r) + '" y="' + (-r) + '" width="' + 2 * r + '" height="' + 2 * r + '" fill="#e6efe9"/>' + inner, k); }
function rope(a, b, y, k, t) { if (k <= 0) return ""; var x2 = lerp(a, b, k), g = ""; [0, 15, 30].forEach(function (d, i) { var yy = y + d, dd = "M" + f(a) + " " + f(yy) + " Q" + f((a + x2) / 2) + " " + f(yy + 14) + " " + f(x2) + " " + f(yy - 4); g += '<path d="' + dd + '" stroke="' + INK + '" stroke-width="15" fill="none" stroke-linecap="round"/><path d="' + dd + '" stroke="#d8b06a" stroke-width="11" fill="none" stroke-linecap="round"/><path d="' + dd + '" stroke="#a37b3c" stroke-width="11" fill="none" stroke-dasharray="2.5 7"/>'; }); return g; }

function note(x, y, s, col, two) { return G(x, y, s, two ? E(-14, 20, 11, 8, col, 1.6) + E(20, 14, 11, 8, col, 1.6) + line(-4, 20, -4, -24, col, 4) + line(30, 14, 30, -30, col, 4) + line(-4, -24, 30, -30, col, 8) : E(0, 20, 12, 9, col, 1.6) + line(11, 18, 11, -28, col, 4) + '<path d="M11 -28 q18 8 14 26" stroke="' + col + '" stroke-width="4" fill="none"/>'); }
