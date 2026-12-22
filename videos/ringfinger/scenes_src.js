// ══════════════ فيديو البنصر ══════════════
function reach(x, y, s, P, flip, tx, ty, arm) {
  P = lerpPose(P, P, 0); var J = joints(P), lx = (tx - x) / s * (flip ? -1 : 1), ly = (ty - y) / s, dx = lx - J.S[0], dy = ly - J.S[1], d = Math.min(Math.hypot(dx, dy), 57.5), a = Math.atan2(dy, dx);
  var al = Math.acos(clamp((30 * 30 + d * d - 28 * 28) / (2 * 30 * d))), ua = a + al, E_ = [J.S[0] + Math.cos(ua) * 30, J.S[1] + Math.sin(ua) * 30];
  P["ua" + (arm || 1)] = ua * 180 / Math.PI; P["fa" + (arm || 1)] = Math.atan2(ly - E_[1], lx - E_[0]) * 180 / Math.PI; return P;
}
var NAILC = "#f8e2d6", MUS = "#c4564a", MUSD = "#8f3a32", TEND = "#f3ead2", TENDD = "#cdbf98", SLV = "#4e7d5b", SLVD = "#3d6448", WOODC = "#c89b66", WOODD = "#a87c4c", EIC = "#5b86ad", EDMC = "#8a9c4c", JNC = "#e07a35";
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

// ══════════════ المشاهد ══════════════
// 0: إيد مقبوضة، البنصر بيحاول يطلع والجيران بيطلعوا معاه
shot(0, camPush(320, 540, 0.98, 1.12), function (u, d, t) {
  var k = S(u, 0.6, 1.5) * (0.72 + 0.16 * Math.sin(u * 5)), q = 0.55 * S(u, 1.5, 2.3) * (0.8 + 0.2 * Math.sin(u * 5)), tp = tipOf(320, 700, 1.5, 2, 0.3 + 0.7 * k);
  return paper() + '<circle cx="330" cy="470" r="420" fill="url(#glowW)"/>' + dhand(320, 700, 1.5, { t: t, sleeve: 1, e: [0.02 + q * 0.25, 0.02 + q, k, 0.02 + q * 1.1], hot: 2, jit: 1.2 * S(u, 1.2, 1.6), rot: Math.sin(t * 1.5) * 1.5 }) +
    upA(tp[0], tp[1] - 40, hump(u, 0.4, 0.7, 2.6, 3), t, ORANGE) + LB(368, 330, 520, 150, "البنصر", ORANGE, S(u, 0.7, 1.4), 26) + qMark(130, 230, (u - 3.3) / 0.5, t, 1.1);
});
// 1: الراجل واثق من نفسه وبيحرك صوابعه
shot(1, camPush(320, 560, 1, 1.07), function (u, d, t) {
  var w = function (i) { return 0.75 + 0.25 * Math.sin(t * 6 + i * 1.3); };
  return wall(t) + windowW(60, 180, t) + lampH(480, t) + person(210, 610, 3.9, Object.assign({}, HOLD, { hd: 4 + Math.sin(t * 3) * 4, fa1: -62 + Math.sin(t * 4) * 5 }), { who: "rf", t: t }) +
    bigInset(478, 470, 128, u / 0.4, dhand(0, 118, 0.52, { t: t, sleeve: 1, e: [w(0), w(1), w(2), w(3)] })) + bubble("سهل!", 330, 250, (u - 0.5) / 0.4, 36, -50) + tag("نصعّبها؟", 478, 680, (u - 1.5) / 0.4, ORANGE, 34);
});
// 2: الكف على الترابيزة والوسطاني بيتني لجوه
shot(2, camMove([320, 540, 0.95], [320, 480, 1.1]), function (u, d, t) {
  var dn = S(u, 0, 0.9), fo = S(u, 1.9, 2.8), y = lerp(880, 700, dn), c = lerp(1.7, 1.4, dn), m = tipOf(320, y, c, 1, 0.3 + 0.7 * (1 - fo));
  return tableTop(t) + (u > 0.8 && u < 1.5 ? op(1 - (u - 0.8) / 0.7, '<ellipse cx="320" cy="560" rx="' + f(200 + (u - 0.8) * 220) + '" ry="' + f(260 + (u - 0.8) * 220) + '" fill="none" stroke="#fff3c8" stroke-width="7"/>') : "") +
    dhand(320, y, c, { t: t, table: 1, sleeve: 1, e: [1, 1 - fo, 1, 1], hot: u > 1.7 ? 1 : null, rot: Math.sin(t * 1.2) * 0.6 }) +
    (fo > 0 ? '<path d="M' + f(m[0] - 10) + ' ' + f(180) + ' C' + f(m[0] - 60) + ' 230 ' + f(m[0] - 50) + ' 290 ' + f(m[0] - 6) + ' ' + f(lerp(190, 316, fo)) + '" stroke="' + ORANGE + '" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="16 12" stroke-dashoffset="' + f(-t * 40) + '"/>' : "") +
    tag("اتني الوسطاني", 320, 130, (u - 1.9) / 0.4, ORANGE, 34);
});
// 3: الإبهام، السبابة، الخنصر بيترفعوا بالدور
shot(3, camMove([320, 540, 0.98], [320, 540, 1.02]), function (u, d, t) {
  var a = hump(u, 1.45, 1.85, 2.4, 2.7), b = hump(u, 3.5, 3.9, 4.35, 4.6), c = S(u, 5.4, 5.8), X = 330, Y = 640, s = 1.32, i0 = tipOf(X, Y, s, 0), i3 = tipOf(X, Y, s, 3), nm = u < 2.6 ? "الإبهام" : u < 4.5 ? "السبابة" : "الخنصر", k = Math.max(a, b, c);
  return tableTop(t) + dhand(X, Y, s, { t: t, table: 1, sleeve: 1, e: [1, 0, 1, 1], th: a, lift: [b, 0, 0, c], hot: u >= 2.6 && u < 4.5 ? 0 : u >= 4.5 ? 3 : null }) +
    okTip(78, 385, (u - 1.75) / 0.4) + okTip(i0[0] - 10, i0[1] - 60, (u - 3.8) / 0.4) + okTip(i3[0] + 30, i3[1] - 60, (u - 5.7) / 0.4) +
    sideCard(320, 905, 1.08, k, t) + tag(nm, 320, 758, 1, OLIVE, 32);
});
// 4: البنصر لازق
shot(4, camMove([330, 520, 1], [368, 400, 1.35]), function (u, d, t) {
  var try_ = u < 2.1 ? hump(u, 0.3, 0.6, 1.0, 1.3) : 0, st = u > 2.15 ? 1 : 0, X = 330, Y = 640, s = 1.32, q = tipOf(X, Y, s, 2, 0.32), r = tipOf(X, Y, s, 2, 0.72);
  return tableTop(t) + dhand(X, Y, s, { t: t, table: 1, sleeve: 1, e: [1, 0, 1, 1], hot: 2, jit: (try_ > 0.1 || (st && Math.sin(u * 5) > -0.3)) ? 1.3 : 0.25 }) +
    upA(tipOf(X, Y, s, 2)[0], 145, hump(u, 0.2, 0.5, 1.6, 2), t, ORANGE) + nail(q[0], q[1], (u - 2.2) / 0.3, t) + nail(r[0], r[1], (u - 2.5) / 0.3, t) + crossMark(505, 185, 0.85, (u - 2.2) / 0.4) +
    op(1 - S(u, 2.4, 3), sideCard(320, 905, 1.08, 0, t, { stuck: 1 }));
});
// 5: ليه؟
shot(5, camPush(320, 520, 1.02, 1.12), function (u, d, t) {
  return wall(t) + windowW(60, 180, t) + lampH(480, t) + person(210, 610, 3.9, Object.assign({}, HOLD, { hd: 10 + Math.sin(t * 2) * 3 }), { who: "rf", t: t, mouth: u < 1 }) +
    bigInset(478, 470, 128, 1, dhand(0, 118, 0.52, { t: t, sleeve: 1, e: [0.05, 0.05, 0.45 + 0.1 * Math.sin(t * 7), 0.2], hot: 2, jit: 2 })) + qMark(350, 230, (u - 0.1) / 0.4, t, 0.9) + qMark(520, 270, (u - 0.5) / 0.4, t + 1, 0.55);
});
// 6: مفيش عضلات رفع جوه الصوابع
shot(6, camMove([320, 520, 1], [330, 330, 1.35]), function (u, d, t) {
  var x = S(u, 0.5, 1.4), w = [0, 1, 2, 3].map(function (i) { return 0.92 + 0.08 * Math.sin(t * 4 + i); });
  return paper() + dhand(320, 660, 1.4, { t: t, e: w, xr: x, bones: x, md: 0 }) + LB(tipOf(320, 660, 1.4, 2, 0.6)[0], tipOf(320, 660, 1.4, 2, 0.6)[1], 490, 38, "عضم", BLUE, S(u, 1.3, 1.9), 22) +
    tag("مفيش عضلات رفع هنا", 335, 455, (u - 2.7) / 0.4, ORANGE, 29) + ring(345, 230, 185, t, S(u, 2.2, 3));
});
// ══ الرسمة المشتركة: الدراع كله ══
var AX = 320, AY = 470;
function armAll(t, o) { return paper() + dhand(AX, AY, 1.12, Object.assign({ t: t, xr: 1, md: 1 }, o)); }
// 7: من الصوابع للدراع
shot(7, function (u, d) { var k = S(u, 0, 1.1); return [320, lerp(270, 760, k), lerp(1.3, 1.2, k)]; }, function (u, d, t) {
  var g = armAll(t, { ed: 0.5 + 0.5 * Math.sin(t * 5), kEI: 0, md: S(u, 0.1, 0.8) });
  return g + LB(250, 985, 140, 940, "الكوع", BLUE, S(u, 1.5, 2), 24) + LB(382, 474, 510, 520, "الرسغ", BLUE, S(u, 2, 2.5), 24) + LB(290, 800, 500, 790, "العضلات", ORANGE, S(u, 0.8, 1.3), 25);
});
// عروسة ماريونيت: الخيوط بتشد الإيدين والرجلين
function puppet(x, y, s, t) {
  var a = Math.sin(t * 4) * 14, b = Math.sin(t * 4 + 2) * 14, g = "";
  g += G(0, -165, 1, R(-78, -7, 156, 14, WOODD, 2.4, 6) + R(-7, -34, 14, 60, WOODD, 2.4, 6), Math.sin(t * 4) * 6);
  [[-74, -158, -62, 10 + a], [74, -158, 62, 10 + b], [-30, -160, -26, 92 + b * 0.8], [30, -160, 26, 92 + a * 0.8], [0, -140, 0, -72]].forEach(function (q) { g += line(q[0], q[1], q[2], q[3], INK, 1.8); });
  g += tube([[-14, 58], [-24, 92 + b * 0.8], [-22, 130 + b * 0.4]], 13, "#3d4a5c") + tube([[14, 58], [24, 92 + a * 0.8], [22, 130 + a * 0.4]], 13, "#3d4a5c") + E(-28, 136 + b * 0.4, 16, 8, "#7a4a2a", 2) + E(28, 136 + a * 0.4, 16, 8, "#7a4a2a", 2);
  g += tube([[-24, -14], [-48, 4 + a * 0.4], [-62, 10 + a]], 12, ORANGE) + tube([[24, -14], [48, 4 + b * 0.4], [62, 10 + b]], 12, ORANGE) + circle(-64, 12 + a, 9, "#e7c08c", false, 2) + circle(64, 12 + b, 9, "#e7c08c", false, 2);
  g += shape("M-26 -24 C-10 -32 10 -32 26 -24 L22 62 H-22 Z", ORANGE, true, 2.4) + circle(0, 0, 3.5, INK, false, 0) + circle(0, 22, 3.5, INK, false, 0);
  g += circle(0, -54, 30, "#e7c08c", false, 2.4) + shape("M-32 -60 C-28 -92 28 -92 32 -60 C16 -70 -16 -70 -32 -60 Z", "#7a4a2a", false, 2.2) + circle(-10, -52, 3.4, INK, false, 0) + circle(10, -52, 3.4, INK, false, 0) + line(-9, -38, -9, -28, INK, 1.8) + line(9, -38, 9, -28, INK, 1.8) + '<path d="M-9 -38 H9" stroke="' + INK + '" stroke-width="2"/>' + circle(-19, -44, 4, "#e59a80", false, 0) + circle(19, -44, 4, "#e59a80", false, 0);
  return G(x, y, s, g);
}
// 8: الأوتار زي خيوط الماريونيت
shot(8, camMove([320, 520, 1.0], [320, 540, 1.0]), function (u, d, t) {
  var w = function (i) { return 0.8 + 0.2 * Math.sin(t * 4 - i * 1.4); }, m = S(u, 2.1, 2.7), x = lerp(320, 190, m);
  return paper() + dhand(x, lerp(470, 490, m), lerp(1.12, 1, m), { t: t, xr: 1, md: 1, e: [w(0), w(1), w(2), w(3)], ed: 0.5 + 0.5 * Math.sin(t * 4), gl: [1, 1, 1, 1].map(function (v) { return v * hump(u, 0.9, 1.3, 2.1, 2.5); }) }) +
    LB(x + 8, 340, 500, 300, "أوتار", BLUE, hump(u, 1.0, 1.5, 2.1, 2.4), 28) + (m > 0 ? G(lerp(760, 478, m), 560, 1, card(-142, -300, 284, 540, "#e6efe9") + puppet(0, 0, 1.42, t)) : "");
});
// 9: إيد ماسكة الدراع وحاسة بالعضلات
shot(9, camMove([320, 520, 1], [320, 700, 1.25]), function (u, d, t) {
  var w = function (i) { return 0.78 + 0.22 * Math.sin(t * 6 - i * 1.4); }, k = S(u, 0, 0.7), ed = 0.5 + 0.5 * Math.sin(t * 6), g = paper(), gx = lerp(260, 0, k);
  g += dhand(AX, AY, 1.12, { t: t, e: [w(0), w(1), w(2), w(3)] });
  g += '<g opacity="' + f(0.55 + 0.3 * ed) + '">' + G(AX, AY, 1.12, muscle([[-52, 466], [-44, 380], [-26, 270], [-10, 160], [-6, 74]], 86, "#e2937c", "#b8604c", ed, t)) + '</g>';
  // الإيد التانية: الكف من اليمين والصوابع لافّة على الدراع
  var h = shape("M410 700 C470 690 560 700 900 760 L900 960 C620 930 470 920 410 890 C396 830 396 760 410 700 Z", SKINB, true, 2.8) + shape("M600 700 L900 750 L900 980 L590 930 C580 850 584 770 600 700 Z", SLV, true, 2.8);
  [[716, 192], [760, 212], [804, 210], [846, 186]].forEach(function (q, i) { var pr = 4 * Math.sin(t * 6 + i * 0.5); h += '<g transform="translate(' + f(-pr) + ' 0)">' + R(430 - q[1], q[0] - 22, q[1] + 22, 42, SKINB, 2.6, 21) + R(434 - q[1], q[0] - 13, 24, 24, NAILC, 1.6, 10) + line(500 - q[1], q[0] - 14, 500 - q[1], q[0] + 14, INK, 1.4, ' opacity=".4"') + '</g>'; });
  g += '<g transform="translate(' + f(gx) + ' 0)">' + h + '</g>';
  for (var i = 0; i < 3; i++) { var p = (t * 0.9 + i / 3) % 1; g += op((1 - p) * S(u, 2, 2.5), '<path d="M' + f(196 - p * 50) + ' ' + 700 + ' q-26 70 0 140" stroke="' + ORANGE + '" stroke-width="7" fill="none" stroke-linecap="round"/>'); }
  return g + tag("حاسس بيها؟", 170, 590, (u - 2.1) / 0.4, ORANGE, 30);
});
// 10: عضلة واحدة وأربع أوتار
shot(10, camMove([320, 740, 1.3], [320, 480, 0.92]), function (u, d, t) {
  var g = armAll(t, { ed: hump(u, 0.2, 0.6, 1.5, 2) , gl: [0, 1, 2, 3].map(function (i) { return hump(u, 1.7 + i * 0.25, 2 + i * 0.25, 9, 10); }), e: [1, 1, 1, 1] });
  [0, 1, 2, 3].forEach(function (i) { var q = tipOf(AX, AY, 1.12, i, 1); g += callout(["١", "٢", "٣", "٤"][i], q[0], q[1] - 32, (u - 1.8 - i * 0.25) / 0.35).replace(/scale\(([\d.]+)\)/, function (m, v) { return "scale(" + (+v * 1.5).toFixed(3) + ")"; }); });
  return g + LB(290, 820, 462, 960, "عضلة واحدة", ORANGE, S(u, 0.4, 1), 25);
});
// 11: عضلة السبابة
shot(11, camMove([320, 600, 1.1], [300, 440, 1.12]), function (u, d, t) {
  var pt = S(u, 2.3, 2.9), k = S(u, 0.4, 1.1), e = 1 - 0.92 * pt, tp = tipOf(AX, AY, 1.12, 0);
  return armAll(t, { e: [1, e, e, e], kEI: k, ei: 0.4 + 0.6 * Math.abs(Math.sin(t * 4)) * k, rot: pt * Math.sin(t * 5) * 1.6, hot: 0 }) + LB(366, 715, 470, 900, "عضلة السبابة", BLUE, S(u, 0.9, 1.5), 24) + upA(tp[0] - 4, tp[1] - 24, pt, t, BLUE);
});
// 12: عضلة الخنصر
shot(12, camMove([320, 520, 1.0], [350, 500, 1.1]), function (u, d, t) {
  var k = S(u, 0.2, 0.7), up = 0.5 + 0.5 * Math.sin(t * 5), e = 0.08, tp = tipOf(AX, AY, 1.12, 3);
  return armAll(t, { e: [e, e, e, 1], kEI: 0.35, kEDM: k, edm: k * up, hot: 3 }) + LB(396, 740, 515, 660, "عضلة الخنصر", OLIVE, S(u, 0.5, 1), 24) + upA(tp[0] + 4, tp[1] - 24, k, t, OLIVE);
});
// 13: البنصر مالوش
shot(13, camMove([330, 500, 1], [345, 380, 1.18]), function (u, d, t) {
  var tp = tipOf(AX, AY, 1.12, 2), k = S(u, 1, 1.6);
  return armAll(t, { dim: [0, 0, 1, 0], kEI: 0.9, kEDM: 0.9, jit: 0.8 }) + okTip(tipOf(AX, AY, 1.12, 0)[0] - 8, tipOf(AX, AY, 1.12, 0)[1] - 36, u / 0.3) + okTip(tipOf(AX, AY, 1.12, 3)[0] + 14, tipOf(AX, AY, 1.12, 3)[1] - 36, (u - 0.15) / 0.3) +
    crossMark(tp[0], tp[1] - 40, 0.62, (u - 1.1) / 0.35) + op(k, '<path d="M352 690 C388 640 380 560 356 520 C340 560 330 640 352 690 Z" fill="' + PAPER + '" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="10 8" stroke-dashoffset="' + f(-t * 20) + '"/>' + T("؟", 356, 622, 46, ORANGE, 900)) + tag("مفيش عضلة خاصة بيه", 330, 440, (u - 1.6) / 0.4, ORANGE, 27);
});
// مقرّب على ضهر الإيد
function back(t, o) { return paper() + dhand(320, 760, 1.95, Object.assign({ t: t, xr: 1, md: 1 }, o)); }
function onBack(px, py) { return [320 + px * 1.95, 760 + py * 1.95]; }
// 14: وتر البنصر مربوط في جيرانه
shot(14, camMove([320, 560, 0.92], [355, 500, 1.15]), function (u, d, t) {
  var tug = Math.sin(t * 6) * S(u, 1.8, 2.3);
  return back(t, { gl: [0, 0.8 * S(u, 2.8, 3.2), S(u, 1, 1.6), 0.8 * S(u, 2.8, 3.2)], jn: S(u, 1.7, 2.6), jh: S(u, 2.4, 3), drag: 0.25 + 0.25 * tug, hot: 2 }) + LB(onBack(16, -90)[0], onBack(16, -90)[1], 520, 700, "وتر البنصر", ORANGE, S(u, 0.9, 1.5), 25);
});
// 15: الوصلات بتترسم
shot(15, camMove([340, 480, 1.12], [345, 450, 1.2]), function (u, d, t) {
  return back(t, { jn: u < 2.6 ? 0.5 * S(u, 1.1, 1.9) : 0.5 + 0.5 * S(u, 2.7, 3.3), jh: 1 }) + LB(onBack(3, -146)[0], onBack(3, -146)[1], 205, 610, "وصلة الوسطاني", ORANGE, S(u, 1.9, 2.5), 20) + LB(onBack(47, -134)[0], onBack(47, -134)[1], 490, 640, "وصلة الخنصر", ORANGE, S(u, 3.0, 3.5), 20);
});
// 16: الوسطاني بيتني ووتره بيشد وتر البنصر معاه
shot(16, camMove([330, 480, 0.95], [340, 440, 1.12]), function (u, d, t) {
  var fo = S(u, 0.2, 0.9), pl = S(u, 1.0, 1.9), dg = S(u, 2.5, 3.2), a = onBack(-14, -120), b = onBack(16, -110), w = 5 * Math.sin(t * 6);
  return back(t, { e: [1, 1 - fo, 1, 1], jn: 1, jh: dg, pull: pl, drag: dg, gl: [0, pl, dg, 0] }) +
    (pl > 0 ? op(pl, arrow(a[0] - 34, a[1] + 60 + w, a[0] - 44, a[1] - 90 + w, BLUE, 11)) : "") + (dg > 0 ? op(dg, arrow(b[0] + 34, b[1] + 60 + w, b[0] + 40, b[1] - 70 + w, ORANGE, 11)) : "") + tag("لقدام", 150, 520, (u - 1.5) / 0.4, BLUE, 32);
});
// 17: العضلة بتشد لورا والوصلات ماسكة
shot(17, camMove([320, 640, 1.02], [335, 480, 1.18]), function (u, d, t) {
  var pu = 0.5 + 0.5 * Math.sin(t * 5), hold = S(u, 1.9, 2.4), g = armAll(t, { e: [1, 0, 1, 1], jn: 1, jh: hold, pull: 1, drag: 0.8 - 0.3 * pu * (1 - hold), ed: pu, jit: 1.1, hot: 2, gl: [0, 0, 1, 0] });
  g += op(hump(u, 0.2, 0.6, 9, 10), arrow(410, 640 - 8 * pu, 402, 760 + 10 * pu, BLUE, 11)) + tag("بتشد", 500, 700, (u - 0.6) / 0.4, BLUE, 30);
  return g + tag("ممسوك!", 510, 420, (u - 2.3) / 0.4, ORANGE, 32) + op(hold, ring(352, 298, 62, t, hold));
});
// 18: مش ضعيف، مربوط
shot(18, camPush(330, 500, 1, 1.1), function (u, d, t) {
  var k = S(u, 1.5, 2.2), X = 320, Y = 840, s = 1.6, a = tipOf(X, Y, s, 1, 0.5), b = tipOf(X, Y, s, 3, 0.5), r = tipOf(X, Y, s, 2, 0.55), st = Math.sin(t * 7);
  return paper() + '<circle cx="' + f(r[0]) + '" cy="' + f(r[1]) + '" r="260" fill="url(#glowW)"/>' + dhand(X, Y, s, { t: t, sleeve: 1, hot: 2, jit: 0.4 + k * 0.9 }) + rope(a[0] - 36, b[0] + 32, r[1] - 4 + st * 2, k, t) +
    (k > 0.9 ? G(r[0], r[1] + 14, 1, circle(0, 0, 15, "#d8b06a", false, 2.6) + tube([[6, 8], [20, 34], [12 + st * 3, 60]], 8, "#d8b06a") + tube([[-6, 8], [-18, 32], [-14 + st * 3, 54]], 8, "#d8b06a")) : "") +
    op(1 - S(u, 1.35, 1.6), tag(" ضعيف ", 180, 115, (u - 0.3) / 0.3, INK, 38) + crossMark(180, 115, 1.3, (u - 0.75) / 0.3)) + tag("مربوط!", 180, 115, (u - 1.75) / 0.3, ORANGE, 42);
});
// ══ زمان ══
function oldRoom(t) { var g = '<rect x="-600" y="-600" width="1840" height="2400" fill="#dcc79c"/>'; for (var i = 0; i < 24; i++) g += '<path d="M' + (-580 + i * 76) + ' -600 V850" stroke="#c9b283" stroke-width="20" opacity=".5"/>'; return g + '<rect x="-600" y="850" width="1840" height="900" fill="#9a7348"/><path d="M-600 850 H1240 M-600 920 H1240 M-600 1000 H1240" stroke="' + INK + '" stroke-width="2.4" opacity=".7"/><rect x="-600" y="828" width="1840" height="22" fill="#7d5a36" stroke="' + INK + '" stroke-width="2"/>'; }
function note(x, y, s, col, two) { return G(x, y, s, two ? E(-14, 20, 11, 8, col, 1.6) + E(20, 14, 11, 8, col, 1.6) + line(-4, 20, -4, -24, col, 4) + line(30, 14, 30, -30, col, 4) + line(-4, -24, 30, -30, col, 8) : E(0, 20, 12, 9, col, 1.6) + line(11, 18, 11, -28, col, 4) + '<path d="M11 -28 q18 8 14 26" stroke="' + col + '" stroke-width="4" fill="none"/>'); }
function candle(x, y, t) { return R(x - 7, y - 50, 14, 50, "#f6f0dc", 2, 3) + '<circle cx="' + x + '" cy="' + (y - 66) + '" r="70" fill="url(#glowW)"/>' + '<path d="M' + x + ' ' + f(y - 90 + 4 * Math.sin(t * 11)) + ' q10 18 0 36 q-10 -18 0 -36 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.6"/>'; }
// 19: عازف البيانو
shot(19, camPush(330, 560, 1, 1.08), function (u, d, t) {
  var g = oldRoom(t), i, px = 190, py = 650, s = 3.5, P = { tr: -86, th1: -4, sh1: 82, th2: 2, sh2: 88, ua1: 50, fa1: -10, ua2: 40, fa2: -5, hd: 10 + 4 * Math.sin(t * 3) };
  P = reach(px, py, s, P, false, 398 + 5 * Math.sin(t * 9), 574 + 5 * Math.sin(t * 13), 1); P = reach(px, py, s, P, false, 408 + 5 * Math.cos(t * 9), 574 + 5 * Math.cos(t * 12), 2);
  g += R(446, 330, 230, 540, "#5d3a22", 3, 6) + R(462, 350, 230, 170, "#704729", 2.4, 6) + R(366, 598, 100, 32, "#5d3a22", 3, 4) + R(372, 584, 84, 15, "#fbf7ea", 2, 2) + R(384, 630, 22, 230, "#5d3a22", 2.6, 4) + R(434, 318, 260, 16, "#7d5230", 2.6, 4);
  g += G(446, 490, 1, shape("M-8 -92 L18 -112 L30 0 L0 10 Z", "#fbf7ea", false, 2.4) + [0, 1, 2, 3].map(function (j) { return line(0 + j * 0.8, -80 + j * 20, 20 + j * 1.4, -90 + j * 20, INK, 1.4); }).join("")) + candle(520, 318, t) + candle(600, 318, t + 2);
  g += R(100, 690, 180, 26, "#7a3030", 2.8, 10) + R(118, 716, 16, 140, "#5d3a22", 2.4) + R(246, 716, 16, 140, "#5d3a22", 2.4) + person(px, py, s, P, { who: "pia", t: t });
  for (i = 0; i < 4; i++) { var p = (t * 0.32 + i / 4) % 1, bad = i === 2; g += op(Math.sin(p * Math.PI), G(410 + 46 * Math.sin(p * 6 + i) - p * 90, 540 - p * 380, 1, note(0, 0, 1.3, bad ? ORANGE : INK, i % 2), bad ? Math.sin(t * 9) * 25 : 0)); }
  var h = [0, 1, 2, 3].map(function (i) { return 0.88 + 0.12 * Math.sin(t * 8 + i * 1.7); });
  return g + bigInset(490, 750, 132, (u - 0.9) / 0.4, G(0, 0, 1, [-3, -2, -1, 0, 1, 2, 3].map(function (k) { return R(k * 44 - 22, -150, 44, 320, "#fbf7ea", 2.2); }).join("") + [-2, -1, 1, 2].map(function (k) { return R(k * 44 + 6, -150, 28, 80, INK, 1.6, 3); }).join("")) + dhand(0, 142, 0.56, { t: t, e: [h[0], h[1], 0.93, h[3]], hot: 2, jit: 1.8 }));
});
// 20: الجراح وقص الوصلات
shot(20, function (u, d) { return u < 2.6 ? [320, 540, lerp(1, 1.06, u / 2.6)] : [345, 470, lerp(1.05, 1.3, clamp((u - 2.6) / (d - 2.6)))]; }, function (u, d, t) {
  if (u < 2.6) {
    var g = oldRoom(t); g += R(400, 210, 170, 210, "#7d5230", 3, 4) + R(414, 224, 142, 182, "#efe2c0", 2.4) + clipD("M415 225 h140 v180 h-140 Z", G(485, 392, 0.4, dhand(0, 0, 1, { t: t, xr: 1, bones: 1 }))) + R(410, 640, 330, 22, "#7d5230", 2.8, 4) + R(440, 662, 20, 196, "#5d3a22", 2.6) + candle(610, 640, t) + R(450, 616, 90, 24, "#b9bcc0", 2.4, 4) + line(462, 610, 520, 600, INK, 5) + line(462, 610, 520, 600, "#e6e8ea", 2.6);
    return g + person(230, 610, 3.9, Object.assign({}, HOLD, { ua1: 50, fa1: -30 + 6 * Math.sin(t * 4), hd: 4 * Math.sin(t * 2) }), { who: "sur", t: t, mouth: Math.sin(t * 9) > 0 }) + nb("William Forbes", 330, 1000, (u - 1.4) / 0.4, 28);
  }
  var c1 = S(u, 3.9, 4.3), c2 = S(u, 4.6, 5.0), cut = c1 * 0.5 + c2 * 0.5, A = onBack(3, -146), B = onBack(47, -134), m = S(u, 4.3, 4.6), sx = lerp(A[0], B[0], m), sy = lerp(A[1], B[1], m), en = S(u, 3.0, 3.8), op_ = 16 * (u < 4.3 ? 1 - c1 : 1 - c2) + 2;
  sx = lerp(640, sx, en); sy = lerp(900, sy, en);
  var bl = function (k) { return '<g transform="rotate(' + f(k * op_) + ')"><path d="M0 60 L' + f(-7 * k) + ' -14 L0 -20 L' + f(6) + ' 60 Z" fill="#dfe3e6" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/><path d="M0 56 L' + f(-20 * k) + ' 150" stroke="' + INK + '" stroke-width="12" stroke-linecap="round"/><path d="M0 56 L' + f(-20 * k) + ' 150" stroke="#b9bcc0" stroke-width="8" stroke-linecap="round"/><circle cx="' + f(-24 * k) + '" cy="172" r="22" fill="none" stroke="' + INK + '" stroke-width="12"/><circle cx="' + f(-24 * k) + '" cy="172" r="22" fill="none" stroke="#b9bcc0" stroke-width="7"/></g>'; };
  return back(t, { jn: 1, jh: 1 - cut, cut: cut, hot: 2, gl: [0, 0, 0.7, 0] }) + G(sx, sy, 1, bl(1) + bl(-1), -28 + 2 * Math.sin(t * 6));
});
// 21: الورقة الطبية والعداد
shot(21, camPush(320, 530, 1, 1.07), function (u, d, t) {
  var g = oldRoom(t), i, n = counter(u, 3.0, 4.0, 0, 14), k = S(u, 0, 0.6), pg = R(-190, -250, 380, 500, "#f6ecd0", 3, 4) + R(-176, -236, 352, 472, "none", 1.4, 2);
  pg += '<text x="0" y="-180" text-anchor="middle" style="font:800 23px Noto Sans Arabic,serif;fill:' + INK + ';direction:ltr">The Liberating of the</text><text x="0" y="-148" text-anchor="middle" style="font:800 23px Noto Sans Arabic,serif;fill:' + INK + ';direction:ltr">Ring Finger, in Musicians</text><text x="0" y="-112" text-anchor="middle" style="font:600 18px Noto Sans Arabic,serif;fill:' + GREY + ';direction:ltr">W. S. Forbes, M.D.</text>' + line(-120, -92, 120, -92, INK, 1.8) + clipD("M-176 -80 h180 v314 h-180 Z", G(-86, 70, 0.36, dhand(0, 0, 1, { t: t, xr: 1, md: 1, jn: 1, jh: 0.6 })));
  for (i = 0; i < 9; i++) pg += line(20, -50 + i * 26, i % 3 === 2 ? 110 : 160, -50 + i * 26, "#a59879", 4);
  g += G(320, lerp(1300, 400, k), 1.02, '<rect x="-180" y="-238" width="380" height="500" fill="#2a2622" opacity=".25"/>' + pg, -3 + Math.sin(t * 1.4)) + nb("1884", 470, 610, (u - 1.2) / 0.4, 44);
  for (i = 0; i < 14; i++) { var on = i < n, x = 72 + (i % 7) * 83, y = 800 + Math.floor(i / 7) * 118; g += op(S(u, 2.4, 2.9), G(x, y + (on ? 3 * Math.sin(t * 5 + i) : 0), 0.2, dhand(0, 200, 1, { t: t, hot: on ? 2 : null, dim: on ? null : [1, 1, 1, 1] }))); }
  return g + (u > 2.8 ? tag(ar(n) + " شخص ", 160, 655, (u - 2.8) / 0.3, ORANGE, 38) : "");
});
// 22: كل ده عشان صباع واحد
shot(22, camPush(330, 500, 1, 1.16), function (u, d, t) {
  var k = S(u, 0.8, 1.7), e = 0.05 + 0.95 * k, tp = tipOf(320, 740, 1.6, 2, 0.3 + 0.7 * e);
  return paper() + '<circle cx="' + f(tp[0]) + '" cy="' + f(tp[1] + 60) + '" r="' + f(240 + 20 * Math.sin(t * 4)) + '" fill="url(#glowO)" opacity="' + f(0.7 * k) + '"/>' + dhand(320, 740, 1.6, { t: t, sleeve: 1, e: [0.03, 0.03, e, 0.03], hot: 2, rot: Math.sin(t * 2) * 1.6 }) + sparkle(tp[0], tp[1] + 20, t, S(u, 1.6, 2), 7, 120) + tag("صباع واحد!", 180, 200, (u - 1.2) / 0.35, ORANGE, 36);
});
