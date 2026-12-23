var STILL = {};
var BLOOD = "#b8483e", BLOODL = "#e8a59b", DRUG = "#fbfaf2", SHIRT = "#4f7aa0", SCRUB = "#6f9f94", SCRUBD = "#4f7d72", SHEET = "#a9c3cf", STEEL = "#b9bcc0", SCREEN = "#1f2a2a", ECG = "#7ee08a", MINUS = "#46698a", SEPIA = "#e2cfa6", WOOD = "#9a6a3e", COAT = "#3a3430";
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function E(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + (+s).toFixed(4) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function card(x, y, w, h, fill) { return R(x + 5, y + 6, w, h, INK, 0, 14) + R(x, y, w, h, fill || "#f8f2e4", 2.6, 14); }
function tag(text, x, y, k, col, sz, fill) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.62 + 40; return G(x, y, k, card(-w / 2, -sz * 0.9, w, sz * 1.8, fill) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
function along(P, p) {
  var L = [0], i; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  var tgt = clamp(p) * L[L.length - 1]; for (i = 1; i < P.length; i++) if (L[i] >= tgt) { var k = (tgt - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]; }
  return P[P.length - 1];
}
function poly(P) { return P.map(function (q, i) { return (i ? "L" : "M") + f(q[0]) + " " + f(q[1]); }).join(" "); }
function smooth(P) { var d = "M" + f(P[0][0]) + " " + f(P[0][1]); for (var i = 0; i < P.length - 1; i++) { var p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)]; d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6) + " " + f(p1[1] + (p2[1] - p0[1]) / 6) + " " + f(p2[0] - (p3[0] - p1[0]) / 6) + " " + f(p2[1] - (p3[1] - p1[1]) / 6) + " " + f(p2[0]) + " " + f(p2[1]); } return d; }
function tube(P, w, col) { var d = smooth(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 3.4) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
function flow(P, t, n, col, sp, r, maxp, stroke) { var s = ""; for (var i = 0; i < n; i++) { var p = ((t * (sp || 0.35) + i / n) % 1) * (maxp == null ? 1 : maxp), q = along(P, p); s += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + (r || 5) + '" fill="' + (col || DRUG) + '" stroke="' + (stroke || INK) + '" stroke-width="1.2"/>'; } return s; }
function wrap(v, a, b) { var w = b - a; return a + (((v - a) % w) + w) % w; }
function pbub(x, y, k, inner) { k = pop(k); return k <= 0 ? "" : G(x, y, k, inner); }
function clipD(d, inner) { var id = "cd" + (++CLIPN); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function nb(text, x, y, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = (sz || 22) * 1.45; var w = text.length * sz * 0.56 + 28; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')"><rect x="' + f(-w / 2) + '" y="' + f(-sz * 0.95) + '" width="' + f(w) + '" height="' + f(sz * 1.6) + '" rx="5" fill="' + INK + '"/><text x="0" y="' + f(sz * 0.32) + '" text-anchor="middle" style="font:800 ' + sz + 'px Noto Sans Arabic;fill:#fff;direction:rtl">' + text + '</text></g>'; }
function check(x, y, k) { return pbub(x, y, k, circle(0, 0, 46, OLIVE, false, 3) + '<path d="M-20 2 L-6 16 L22 -14" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); }
function counter(u, d0, d1, a, b) { return Math.round(lerp(a, b, ease((u - d0) / (d1 - d0)))); }
function dropS(x, y, s, col) { return G(x, y, s || 1, shape("M0 -34 C14 -12 22 0 22 12 A22 22 0 0 1 -22 12 C-22 0 -14 -12 0 -34 Z", col || MILK, false, 2.4) + '<path d="M-10 8 a10 10 0 0 0 8 12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'); }
function heart(x, y, s, col) { return G(x, y, s, shape("M0 18 C-30 -4 -26 -26 -12 -26 C-4 -26 0 -18 0 -14 C0 -18 4 -26 12 -26 C26 -26 30 -4 0 18 Z", col || ORANGE, false, 2.4)); }
function qMark(x, y, k, t, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 1), circle(0, 0, 58, BONE, false, 3) + T("؟", 0, 32, 96, ORANGE, 900), Math.sin((t || 0) * 3) * 8); }
function bubble(text, x, y, k, sz, tx) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.6 + 40; return G(x, y, k, '<path d="M' + f(-w / 2 + 14) + ' ' + f(-sz) + ' H' + f(w / 2 - 14) + ' Q' + f(w / 2) + ' ' + f(-sz) + ' ' + f(w / 2) + ' ' + f(-sz + 14) + ' V' + f(sz - 14) + ' Q' + f(w / 2) + ' ' + f(sz) + ' ' + f(w / 2 - 14) + ' ' + f(sz) + ' H' + f((tx || 0) + 14) + ' L' + f(tx || 0) + ' ' + f(sz + 26) + ' L' + f((tx || 0) - 4) + ' ' + f(sz) + ' H' + f(-w / 2 + 14) + ' Q' + f(-w / 2) + ' ' + f(sz) + ' ' + f(-w / 2) + ' ' + f(sz - 14) + ' V' + f(-sz + 14) + ' Q' + f(-w / 2) + ' ' + f(-sz) + ' ' + f(-w / 2 + 14) + ' ' + f(-sz) + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="2.6"/>' + T(text, 0, sz * 0.36, sz, INK, 800)); }
function zzz(x, y, t, k, col) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 3; i++) { var p = (t * 0.45 + i / 3) % 1; s += op(k * Math.sin(p * Math.PI), T("z", x + p * 40 + i * 4, y - p * 70, 20 + p * 22, col || BLUE, 900)); } return s; }
var MILK = "#fbfaf2";
function star(x, y, r, col, rot) { var P = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; P.push([Math.cos(a) * rr, Math.sin(a) * rr]); } return G(x, y, 1, shape(poly(P) + " Z", col || "#f2c14e", false, 2.2), rot || 0); }
function sparkle(x, y, t, k, n, rad) { var s = ""; n = n || 5; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + t * 0.6, p = 0.6 + 0.4 * Math.sin(t * 4 + i * 1.7); s += op(k * p, star(x + Math.cos(a) * (rad || 90), y + Math.sin(a) * (rad || 90) * 0.8, 10 + 6 * p, "#f2c14e")); } return s; }
// ══════════════ Why your leg bounces (English) ══════════════ رسومات جديدة: كل المشاهد في عالم واحد، الأرض عند y=930 والركبة عند (350,325)
function S(u, a, b) { return ease((u - a) / (b - a)); }
function W(i, n) { return LN[i].w[n] - LN[i].start; }      // وقت الكلمة رقم n من أول السطر
function P_(d, col, w, ex) { return '<path d="' + d + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function blob(d, col, ex) { return '<path d="' + d + '" fill="' + col + '"' + (ex || "") + '/>'; }
function lbl(px, py, cx, cy, text, col, k, sz) { k = clamp(k); if (k <= 0) return ""; var a = clamp(k * 1.7); return P_("M" + f(px) + " " + f(py) + " L" + f(lerp(px, cx, a)) + " " + f(lerp(py, cy, a)), INK, 2.2) + circle(px, py, 6, col || INK, false, 1.8) + (k > 0.45 ? tag(text, cx, cy, (k - 0.45) * 0.7, col, sz || 28) : ""); }
function Z(z, inner) { return G(0, 0, 1 / z, inner); }   // حاجة بمقاس الشاشة جوه كاميرا مصغّرة: الإحداثيات مضروبة في z
function LB(z, px, py, cx, cy, text, col, k, sz) { return Z(z, lbl(px * z, py * z, cx * z, cy * z, text, col, k, sz)); }
function TG(z, text, x, y, k, col, sz) { return Z(z, tag(text, x * z, y * z, k, col, sz || 30)); }
function qm(x, y, k, t, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 1), circle(0, 0, 50, "#f8f2e4", false, 3) + T("?", 0, 30, 84, ORANGE, 900), Math.sin(t * 3) * 8); }
function bn(t, hz) { return 0.5 - 0.5 * Math.cos(t * 6.283 * (hz || 2.4)); }   // هزة: 0 الكعب على الأرض، 1 مرفوع
var VEIN = "#5b7fa8", VEINL = "#a9c0d8", ART = "#cf4a3a", ARTL = "#f0a898", MUS = "#cf6a58", MUSD = "#a8453a", FL = 930;
function rbc(x, y, r, col, a) { return G(x, y, 1, E(0, 0, r, r * 0.72, col, r > 14 ? 2.4 : 1.4) + '<ellipse rx="' + f(r * 0.5) + '" ry="' + f(r * 0.32) + '" fill="#000" opacity=".2"/>', a || 0); }
function cells(P, ph, n, col, r) { var s = ""; for (var i = 0; i < n; i++) { var p = wrap(ph + i / n, 0, 1), q = along(P, p); s += rbc(q[0] + (hash(i) - 0.5) * r * 0.9, q[1] + (hash(i + 5) - 0.5) * r * 0.9, r, col, hash(i + 2) * 180); } return s; }
function ribbon(P, wf) { var A = [], B = []; for (var i = 0; i <= 40; i++) { var q = along(P, i / 40), a = along(P, Math.max(0, i / 40 - 0.02)), b = along(P, Math.min(1, i / 40 + 0.02)), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, w = wf(i / 40) / 2; A.push([q[0] - dy / l * w, q[1] + dx / l * w]); B.unshift([q[0] + dy / l * w, q[1] - dx / l * w]); } return poly(A.concat(B)) + " Z"; }
function dense(P) { var o = [], n = 8; for (var i = 0; i < P.length - 1; i++) { var a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (var k = 0; k < n; k++) { var x = k / n, h = function (q) { return 0.5 * (2 * b[q] + (c[q] - a[q]) * x + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * x * x + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * x * x * x); }; o.push([h(0), h(1)]); } } o.push(P[P.length - 1]); return o; }
function closed(P) { var n = P.length, d = "M" + f(P[0][0]) + " " + f(P[0][1]); for (var i = 0; i < n; i++) { var a = P[(i + n - 1) % n], b = P[i], c = P[(i + 1) % n], e = P[(i + 2) % n]; d += " C" + f(b[0] + (c[0] - a[0]) / 6) + " " + f(b[1] + (c[1] - a[1]) / 6) + " " + f(c[0] - (e[0] - b[0]) / 6) + " " + f(c[1] - (e[1] - b[1]) / 6) + " " + f(c[0]) + " " + f(c[1]); } return d + " Z"; }

// ══ 1) الرجل: هيكل بمفاصل ══ H الحوض، B مشط الرجل على الأرض، fi زاوية رفع الكعب
var TH = 540, SN = 520;
function rig(H, B, fi) {
  var a = fi * Math.PI / 180, fp = function (x, y) { return [B[0] + x * Math.cos(a) - y * Math.sin(a), B[1] + x * Math.sin(a) + y * Math.cos(a)]; };
  var A = fp(-175, -85), dx = A[0] - H[0], dy = A[1] - H[1], D = Math.min(Math.hypot(dx, dy), TH + SN - 2), g = Math.atan2(dy, dx), c = Math.acos(clamp2((TH * TH + D * D - SN * SN) / (2 * TH * D)));
  var K = [H[0] + Math.cos(g - c) * TH, H[1] + Math.sin(g - c) * TH], s = [(A[0] - K[0]) / SN, (A[1] - K[1]) / SN], h = [(H[0] - K[0]) / TH, (H[1] - K[1]) / TH];
  return { H: H, B: B, A: A, K: K, fp: fp, be: clamp(1 - Math.acos(clamp2(s[0] * h[0] + s[1] * h[1])) / Math.PI) * 2,
    sp: function (u, v) { return [K[0] + s[0] * v + s[1] * u, K[1] + s[1] * v - s[0] * u]; }, tp: function (q, b) { return [K[0] + h[0] * q + h[1] * b, K[1] + h[1] * q - h[0] * b]; } };
}
function clamp2(x) { return Math.max(-1, Math.min(1, x)); }
function legPts(r, c) {
  var sp = r.sp, tp = r.tp, fp = r.fp, B = r.B, be = r.be;
  return [tp(TH, -112), tp(400, -112), tp(230, -100), tp(110, -84), sp(26, -76), sp(60, -40), sp(64, 20), sp(52, 90), sp(54, 200), sp(46, 350), sp(38, 460), fp(-118, -92), fp(-55, -62), fp(0, -48), [B[0] + 48, B[1] - 40], [B[0] + 88, B[1] - 24], [B[0] + 88, B[1] - 3], [B[0] + 50, B[1]], fp(-10, 0), fp(-90, -8), fp(-190, 0), fp(-228, -18), fp(-228, -60), fp(-210, -105), sp(-44, 430), sp(-84 - 6 * c, 335), sp(-150 - 20 * c, 220 - 22 * c), sp(-146 - 16 * c, 160 - 14 * c), sp(-100, 105), sp(-76, 84 * be), tp(150 + 40 * be, 98), tp(330, 112), tp(TH, 122)];
}
// عروق الساق: من عند الكعب لحد الحوض
function veinP(r) { var s = r.sp, h = r.tp, be = r.be; return dense([s(-22, 500), s(-40, 420), s(-58, 320), s(-60, 200), s(-60, 124), s(-62, 58), h(90 + 44 * be, 44), h(230, 36), h(TH, 20)]); }
function artP(r) { var s = r.sp, h = r.tp, be = r.be; return dense([h(TH, -16), h(230, 2), h(90 + 34 * be, 10), s(-34, 42), s(-22, 118), s(-26, 200), s(-24, 320), s(-14, 420), s(0, 500)]); }
function valve(P, p, w, open) {   // صمام بورقتين عند النسبة p
  var q = along(P, p), b = along(P, p + 0.02), a = Math.atan2(b[1] - q[1], b[0] - q[0]) * 57.3, tip = lerp(1.5, w * 0.36, open);
  return G(q[0], q[1], 1, P_("M-4 " + f(-w / 2) + " Q12 " + f(-w * 0.42) + " 20 " + f(-tip) + " M-4 " + f(w / 2) + " Q12 " + f(w * 0.42) + " 20 " + f(tip), "#23415f", 4.5), a);
}
// o: x شفافية (0 عادي، 1 أشعة)، c انقباض السمانة 0..1، ph مكان الدم في الوريد، pa في الشريان، pool دم متجمع 0..1، open الصمامات، skin، pants، long، shoe، nerve، glow، aw عرض الشريان
function leg(r, o) {
  o = o || {}; var c = o.c || 0, X = o.x || 0, d = closed(legPts(r, c)), g = "", sp = r.sp, tp = r.tp, fp = r.fp, sw = o.sw || 4.5, sk = o.skin || SKM;
  g += shape(d, sk, false, sw) + '<path d="' + d + '" fill="url(#hatch)" opacity=".2"/>';
  if (X < 1) {
    g += P_("M" + pt(sp(20, -46)) + " Q" + pt(sp(38, -10)) + " " + pt(sp(22, 34)), INK, 3, ' opacity=".35"') + P_("M" + pt(sp(-70, 330)) + " Q" + pt(sp(-110 - 14 * c, 270)) + " " + pt(sp(-112 - 14 * c, 190)), INK, 3, ' opacity=".3"');
    if (o.long) { var q = legPts(r, c * 0.5), pd = q.slice(0, 11).concat([sp(56, 478), sp(-62, 478)], q.slice(24)); g += shape(closed(pd), o.pants, true, sw); }
    else g += shape(closed([tp(TH + 10, -122), tp(380, -124), tp(200, -110), tp(192, 0), tp(204, 112), tp(380, 126), tp(TH + 10, 132)]), o.pants, true, sw) + P_("M" + pt(tp(226, -108)) + " L" + pt(tp(232, 112)), INK, 2.5, ' opacity=".4"');
    // جزمة
    var B = r.B, sh = [fp(-128, -112), fp(-60, -72), fp(-4, -56), [B[0] + 54, B[1] - 48], [B[0] + 98, B[1] - 26], [B[0] + 100, B[1] + 2], [B[0] + 40, B[1] + 4], fp(-8, 4), fp(-120, 4), fp(-234, 4), fp(-242, -40), fp(-226, -118), fp(-176, -108)];
    g += (o.long ? "" : shape(closed([sp(48, 420), sp(48, 500), sp(-52, 500), sp(-52, 420)]), "#f4efe0", true, sw)) + shape(closed(sh), o.shoe || "#f4efe0", false, sw) + P_("M" + pt(fp(-236, -22)) + " L" + pt(fp(-8, -22)) + " L" + (B[0] + 100) + " " + (B[1] - 20), INK, 3) + P_("M" + pt(fp(-104, -92)) + " L" + pt(fp(-88, -60)) + " M" + pt(fp(-78, -80)) + " L" + pt(fp(-62, -48)) + " M" + pt(fp(-52, -70)) + " L" + pt(fp(-38, -40)), INK, 3.4) + P_("M" + pt(fp(-190, -80)) + " L" + pt(fp(-140, -40)) + " M" + pt(fp(-166, -92)) + " L" + pt(fp(-116, -50)), ORANGE, 9);
  }
  if (X > 0) {
    var i = shape(d, "#f6e3d2", false, sw), P = veinP(r), Q = artP(r), sq = function (p) { return Math.exp(-Math.pow((p - 0.24) / 0.1, 2)); }, pool = o.pool || 0;
    // عضم: فخد، صابونة، قصبة، كعب ومشط
    var bone = "#f7f1df";
    i += shape(closed([tp(TH, -46), tp(120, -40), tp(40, -52), tp(-14, -34), tp(-20, 14), tp(20, 26), tp(80, 0), tp(140, -6), tp(TH, -8)]), bone, true, 3) + shape(closed([sp(38, -42), sp(54, -18), sp(50, 10), sp(36, -8)]), bone, true, 3);
    i += shape(closed([sp(40, 34), sp(38, 90), sp(32, 250), sp(30, 460), sp(32, 498), sp(-6, 500), sp(4, 440), sp(4, 250), sp(-4, 100), sp(-26, 50), sp(-20, 30)]), bone, true, 3);
    i += shape(closed([fp(-170, -72), fp(-150, -36), fp(-180, -10), fp(-216, -16), fp(-216, -56)]), bone, true, 3) + shape(closed([fp(-198, -84), fp(-150, -88), fp(-104, -66), fp(-126, -44), fp(-166, -58)]), bone, true, 3) + shape(closed([fp(-104, -66), fp(-20, -38), fp(4, -30), fp(-6, -12), fp(-60, -28), fp(-124, -40)]), bone, true, 3) + shape(closed([[r.B[0] + 10, r.B[1] - 32], [r.B[0] + 72, r.B[1] - 24], [r.B[0] + 72, r.B[1] - 10], [r.B[0] + 8, r.B[1] - 12]]), bone, true, 2.6);
    // عضلة السمانة ووتر أخيل
    var mc = o.off ? "#b9a79a" : (c > 0.05 || o.glow) ? mix(MUS, "#e2553d", c) : MUS;
    if (o.glow) i += '<ellipse cx="' + f(sp(-110, 210)[0]) + '" cy="' + f(sp(-110, 210)[1]) + '" rx="150" ry="210" fill="url(#glowO)" opacity="' + f(o.glow) + '"/>';
    i += shape(closed([sp(-52, 360), sp(-40, 440), fp(-206, -92), fp(-222, -58), fp(-226, -88), sp(-50, 430), sp(-74, 350)]), "#f1ead6", true, 2.6);
    var mL = sp(-80 + 12 * c, 200);
    i += shape(closed([sp(-66, 66), sp(-78, 120), mL, sp(-72, 300), sp(-54, 392), sp(-76 - 5 * c, 338), sp(-138 - 20 * c, 222 - 22 * c), sp(-134 - 16 * c, 158 - 14 * c), sp(-92, 102)]), mc, true, 3.2);
    for (var k = 0; k < 4; k++) { var e = (k + 0.7) / 4.4; i += P_("M" + pt(sp(-80 - 10 * e, 96 + 22 * e)) + " Q" + pt(sp(lerp(-84, -140 - 18 * c, e), 205 - 18 * c)) + " " + pt(sp(-58 - 6 * e, 372 - 30 * e)), MUSD, 3, ' opacity=".55"'); }
    // شريان
    var aw = o.aw || 15; i += '<path d="' + ribbon(Q, function () { return aw + 6; }) + '" fill="' + ART + '" stroke="' + INK + '" stroke-width="2.4"/><path d="' + ribbon(Q, function () { return aw - 2; }) + '" fill="' + ARTL + '"/>' + cells(Q, o.pa || 0, o.na || 18, "#b9322a", Math.min(7, aw * 0.36));
    // وريد بيتعصر عند العضلة
    var wf = function (p) { return 30 - 13 * c * sq(p) + 12 * pool * clamp(1 - p / 0.3); };
    i += '<path d="' + ribbon(P, function (p) { return wf(p) + 7; }) + '" fill="' + VEIN + '" stroke="' + INK + '" stroke-width="2.4"/><path d="' + ribbon(P, wf) + '" fill="' + VEINL + '"/>';
    if (pool) i += op(pool * 0.8, '<path d="' + ribbon(P.slice(0, Math.max(3, Math.round(P.length * 0.36 * pool))), function () { return 34; }) + '" fill="#4b3a63"/>');
    i += cells(P, o.ph || 0, o.nv || 20, "#7c3550", 9);
    if (pool) for (k = 0; k < 26 * pool; k++) { var qq = along(P, 0.01 + Math.pow(hash(k + 3), 1.4) * 0.26); i += rbc(qq[0] + (hash(k) - 0.5) * 26 + Math.sin(o.t * 1.4 + k) * 1.5, qq[1] + (hash(k + 8) - 0.5) * 12, 9, "#6b2c48", hash(k) * 180); }
    [0.09, 0.2, 0.31].forEach(function (p) { i += valve(P, p, wf(p), o.open == null ? 1 : o.open); });
    if (o.nerve) i += o.nerve(r);
    g = (X < 1 ? g : "") + op(X, i);
  }
  return g;
}
function pt(p) { return f(p[0]) + " " + f(p[1]); }
function mix(a, b, k) { var h = function (s, i) { return parseInt(s.substr(i, 2), 16); }, o = "#"; for (var i = 1; i < 7; i += 2) o += ("0" + Math.round(lerp(h(a, i), h(b, i), clamp(k))).toString(16)).slice(-2); return o; }

// ══ 2) الناس ══
var SKM = "#e6b38c";
var LOOK = {
  man: { skin: SKM, top: "#4f8f86", topD: "#3b7068", pants: "#3f4a63", hair: "#2b2321", shoe: "#f4efe0" },
  vol: { skin: "#c98f68", top: "#e3a63e", topD: "#b9822a", pants: "#4d6b8c", hair: "#3a2720", shoe: "#f4efe0" },
  w1: { skin: "#f0c8aa", top: "#8a6b9c", topD: "#6d5280", pants: "#4a4f5e", hair: "#b9b2a6", shoe: "#5a3f3a", long: 1 },
  w2: { skin: "#eebf9c", top: "#cf6b52", topD: "#a94f3a", pants: "#3f5a6e", hair: "#8c4a26", shoe: "#e8dcc4", long: 1 }
};
// راس من الجنب، (0,0) نص الراس. o: who, brain 0..1، mouth، eye (gx, gy، shut)، brow
function head(x, y, o) {
  var c = LOOK[o.who], g = "", b = o.brain || 0, bl = o.shut || ((o.t || 0) * 0.29) % 1 > 0.965, w = o.who[0] === "w" || o.who === "vol";
  if (o.who === "w2") g += shape("M-70 -120 C-150 -90 -140 60 -170 170 C-120 200 -60 180 -20 150 L-10 -40 Z", c.hair, true, 4.5);
  if (o.who === "vol") g += shape("M-90 -70 C-170 -110 -210 -20 -190 60 C-180 110 -160 140 -170 190 C-120 150 -120 60 -96 10 Z", c.hair, true, 4.5);
  if (o.who === "w1") g += circle(-98, -98, 52, c.hair, true, 4.5);
  g += shape("M-95 -40 C-95 -120 -30 -150 30 -145 C85 -140 108 -100 108 -52 C112 -30 104 -10 110 6 C120 24 134 38 140 50 C142 62 130 64 119 64 C118 72 120 76 126 82 C132 90 126 95 119 97 C128 103 126 114 116 118 C114 126 120 136 114 150 C106 168 80 170 52 162 C14 150 -22 128 -36 96 C-66 92 -92 40 -95 -40 Z", c.skin, false, 4.5);
  g += blob("M-36 96 C-22 128 14 150 52 162 C30 164 -10 154 -30 130 Z", "rgba(90,45,20,.2)") + E(66, 62, 22, 14, "#d9694a", 0, ' opacity=".22"');
  if (bl) g += P_("M60 -8 q16 12 32 0", INK, 5); else g += shape("M56 -8 C66 -26 88 -26 97 -12 C90 4 68 6 56 -8 Z", "#fff", false, 3.4) + circle(82 + (o.gx || 0) * 6, -10 + (o.gy || 0) * 6, 8, "#3a2418", false, 1) + circle(84 + (o.gx || 0) * 6, -13 + (o.gy || 0) * 6, 2.6, "#fff", false, 0) + (w ? P_("M56 -10 C66 -28 88 -28 99 -14 l7 -6", INK, 5) : "");
  g += P_("M54 " + f(-40 - (o.brow || 0) * 8) + " Q78 " + f(-58 - (o.brow || 0) * 8) + " 102 " + f(-40 - (o.brow || 0) * 4), c.hair === "#b9b2a6" ? "#8d8578" : c.hair, w ? 6 : 9);
  var m = o.mouth; g += m === "o" ? E(108, 96, 9, 11, "#7a2f2a", 3.4) : m === "smile" ? P_("M120 96 Q100 104 86 88", INK, 4) : m === "sad" ? P_("M120 96 Q102 90 88 104", INK, 4) : P_("M120 97 H92", INK, 4);
  g += shape("M-34 -14 C-22 -38 6 -30 4 0 C2 22 -8 40 -22 36 C-34 30 -42 6 -34 -14 Z", c.skin, false, 4) + P_("M-20 -8 q16 -2 8 22", INK, 3, ' opacity=".6"');
  var h = "";
  if (o.who === "man") h = shape("M-98 -6 C-120 -80 -96 -150 -30 -168 C10 -196 90 -190 128 -150 C140 -132 132 -112 112 -96 C96 -112 70 -116 48 -108 C22 -100 8 -84 4 -52 C-6 -44 -16 -46 -22 -38 C-34 -30 -44 -10 -50 14 C-62 40 -86 24 -98 -6 Z", c.hair, true, 4.5) + P_("M-60 -118 C-20 -150 50 -160 104 -140 M-74 -84 C-40 -120 0 -130 40 -130", "#5b4a44", 4) + P_("M-30 66 C-20 108 20 140 70 152", "#2b2321", 13, ' opacity=".14"');
  else if (o.who === "vol") h = shape("M-98 0 C-122 -90 -80 -168 10 -168 C80 -168 118 -130 112 -78 C90 -104 60 -112 34 -104 C0 -92 -10 -64 -34 -44 C-46 -30 -52 0 -62 34 C-78 30 -92 20 -98 0 Z", c.hair, true, 4.5) + R(-112, -84, 26, 44, "#4f8f86", 3.6, 8);
  else if (o.who === "w1") h = shape("M-98 6 C-122 -90 -76 -166 10 -164 C84 -164 120 -124 110 -74 C80 -90 40 -100 10 -78 C-14 -58 -30 -44 -40 -14 C-50 16 -58 34 -66 44 C-84 40 -92 24 -98 6 Z", c.hair, true, 4.5) + circle(72, -8, 32, "rgba(255,255,255,.18)", false, 5) + P_("M40 -12 L-14 -16", INK, 5);
  else h = shape("M-90 60 C-130 -60 -90 -170 10 -168 C84 -168 122 -126 112 -72 C92 -96 64 -108 36 -92 C10 -70 0 -40 -16 0 C-24 50 -30 90 -34 130 C-70 130 -84 100 -90 60 Z", c.hair, true, 4.5) + P_("M-50 -120 C-10 -150 40 -146 76 -128 M-70 -60 C-60 -90 -40 -110 -20 -118", "#6a3416", 4);
  g += op(1 - b * 0.86, h);
  if (b) g += op(b, brainS(o));
  return G(x, y, 1, g, o.tilt || 0);
}
function brainS(o) {
  var t = o.t || 0, gl = o.bg || 0;
  return (gl ? '<ellipse cx="-4" cy="-66" rx="150" ry="130" fill="url(#glowO)" opacity="' + f(gl * (0.7 + 0.3 * Math.sin(t * 6))) + '"/>' : "") + shape("M-30 0 C-34 30 -48 60 -62 104 L-40 110 C-24 76 -10 40 0 6 Z", "#ecd9a8", true, 3.4) + shape("M-78 -18 C-90 10 -62 32 -38 26 C-18 20 -16 -4 -28 -16 Z", "#d99a8c", true, 3.6) + P_("M-74 -6 q20 6 46 0 M-72 6 q18 8 42 4", INK, 2.4, ' opacity=".6"')
    + shape("M-82 -34 C-104 -80 -72 -134 -14 -136 C44 -140 92 -108 92 -58 C92 -30 70 -16 44 -18 C28 0 0 2 -14 -10 C-40 -6 -72 -10 -82 -34 Z", "#eab0a4", true, 4)
    + P_("M-66 -48 q14 -20 30 -6 q14 14 28 -4 q10 -16 -6 -28 M-52 -92 q16 -16 32 0 q8 14 28 6 q18 -8 10 -28 M8 -34 q18 6 28 -10 q8 -16 28 -10 M34 -76 q14 14 32 2 q8 -10 2 -22 M-20 -118 q12 10 26 -2 M-78 -66 q10 0 14 -10", "#a65f54", 4.4);
}
function hand(p, a, sk) { return G(p[0], p[1], 1, shape("M-14 -26 C14 -34 46 -30 66 -14 C84 -8 92 2 86 12 C80 20 60 18 46 24 C22 34 -4 32 -16 24 Z", sk, false, 4.5) + P_("M52 -4 L84 4 M46 10 L74 14", INK, 2.8, ' opacity=".6"') + P_("M18 -28 C32 -48 54 -46 56 -34 C48 -28 40 -26 36 -18", INK, 4.5), a); }
function limbT(a, b, c, w1, w2, w3, col, sw) {
  var tp_ = function (p, q, x, y) { var l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, nx = -(q[1] - p[1]) / l / 2, ny = (q[0] - p[0]) / l / 2; return poly([[p[0] + nx * x, p[1] + ny * x], [q[0] + nx * y, q[1] + ny * y], [q[0] - nx * y, q[1] - ny * y], [p[0] - nx * x, p[1] - ny * x]]) + " Z"; };
  var C = function (p, r) { return "M" + f(p[0] - r) + " " + f(p[1]) + " a" + f(r) + " " + f(r) + " 0 1 0 " + f(2 * r) + " 0 a" + f(r) + " " + f(r) + " 0 1 0 " + f(-2 * r) + " 0 Z"; };
  var D = [tp_(a, b, w1, w2), tp_(b, c, w2, w3), C(a, w1 / 2), C(b, w2 / 2)], s = ""; D.forEach(function (d) { s += '<path d="' + d + '" fill="' + INK + '" stroke="' + INK + '" stroke-width="' + (sw * 2) + '" stroke-linejoin="round"/>'; }); D.forEach(function (d) { s += blob(d, col); }); return s + blob(D[1], "url(#hatch)", ' opacity=".5"');
}
function arm(S_, h, col, sk, ang) { var dx = h[0] - S_[0], dy = h[1] - S_[1], D = Math.min(Math.hypot(dx, dy), 628), g = Math.atan2(dy, dx), c = Math.acos(clamp2((330 * 330 + D * D - 300 * 300) / (660 * D))), e = [S_[0] + Math.cos(g + c) * 330, S_[1] + Math.sin(g + c) * 330], w = [S_[0] + dx * D / Math.hypot(dx, dy), S_[1] + dy * D / Math.hypot(dx, dy)]; return hand(w, ang == null ? Math.atan2(w[1] - e[1], w[0] - e[0]) * 57.3 : ang, sk) + limbT(S_, e, w, 104, 84, 62, col, 4.5); }
// شخص كامل. o: who, H, B/fi (رجل قريبة)، B2/fi2 (بعيدة)، near/far = خيارات leg، hand, hand2، brain، heart، spine، t
function body(o) {
  var c = LOOK[o.who], H = o.H, n = rig(H, o.B, o.fi || 0), m = rig([H[0] + 16, H[1]], o.B2, o.fi2 || 0), g = "", br = Math.sin((o.t || 0) * 2) * 3, S_ = [H[0] + 6, H[1] - 556 + br], q = function (x, y) { return [H[0] + x, H[1] + y + (y < -200 ? br : 0)]; };
  var base = { skin: c.skin, pants: c.pants, long: c.long, shoe: c.shoe, t: o.t }, L1 = Object.assign({}, base, o.near || {}), L2 = Object.assign({}, base, { pants: mix(c.pants, "#1c1a1a", 0.25), skin: mix(c.skin, "#5a3a28", 0.22), shoe: mix(c.shoe, "#6a5a4a", 0.25) }, o.far || {});
  if (o.hand2) g += arm([S_[0] + 26, S_[1]], o.hand2, c.topD, mix(c.skin, "#5a3a28", 0.2), o.ha2);
  g += leg(m, L2);
  if (!o.over) g += leg(n, L1);
  g += shape(poly([q(-52, -600), q(-40, -790), q(52, -700), q(56, -590)]) + " Z", c.skin, false, 4.5) + blob(poly([q(-30, -712), q(52, -664), q(54, -620), q(-14, -660)]) + " Z", "rgba(90,45,20,.22)");
  var bd = closed([q(-96, 20), q(-112, -140), q(-122, -330), q(-128, -480), q(-96, -590), q(-50, -636), q(50, -622), q(92, -540), q(108, -400), q(98, -220), q(104, -60), q(92, 40), q(0, 86)]);
  g += shape(bd, c.top, true, 4.5) + P_("M" + pt(q(-54, -634)) + " Q" + pt(q(10, -596)) + " " + pt(q(54, -622)), c.topD, 16) + P_("M" + pt(q(-98, 6)) + " Q" + pt(q(0, 60)) + " " + pt(q(96, 20)), c.topD, 14);
  if (o.heart) { var hb = 1 + 0.16 * Math.pow(Math.abs(Math.sin(o.t * 4)), 3); var HT = op(o.heart, circle(H[0] + 16, H[1] - 420, 78, "#f6e3d2", false, 4) + G(H[0] + 16, H[1] - 416, 2.2 * hb, heart(0, 0, 1, ART))); }
  if (o.spine) g += o.spine(q, n);
  g += head(H[0] + 40 + (o.hx || 0), H[1] - 806 + br, { who: o.who, brain: o.brain, bg: o.bg, mouth: o.mouth, gx: o.gx, gy: o.gy, brow: o.brow, shut: o.shut, tilt: o.tilt, t: o.t });
  if (o.over) g += leg(n, L1);
  if (o.hand) g += arm(S_, o.hand, c.top, c.skin, o.ha);
  if (o.heart) g += HT;
  return g;
}
var SH0 = [-190, 325], SB = [525, FL];   // قعدة: حوض ومشط الرجل
function lift(k) { return k * 17; }

// ══ 3) الأماكن ══
function bg(col) { return '<rect x="-3000" y="-3000" width="7000" height="7000" fill="' + (col || "#e9dcc0") + '"/>'; }
function floor(c1, off) { var g = '<rect x="-3000" y="' + (FL + 4) + '" width="7000" height="3000" fill="' + (c1 || "#c08f5c") + '"/>'; for (var i = 0; i < 6; i++) g += P_("M-3000 " + (FL + 60 + i * 60) + " H4000", "#8f6238", 2.6, ' opacity=".5"'); return g + P_("M-3000 " + (FL + 4) + " H4000", INK, 5); }
function room(t, o) {
  o = o || {}; var g = bg() + '<rect x="-3000" y="560" width="7000" height="374" fill="#d9c49c"/>' + P_("M-3000 560 H4000", INK, 3.4);
  for (var i = -10; i < 16; i++) g += P_("M" + i * 170 + " 580 V914", INK, 2, ' opacity=".18"');
  // شباك وسما
  g += R(180, -800, 460, 480, "#bcd6de", 7, 8) + clipD("M184 -796 h452 v472 h-452 Z", E(wrap(t * 16, 100, 760), -660, 90, 26, "#fff", 0) + E(wrap(t * 16 + 300, 100, 760), -560, 70, 20, "#fff", 0) + shape("M150 -320 C260 -460 360 -430 430 -380 C520 -470 640 -420 700 -320 Z", "#8fae7e", true, 4)) + P_("M410 -800 V-320 M180 -560 H640", INK, 7) + R(156, -322, 508, 24, "#c08f5c", 4.5, 4);
  // برواز
  g += R(-560, -700, 200, 250, "#f4efe0", 5, 4) + circle(-460, -590, 52, ORANGE, true, 3.4) + P_("M-540 -500 q40 -50 80 0 t80 0", BLUE, 7);
  return g + floor();
}
function chair() { return shape("M-392 380 C-430 160 -430 -40 -400 -120 C-380 -150 -340 -140 -336 -100 C-330 60 -326 220 -300 400 Z", "#5a6b7d", true, 5) + R(-360, 446, 500, 54, "#5a6b7d", 5, 24) + R(-130, 500, 34, 250, "#8b8f96", 4.5) + P_("M-114 750 L-330 880 M-114 750 L110 880 M-114 750 V880", INK, 30) + P_("M-114 750 L-330 880 M-114 750 L110 880 M-114 750 V880", "#6e737a", 21) + [-330, -114, 110].map(function (x) { return circle(x, 902, 26, "#3b3f46", false, 4.5); }).join(""); }
function desk(t) {
  var g = R(960, -20, 44, 954, "#8f6238", 5) + R(330, -44, 1100, 44, "#c08f5c", 5, 6) + P_("M340 -24 H1420", "#8f6238", 2.6, ' opacity=".5"');
  g += shape("M560 -54 L640 -330 L668 -324 L600 -50 Z", "#9aa0a6", true, 4.5) + R(330, -62, 270, 18, "#b9bcc0", 4.5, 6);
  return g + '<ellipse cx="540" cy="-190" rx="110" ry="170" fill="url(#glowW)" opacity="' + f(0.5 + 0.1 * Math.sin(t * 5)) + '"/>' + shape("M820 -48 L826 -150 H906 L912 -48 Z", ORANGE, true, 4.5) + P_("M850 -150 C840 -230 800 -260 780 -280 M866 -150 C866 -240 876 -290 890 -330 M880 -150 C890 -220 930 -240 950 -250", OLIVE, 13);
}
// الراجل على المكتب: k الهزة. o خيارات body زيادة
function atDesk(t, k, o) {
  o = Object.assign({ who: "man", H: SH0, B: SB, fi: lift(k), B2: [640, FL], hand: [330 + Math.sin(t * 9) * 6, -84], ha: 4, hand2: [372 + Math.cos(t * 8) * 6, -84], ha2: 4, t: t }, o || {});
  return room(t) + desk(t) + chair() + body(o);
}
function tapM(k, z) { return P_("M250 " + (FL + 26) + " q-26 8 -44 26 M330 " + (FL + 34) + " v34", ORANGE, 9, ' opacity="' + f(1 - k) + '"') + P_("M430 " + f(230 - k * 40) + " q46 10 60 50 M400 " + f(190 - k * 40) + " q90 0 128 80", ORANGE, 9, ' opacity="' + f(0.3 + 0.7 * k) + '"'); }
// الساق المشتركة بالأشعة: الأوضة باهتة وراها
function secBg(t) { return paper2() + op(0.5, chair()) + floor("#d9c49c"); }
function paper2() { return bg(PAPER) + '<rect x="-600" y="-600" width="1840" height="2000" fill="url(#grid)"/>'; }
function secLeg(t, k, o) { return secBg(t) + leg(rig(SH0, SB, lift(k)), Object.assign({ x: 1, t: t, c: k }, o || {})); }
function flowArr(r, t, k) { var P = veinP(r), s = ""; if (k <= 0) return s; for (var i = 0; i < 3; i++) { var p = wrap(t * 0.35 + i / 3, 0, 1) * 0.42 + 0.04, a = along(P, p), b = along(P, p + 0.03); s += op(k * Math.sin((p - 0.04) / 0.42 * 3.14), arrow(a[0] - 0, a[1], a[0] + (b[0] - a[0]) * 2.4, a[1] + (b[1] - a[1]) * 2.4, "#1f3f63", 9, 1)); } return s; }

// ══ المشي ══
function gait(p, cx) { p = wrap(p, 0, 1); var S_ = 300, x, y = 0, fi; if (p < 0.6) { var q = p / 0.6; x = lerp(S_, -S_, q); fi = 42 * ease((q - 0.55) / 0.45) - 12 * clamp(1 - q * 6); } else { var w = (p - 0.6) / 0.4; x = lerp(-S_, S_, ease(w)); y = -110 * Math.sin(w * 3.14); fi = lerp(42, -12, w); } return { B: [cx + 110 + x, FL + y - (fi < 0 ? 26 * fi / -12 * 0 : 0)], fi: fi, c: p < 0.6 ? ease((p / 0.6 - 0.45) / 0.4) : clamp(1 - (p - 0.6) * 8) }; }
function walker(t, o) {
  o = o || {}; var hz = 0.62, p = t * hz, a = gait(p, 0), b = gait(p + 0.5, 0), sw = Math.sin(p * 6.283), H = [0, -178 + Math.cos(p * 12.566) * 14];
  var S_ = [H[0] + 6, H[1] - 556], AW = function (c) { return [S_[0] + 40 + c * 230, S_[1] + 600 - Math.max(0, c) * 120 - Math.max(0, -c) * 20]; }; return { a: a, b: b, H: H, x: p * 1000, g: body(Object.assign({ who: "man", H: H, B: a.B, fi: a.fi, B2: b.B, fi2: b.fi, hand: AW(-Math.cos(p * 6.283)), hand2: AW(Math.cos(p * 6.283)), t: t, mouth: "smile", near: Object.assign({ c: a.c }, o.near || {}) }, o.b || {})) };
}
function park(t, x) {
  var g = bg("#cfe0df") + circle(520, -1050, 90, "#f2c26a", true, 5), i, w = function (v, sp, m) { return wrap(v - x * sp, -1600, m - 1600); };
  for (i = 0; i < 4; i++) g += E(w(i * 800, 0.15, 3200), -900 - (i % 2) * 160, 200, 50, "#f8f4ea", 0);
  g += shape("M-3000 940 V420 C-2200 200 -1500 480 -700 330 C0 200 700 470 1500 320 C2200 240 3000 420 4000 330 V940 Z", "#a9bf93", true, 4);
  for (i = 0; i < 5; i++) { var tx = w(i * 700, 0.6, 3500); g += R(tx - 24, 380, 48, 560, "#8f6238", 5) + circle(tx - 90, 330, 130, "#6f8f56", true, 5) + circle(tx + 90, 310, 140, "#6f8f56", true, 5) + circle(tx, 190, 150, "#7b9c60", true, 5); }
  g += '<rect x="-3000" y="' + (FL + 4) + '" width="7000" height="3000" fill="#d8c8a4"/>' + P_("M-3000 " + (FL + 4) + " H4000", INK, 5);
  for (i = 0; i < 9; i++) g += P_("M" + f(w(i * 400, 1, 3600)) + " " + (FL + 60 + (i % 3) * 50) + " h120", "#a8926a", 8);
  return g;
}
// ══ صورة مقرّبة: وريد وصمام ══
function veinBig(u, t, T0) {
  var g = bg("#f1d9c6") + '<rect x="-600" y="-600" width="1840" height="2400" fill="url(#hatch)" opacity=".5"/>', i, cl = S(u, T0, T0 + 0.35), VY = 600, y0, y;
  g += shape("M150 -200 H490 V1300 H150 Z", VEIN, true, 5) + shape("M190 -200 H450 V1300 H190 Z", VEINL, false, 3.4);
  for (i = 0; i < 26; i++) {
    var x = 226 + hash(i * 3 + 1) * 188, up = Math.min(u, T0); y0 = wrap(i * 53 - up * 330, -120, 1260); y = y0; var d = Math.max(0, u - T0);
    if (y0 < VY - 40) { var rest = VY - 62 - Math.floor(i / 4) * 34 - hash(i) * 14 - 40 * Math.abs(x - 320) / 94 * -0.6; y = Math.min(Math.max(rest, y0), y0 + 420 * d * d + 60 * d); } else y = y0 + 130 * d;
    g += rbc(x, y + Math.sin(t * 2 + i) * 3, 27, i % 3 ? "#8c3a56" : "#7c3048", hash(i) * 180 + t * 14 * (1 - cl));
  }
  var tip = lerp(92, 3, cl), ty = lerp(VY - 150, VY - 74, cl), fl = (1 - cl) * Math.sin(t * 9) * 5;
  [-1, 1].forEach(function (q) { g += shape("M" + (320 + q * 131) + " " + (VY + 60) + " C" + (320 + q * 126) + " " + (VY - 20) + " " + f(320 + q * (tip + 24)) + " " + f(ty + 50) + " " + f(320 + q * tip + fl * q) + " " + f(ty) + " C" + f(320 + q * (tip + 10)) + " " + f(ty + 80) + " " + (320 + q * 108) + " " + (VY + 40) + " " + (320 + q * 131) + " " + (VY + 110) + " Z", "#f3e4c4", true, 4.5); });
  return g;
}
// ══ صورة مقرّبة: شريان بالطول. h نص العرض ══
function artBig(t, h, sp, o) {
  o = o || {}; var g = bg("#f3dcc8") + '<rect x="-600" y="-600" width="1840" height="2400" fill="url(#hatch)" opacity=".4"/>', C = 520, i, k = o.no || 0;
  g += R(-300, C - h - 130, 1300, 2 * h + 260, "#e0a08c", 5) + R(-300, C - h - 92, 1300, 2 * h + 184, MUS, 4);
  [-1, 1].forEach(function (q) { for (var j = 0; j < 12; j++) g += P_("M" + (-60 + j * 66) + " " + f(C + q * (h + 80)) + " q30 " + f(-q * 26) + " 58 " + f(-q * 50 + q * 12), MUSD, 5, ' opacity=".6"'); });
  g += R(-300, C - h - 4, 1300, 2 * h + 8, "#fbd9cd", 3);
  [-1, 1].forEach(function (q) { for (var j = 0; j < 9; j++) { var x = -70 + j * 92; g += shape("M" + x + " " + f(C + q * (h + 30)) + " H" + (x + 86) + " V" + f(C + q * (h + 4)) + " Q" + (x + 43) + " " + f(C + q * (h - 14)) + " " + x + " " + f(C + q * (h + 4)) + " Z", k > 0.05 ? mix("#f0b48e", "#f7cf7a", k) : "#f0b48e", false, 3.2) + E(x + 43, C + q * (h + 13), 15, 7, "#8a5a78", 2); } });
  for (i = 0; i < 20; i++) { var yy = (hash(i + 4) - 0.5) * 2, v = 1 - yy * yy * 0.45; g += rbc(wrap(hash(i) * 900 + t * 420 * sp * v, -130, 770), C + yy * (h - 34), 28, i % 3 ? "#cf4a3a" : "#b9382c", 8 * Math.sin(t * 3 + i)); }
  if (o.rub) for (i = 0; i < 10; i++) { var rx = wrap(i * 83 + t * 420 * sp, -60, 720), q = i % 2 ? 1 : -1; g += op(o.rub * (0.5 + 0.5 * Math.sin(t * 14 + i)), P_("M" + f(rx) + " " + f(C + q * (h - 16)) + " h44 M" + f(rx + 10) + " " + f(C + q * (h - 28)) + " h26", ORANGE, 7)); }
  if (k) for (i = 0; i < 24; i++) { var p = wrap(t * 0.32 + hash(i), 0, 1), qq = i % 2 ? 1 : -1; g += op(k * Math.sin(p * 3.14), G(20 + hash(i + 3) * 600 + 14 * Math.sin(t * 2 + i), C + qq * (h + 20 + p * 105), 1, circle(-13, 0, 19, "#5b83b5", false, 2.6) + circle(15, 0, 17, "#d9583f", false, 2.6) + T("N", -13, 8, 22, "#fff", 800) + T("O", 15, 7, 20, "#fff", 800))); }
  return g;
}

// ══════════ المشاهد ══════════
function CM(a, b, u0, u1) { return function (u, d) { var k = S(u, u0 || 0, u1 || d); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), Math.exp(lerp(Math.log(a[2]), Math.log(b[2]), k))]; }; }
var FULL = [250, 130, 0.5], LEGC = [320, 522, 1];
shot(0, CM([250, 130, 0.5], [170, 190, 0.6], 0.6, 2.4), function (u, d, t) { var k = bn(t) * S(u, 0.5, 0.9); return atDesk(t, k, { gx: -0.2 }) + tapM(k); });
shot(1, CM([170, 190, 0.6], [260, 110, 0.5], 0, 1.2), function (u, d, t) {
  var k = bn(t); return atDesk(t, k, { gy: 0.9, brow: 1, mouth: "o", tilt: 12 }) + tapM(k) + Z(0.5, qm(262, -330, u - W(1, 6), t, 0.8))
    + P_("M660 " + f(300) + " V130", ORANGE, 12) + arrow(660, 230, 660, 110 - k * 20, ORANGE, 12, S(u, W(1, 11), W(1, 11) + 0.3)) + arrow(730, 110, 730, 250 + k * 20, BLUE, 12, S(u, W(1, 13), W(1, 13) + 0.3));
});
shot(2, CM([260, 160, 0.52], [320, 522, 1], 0.2, 1.9), function (u, d, t) { var k = bn(t), x = S(u, 0.8, 1.7); return atDesk(t, k, { gy: 0.9, near: { x: x, c: k, ph: t * 0.12, pa: t * 0.2 } }) + (x > 0 ? "" : tapM(k)) + ring(300, 560, 250, t, S(u, 1.2, 2.0)); });
shot(3, camPush(20, -90, 0.43, 0.46), function (u, d, t) {
  var w = walker(t, { near: { x: 1, glow: 0.9, ph: t * 0.25, pa: t * 0.3 }, b: { heart: 1 } }), r = rig(w.H, w.a.B, w.a.fi), m = r.sp(-120, 210);
  return park(t, w.x) + w.g + LB(0.45, w.H[0] + 40, w.H[1] - 420, 430, -500, "Pump 1", ART, S(u, 0.2, 0.9), 30) + LB(0.45, m[0], m[1], -420, 330, "Pump 2", ORANGE, S(u, W(3, 7), W(3, 7) + 0.6), 34);
});
function stand(t, o) { var k = bn(t, 0.9), r = rig([330, -186 - k * 50], SB, k * 24); return { k: k, r: r, g: secBg2() + leg(r, Object.assign({ x: 1, c: k, t: t, ph: t * 0.16 + Math.sin(t * 5.65) * -0.02, pa: t * 0.2, open: k, nv: 22 }, o || {})) }; }
function secBg2() { return paper2() + floor("#d9c49c"); }
shot(4, camPush(385, 540, 0.96, 1.02), function (u, d, t) {
  var s = stand(t), m = s.r.sp(-150, 210), v = s.r.sp(-60, 250);
  return s.g + flowArr(s.r, t, 1) + arrow(m[0] - 130, m[1], m[0] - 34 + s.k * 14, m[1], ORANGE, 12, 1) + lbl(m[0] + 30, m[1] - 30, 200, 300, "Calf muscle", ORANGE, S(u, 0.2, 0.8), 27) + lbl(v[0], v[1], 560, 640, "Deep vein", BLUE, S(u, W(4, 5), W(4, 5) + 0.6), 27) + tag("To the heart", 540, 170, u - W(4, 13), ART, 28) + arrow(540, 120, 540, 50, ART, 9, S(u, W(4, 13), W(4, 13) + 0.4));
});
shot(5, camPush(320, 522, 1, 1.12), function (u, d, t) {
  var T0 = W(5, 3); return veinBig(u, t, T0) + (u < T0 ? arrow(560, 700, 560, 400, OLIVE, 14, S(u, 0.1, 0.6)) : arrow(560, 330, 560, 470, ORANGE, 14, S(u, T0 + 0.1, T0 + 0.4)) + crossMark(560, 560, 0.9, u - T0 - 0.5))
    + tag(u < T0 ? "OPEN" : "CLOSED", 320, 800, u < T0 ? u - 0.2 : u - T0 - 0.1, u < T0 ? OLIVE : ORANGE, 36) + lbl(236, 590, 170, 250, "Valve", BLUE, S(u, W(5, 1), W(5, 2) + 0.3), 30);
});
shot(6, CM([250, 140, 0.5], [230, 200, 0.57], 0.3), function (u, d, t) {
  var q = S(u, W(6, 6), W(6, 8)), w = 1 - q; return atDesk(t, 0, { near: { x: 1, off: q > 0.5, glow: w * 0.9, c: w * bn(t, 1) * 0.6, ph: 0.3 + 0.1 * Math.min(u, 1.5), pa: t * 0.1, open: w }, gx: 0.2 }) + LB(0.6, 220, 540, 40, 760, q > 0.5 ? "Pump: OFF" : "Pump", q > 0.5 ? GREY : ORANGE, S(u, 0.3, 0.9), 32);
});
shot(7, CM([320, 480, 1], [330, 640, 1.22], 0.2), function (u, d, t) {
  var p = S(u, 0.6, d * 0.85), r = rig(SH0, SB, 0), v = r.sp(-36, 430); return secLeg(t, 0, { pool: p, ph: 0.1 + u * 0.018, pa: t * 0.08, open: 0, off: 1 }) + lbl(v[0], v[1], 462, 690, "Blood pools", BLUE, S(u, W(7, 6), W(7, 6) + 0.6), 27) + arrow(170, 640, 170, 760, BLUE, 12, S(u, 0.8, 1.4));
});
shot(8, CM([330, 600, 1.15], [290, 420, 1.6], 0, 1.2), function (u, d, t) {
  var r = rig(SH0, SB, 0), q = r.sp(-34, 48); return secLeg(t, 0, { pool: 1, ph: 0.15 + u * 0.01, pa: t * 0.05, open: 0, off: 1, na: 9, aw: 17 }) + ring(q[0] - 10, q[1] + 6, 62, t, S(u, W(8, 4), W(8, 6))) + lbl(q[0], q[1], 200, 560, "Main artery", ART, S(u, W(8, 3), W(8, 3) + 0.6), 20) + tag("Less flow", 385, 225, u - W(8, 9), BLUE, 20);
});
function deskHead(t, k, o) { return atDesk(t, k, Object.assign({ brain: 1 }, o || {})); }
shot(9, camPush(20, -560, 0.92, 1.0), function (u, d, t) {
  var cl = function () { return circle(0, 0, 62, "#f8f2e4", false, 4) + [0, 90, 180, 270].map(function (a) { return '<path d="M0 -50 V-42" stroke="' + INK + '" stroke-width="4" transform="rotate(' + a + ')"/>'; }).join("") + '<path d="M0 0 V-40" stroke="' + INK + '" stroke-width="5" stroke-linecap="round" transform="rotate(' + f(t * 60) + ')"/><path d="M0 0 V-26" stroke="' + ORANGE + '" stroke-width="6" stroke-linecap="round" transform="rotate(' + f(t * 5 + 120) + ')"/>'; };
  var pp = function () { var s = ""; for (var i = 0; i < 5; i++) s += R(-52 + (i % 2) * 8, 34 - i * 20, 100, 16, i % 2 ? "#f8f2e4" : "#e8dcc4", 3, 2); return s + T("!", Math.sin(t * 20) * 2, -58, 66, ORANGE, 900); };
  var tg = function () { return circle(0, 0, 60, "#f8f2e4", false, 4) + circle(0, 0, 40, ORANGE, false, 3) + circle(0, 0, 20, "#f8f2e4", false, 3) + circle(0, 0, 7 + bn(t, 1) * 3, INK); };
  return deskHead(t, bn(t) * 0.6, { bg: 0.7, mouth: "sad", gx: 0.4 }) + pbub(-190, -800, u - W(9, 5) + 0.05, cl()) + tag("Bored", -190, -700, u - W(9, 5), INK, 26) + pbub(110, -900, u - W(9, 6) + 0.05, pp()) + tag("Stressed", 110, -800, u - W(9, 6), ORANGE, 26) + pbub(230, -640, u - W(9, 8) + 0.05, tg()) + tag("Focusing", 210, -540, u - W(9, 10), BLUE, 26);
});
shot(10, CM([20, -560, 1], [40, -500, 0.86], 0), function (u, d, t) {
  var k = bn(t), v = lerp(0.14, 0.62, S(u, W(10, 3), W(10, 9))) + 0.03 * Math.sin(t * 5), a = -180 + v * 180, g = "";
  [["#7f9bb5", 0, 60], ["#8fa35a", 60, 120], ["#d9694a", 120, 180]].forEach(function (q) { var A = (q[1] - 180) * Math.PI / 180, B = (q[2] - 180) * Math.PI / 180; g += shape("M" + f(Math.cos(A) * 130) + " " + f(Math.sin(A) * 130) + " A130 130 0 0 1 " + f(Math.cos(B) * 130) + " " + f(Math.sin(B) * 130) + " L" + f(Math.cos(B) * 82) + " " + f(Math.sin(B) * 82) + " A82 82 0 0 0 " + f(Math.cos(A) * 82) + " " + f(Math.sin(A) * 82) + " Z", q[0], true, 4); });
  g = card(-160, -160, 320, 230) + g + '<g transform="rotate(' + f(a) + ')">' + shape("M0 -8 L108 0 L0 8 Z", INK, false, 2) + '</g>' + circle(0, 0, 15, INK) + T("ALERTNESS", 0, 50, 30, INK, 800);
  return deskHead(t, k, { bg: 0.4 + v * 0.8, mouth: v > 0.5 ? "smile" : "", brow: v > 0.4 ? 0.8 : 0 }) + pbub(190, -790, u - 0.15, g);
});
// العصب: من المخ للنخاع للعصب الوركي للسمانة
function nerveP(n) { var H = SH0, t = n.tp, s = n.sp; return dense([[H[0] - 10, H[1] - 740], [H[0] - 34, H[1] - 640], [H[0] - 66, H[1] - 480], [H[0] - 72, H[1] - 300], [H[0] - 56, H[1] - 130], [H[0] - 44, H[1] - 10], [H[0] + 40, H[1] + 66], t(300, 66), t(150, 62), s(-52, 86), s(-92, 140), s(-110, 200)]); }
function spineG(q) { var s = ""; for (var i = 0; i < 17; i++) { var p = along(dense([q(-20, -700), q(-48, -620), q(-78, -470), q(-84, -300), q(-66, -130), q(-52, 0)]), i / 16); s += G(p[0], p[1], 1, R(-24, -14, 44, 28, "#f7f1df", 3.4, 6) + shape("M-24 -6 L-44 6 L-24 8 Z", "#f7f1df", false, 3)); } return s; }
shot(11, function (u, d) { var P = nerveP(rig(SH0, SB, 0)), k = S(u, W(11, 4) + 0.2, d - 0.5), q = along(P, k); return [lerp(40, q[0] + 60, clamp(k * 6)), lerp(-520, q[1], clamp(k * 4)), lerp(0.9, 0.85, k)]; }, function (u, d, t) {
  var T1 = W(11, 4), k = S(u, d - 0.5, d) * bn(t), n = rig(SH0, SB, lift(k)), P = nerveP(n), s = "";
  s += P_(poly(P), INK, 17) + P_(poly(P), "#f2cf5a", 11);
  if (u > T1) for (var i = 0; i < 6; i++) { var p = S(u, T1 + 0.2, d - 0.5) + 0.05 - i * 0.055; if (p > 0 && p < 1) { var q = along(P, p); s += op(1 - i * 0.14, circle(q[0], q[1], 30, "url(#glowO)", false, 0.01) + star(q[0], q[1], 24, "#ff9a3c", t * 200)); } }
  return atDesk(t, k, { brain: 1, bg: clamp(1 - (u - T1) / 1.2), hand: null, near: { x: 1, c: k, ph: t * 0.04, pa: t * 0.08, off: false, glow: S(u, d - 0.8, d - 0.2) }, spine: function (q) { return op(0.92, spineG(q)); } }) + s + LB(0.86, SH0[0] - 76, SH0[1] - 330, 130, -120, "Spinal cord", OLIVE, S(u, W(11, 9), W(11, 9) + 0.5), 28);
});
shot(12, camPush(320, 540, 0.96, 1.02), function (u, d, t) {
  var a = S(u, 0.15, W(12, 2) + 0.4), b = S(u, W(12, 3), W(12, 5) + 0.3), k = b, r = rig(SH0, SB, lift(k) * 1.5), m = r.sp(-120, 200), h = r.fp(-225, 0), g = secBg(t) + leg(r, { x: 1, c: Math.max(a, b), glow: a, t: t, ph: t * 0.05 + b * 0.12, pa: t * 0.1, pool: 1 - b * 0.5, open: b });
  return g + lbl(m[0], m[1], 130, 640, "Calf tightens", ORANGE, S(u, 0.1, 0.7), 26) + arrow(h[0] - 40, FL - 10, h[0] - 40, FL - 10 - 90 * b, OLIVE, 13, S(u, W(12, 4), W(12, 4) + 0.2)) + tag("Heel up", 130, 970, u - W(12, 4), OLIVE, 27) + arrow(480, 330, 480, 330 - 110 * S(u, W(12, 7), W(12, 9)), BLUE, 13, 1 * (u > W(12, 7))) + tag("Knee up", 480, 150, u - W(12, 8), BLUE, 27);
});
shot(13, camPush(320, 540, 1.02, 0.94), function (u, d, t) {
  var T1 = W(13, 6), k = u < T1 ? 1 - S(u, 0.2, W(13, 5)) : bn(u - T1, 2.2), r = rig(SH0, SB, lift(k) * 1.5), a = 0; if (u > T1) a = (u - T1) * 300;
  return secBg(t) + leg(r, { x: 1, c: k, glow: k * 0.9, t: t, ph: t * 0.1, pa: t * 0.12, pool: 0.5, open: k }) + tag(k > 0.5 ? "TIGHTEN" : "RELAX", 480, 620, u - 0.2, k > 0.5 ? ORANGE : OLIVE, 32) + (u > T1 ? G(540, 745, pop(u - T1), P_("M-46 -30 A56 56 0 0 1 52 -20 M46 30 A56 56 0 0 1 -52 20", INK, 11) + shape("M40 -8 L66 -34 L70 2 Z M-40 8 L-66 34 L-70 -2 Z", INK, false, 3), a) : "");
});
shot(14, camPush(240, 120, 0.5, 0.52), function (u, d, t) {
  var k = bn(t), T1 = W(14, 9), b = pop(u - 0.2), z = 0.5, bb = G(400, -700, b * 1.8, P_("M-90 60 l-22 14 M-118 84 l-10 6", INK, 5) + '<rect x="-96" y="-66" width="192" height="126" rx="50" fill="#f8f2e4" stroke="' + INK + '" stroke-width="3"/>' + circle(-42, -4, 34, "#f8f2e4", false, 3) + circle(-42, -4, 21, ORANGE, false, 2.4) + circle(-42, -4, 8, INK) + dropS(44, 2, 1, ART) + crossMark(44, 0, 0.9, u - W(14, 3)));
  return atDesk(t, k, { brain: 0.9, bg: 0.4, mouth: u > T1 ? "smile" : "", heart: S(u, T1 - 0.3, T1), near: { x: 1, c: k, ph: t * 0.24, pa: t * 0.3, glow: 0.5, open: k, aw: 19 } }) + bb + TG(z, "Bonus: better flow", 240, 1015, u - W(14, 10), OLIVE, 27) + flowArr(rig(SH0, SB, lift(k)), t, S(u, T1, T1 + 0.4));
});
shot(15, CM([330, 620, 1.12], [310, 480, 1.0], 0.4), function (u, d, t) {
  var k = bn(t, 1.7), r = rig(SH0, SB, lift(k)), m = r.sp(-150, 205); return secLeg(t, k, { pool: 1 - S(u, 0.8, d * 0.9), ph: t * 0.22, pa: t * 0.14, open: k, glow: k, nv: 26 }) + flowArr(r, t, S(u, 0.6, 1.2)) + arrow(m[0] - 130, m[1], m[0] - 30 + k * 16, m[1], ORANGE, 13, 1) + tag("Squeeze!", 130, 720, u - W(15, 1), ORANGE, 30) + tag("Blood moves up", 470, 190, u - W(15, 8), BLUE, 27);
});
shot(16, camPush(320, 522, 1, 1.08), function (u, d, t) { return artBig(t, 140, 1.5, { rub: S(u, W(16, 8), W(16, 9)) }) + lbl(420, 372, 420, 170, "Artery wall", ART, S(u, W(16, 6), W(16, 6) + 0.6), 30) + arrow(120, 850, 520, 850, ART, 16, S(u, 0.1, 0.7)) + tag("Fresh blood", 320, 920, u - 0.4, ART, 32) + tag("Rubbing", 170, 260, u - W(16, 9), ORANGE, 30); });
shot(17, camPush(320, 522, 1.06, 0.96), function (u, d, t) {
  var n = S(u, W(17, 6), W(17, 7) + 0.4), wd = S(u, W(17, 11), W(17, 15)); return artBig(t, 135 + 62 * wd, 1.4, { rub: 1 - n, no: n }) + tag("Nitric oxide (NO)", 320, 110, u - W(17, 6), BLUE, 34) + (wd > 0 ? arrow(320, 440, 320, 440 - 90 * wd, OLIVE, 14, 1) + arrow(320, 600, 320, 600 + 90 * wd, OLIVE, 14, 1) : "") + tag("Relaxed & open", 320, 935, u - W(17, 16), OLIVE, 34);
});
function minis(x, y, n) { var s = ""; for (var i = 0; i < n; i++) s += G(x + i * 41, y, 1, circle(0, -26, 11, ["#4f8f86", "#e3a63e", "#cf6b52", "#46698a"][i % 4], false, 2.4) + shape("M-15 18 C-15 -14 15 -14 15 18 Z", ["#4f8f86", "#e3a63e", "#cf6b52", "#46698a"][i % 4], false, 2.4)); return s; }
shot(18, camPush(300, 100, 0.48, 0.5), function (u, d, t) {
  var z = 0.49, T1 = W(18, 11), T2 = W(18, 16), k = u > T2 ? bn(t) : 0, h = clamp((u - W(18, 7)) / 1.6) * 3, g = bg("#dfe3da") + '<rect x="-3000" y="560" width="7000" height="374" fill="#c9d3cc"/>' + P_("M-3000 560 H4000", INK, 3.4) + floor("#cbbd9d");
  g += G(620, -330, 1, circle(0, 0, 150, "#f8f2e4", false, 7) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (a) { return '<path d="M0 -128 V-108" stroke="' + INK + '" stroke-width="8" transform="rotate(' + a * 30 + ')"/>'; }).join("") + (h > 0 ? '<path d="M0 0 L0 -120 A120 120 0 0 1 ' + f(Math.sin(h * 0.5236) * 120) + ' ' + f(-Math.cos(h * 0.5236) * 120) + ' Z" fill="' + ORANGE + '" opacity=".35"/>' : "") + '<path d="M0 0 V-76" stroke="' + INK + '" stroke-width="13" stroke-linecap="round" transform="rotate(' + f(h * 30) + ')"/><path d="M0 0 V-112" stroke="' + INK + '" stroke-width="8" stroke-linecap="round" transform="rotate(' + f(h * 360) + ')"/>' + circle(0, 0, 13, INK));
  g += chair() + body({ who: "vol", H: SH0, B: SB, fi: lift(k), B2: [740, FL], fi2: 0, hand: [90, 170], ha: 20, t: t, mouth: "smile", gx: 0.3, near: { x: S(u, T2 - 0.4, T2) * 0.0 } }) + (u > T2 ? tapM(k) : "");
  g += Z(z, op(S(u, 0.1, 0.5), minis(-142, -425, Math.min(11, Math.floor(clamp((u - 0.1) / 0.9) * 11 + 0.01))) + tag("11 people", 130, -350, u - W(18, 2), INK, 26)) + tag("3 hours", 304, -52, u - W(18, 8), ORANGE, 28));
  g += LB(z, 800, 860, 800, 560, "Still", BLUE, S(u, T1, T1 + 0.5), 28) + LB(z, 290, 640, 30, 760, "Bouncing", ORANGE, S(u, T2, T2 + 0.5), 28);
  var bar = ""; bar += R(-120, -22, 320, 44, "#f8f2e4", 3) + R(-200, -22, 80, 44, ORANGE, 3); bar += T("1 min", -160, 9, 24, "#fff", 800) + T("4 min rest", 40, 9, 26, INK, 700);
  return g + Z(z, G(304 * 0.5 + 10, FL * z + 42, pop(u - W(18, 17)) * 1.0, bar));
});
// كارت المقارنة: الشريان من جوه + عمودين قبل وبعد
function resCard(y, name, col, a, b, k, u, t, bounce, wait) {
  var g = card(36, y, 568, 420, "#f8f2e4") + tag(name, 200, y + 6, 1, col, 32), r0 = 46, dil = Math.pow(Math.sin(t * 1.6), 2), r = r0 + dil * lerp(a, b, k) * 5, bx = 372, BY = y + 350, u1 = 34;
  g += clipD("M44 " + (y + 50) + " H330 V" + (y + 412) + " H44 Z", G(62, y + 66, 0.3, leg(rig([-190, 325], SB, lift(bounce ? bn(t) : 0)), { pants: bounce ? "#4d6b8c" : "#3c536d", skin: "#c98f68", sw: 7, t: t })));
  g += circle(262, y + 130, 74, "#e0a08c", true, 3) + circle(262, y + 130, r + 10, MUS, false, 3) + circle(262, y + 130, r, "#fbd9cd", false, 3) + rbc(250, y + 122, 15, ART, 20) + rbc(276, y + 144, 14, "#b9382c", -30);
  if (wait) return g + qm(480, y + 210, 1, t, 1.2);
  g += P_("M348 " + BY + " H590", INK, 4) + R(bx, BY - a * u1, 78, a * u1, "#cdbf9f", 3.4, 4) + T(a.toFixed(1) + "%", bx + 39, BY - a * u1 - 14, 30, INK, 800) + T("Before", bx + 39, BY + 36, 26, INK, 700);
  var v = lerp(a, b, k); return g + op(clamp(k * 5), R(bx + 116, BY - v * u1, 78, v * u1, col, 3.4, 4) + '<rect x="' + (bx + 116) + '" y="' + f(BY - v * u1) + '" width="78" height="' + f(v * u1) + '" fill="url(#hatch)"/>' + T(v.toFixed(1) + "%", bx + 155, BY - v * u1 - 14, 32, col, 900) + T("After", bx + 155, BY + 36, 26, INK, 700));
}
shot(19, camPush(320, 515, 0.97, 1), function (u, d, t) { return paper2() + T("How much the artery can widen", 320, 66, 32, INK, 800) + resCard(120, "Still leg", ORANGE, 4.5, 1.6, S(u, W(19, 8), W(19, 13)), u, t, false) + resCard(590, "Bouncing leg", OLIVE, 3.7, 6.6, 0, u, t, true, true); });
shot(20, camPush(320, 515, 1, 0.98), function (u, d, t) { return paper2() + T("How much the artery can widen", 320, 66, 32, INK, 800) + resCard(120, "Still leg", ORANGE, 4.5, 1.6, 1, u, t, false) + resCard(590, "Bouncing leg", OLIVE, 3.7, 6.6, S(u, W(20, 4), W(20, 7)), u, t, true) + sparkle(526, 700, t, S(u, W(20, 7), W(20, 7) + 0.3), 6, 86); });
shot(21, camPush(20, -120, 0.42, 0.45), function (u, d, t) { var w = walker(t + 0.3, { b: { gx: 0.3 } }); return park(t, w.x) + w.g + TG(0.44, "Get up and walk!", 40, 1110, u - W(21, 6), OLIVE, 36); });
shot(22, camPush(320, 500, 1, 1.05), function (u, d, t) {
  var tw = Math.pow(Math.max(0, Math.sin(t * 3.1)), 3), g = bg("#39435a") + '<rect x="-600" y="-600" width="1840" height="2400" fill="url(#hatchW)" opacity=".08"/>', T3 = W(22, 17);
  g += R(60, 90, 220, 250, "#1f2740", 5, 6) + circle(200, 170, 34, "#f4ead0", false, 2.4) + circle(214, 160, 29, "#1f2740", false, 0.01) + [[95, 130], [120, 250], [240, 270], [150, 200], [90, 300]].map(function (q, i) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="3" fill="#f4ead0" opacity="' + f(0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i))) + '"/>'; }).join("") + P_("M170 90 V340 M60 215 H280", INK, 5) + R(-600, 905, 1840, 900, "#5a4436", 4);
  // سرير وراجل نايم على ضهره
  g += R(-40, 520, 40, 390, "#7a5236", 5, 8) + R(-20, 740, 680, 100, "#7a5236", 5, 6) + R(628, 640, 40, 270, "#7a5236", 5, 8) + R(-6, 680, 634, 70, "#e8e0cc", 4.5, 22) + shape("M6 684 C0 640 30 622 80 622 C130 622 156 640 150 684 Z", "#f8f2e4", true, 4);
  var H = [0, 0], B1 = [205 + tw * 90, 1070 - tw * 130], B2 = [180, 1112];
  g += G(302, 646, 0.27, body({ who: "man", H: H, B: B1, fi: 6, B2: B2, fi2: 4, t: 0.4, mouth: "sad", brow: -0.4, gx: 0.1, near: { shoe: SKM }, far: { shoe: mix(SKM, "#5a3a28", 0.22) }, hand: [90, -60], ha: 90 }), -90);
  g += shape("M132 700 C122 640 140 606 190 604 C250 602 310 610 364 616 C386 640 380 690 392 726 C300 738 200 730 132 700 Z", "#8a5d6e", true, 4) + P_("M160 650 C220 632 300 646 374 652", "#6d4656", 4);
  for (var i = 0; i < 4; i++) g += op(0.4 + 0.6 * Math.abs(Math.sin(t * 9 + i * 2)), shape("M0 -30 L-12 2 H0 L-8 28 L16 -8 H3 L12 -30 Z", "#f2c14e", false, 2.6).replace("<path", '<path transform="translate(' + (410 + i * 48) + ' ' + (520 - (i % 2) * 30) + ')"'));
  g += tag("Uncomfortable urge", 400, 420, u < T3 - 1.6 ? u - W(22, 5) : 0, ORANGE, 27);
  if (u > W(22, 15)) g += tag("Restless legs syndrome", 336, 420, u - W(22, 15), BLUE, 29);
  var T4 = W(22, 20); if (u > T4) g += G(470, 220, pop(u - T4), card(-120, -100, 240, 200) + R(-34, -76, 68, 68, ART, 3, 12) + P_("M0 -62 V-22 M-20 -42 H20", "#fff", 13) + T("Ask your", 0, 34, 30, INK, 800) + T("doctor", 0, 70, 30, INK, 800));
  return g;
});
shot(23, camPush(320, 510, 1, 1.03), function (u, d, t) {
  var i, g = paper2() + '<rect x="-600" y="800" width="1840" height="900" fill="#c08f5c"/>' + P_("M-600 800 H1240", INK, 4), k = bn(t), T1 = W(23, 11), T2 = W(23, 18), T3 = W(23, 24);
  var fl = function (x, y, s) { return G(x, y, s, clipD("M-60 -36 h120 v72 h-120 Z", R(-60, -36, 120, 72, "#2f4a7a", 0) + P_("M-60 -36 L60 36 M60 -36 L-60 36", "#fff", 15) + P_("M-60 -36 L60 36 M60 -36 L-60 36", "#c23b32", 6) + P_("M0 -40 V40 M-64 0 H64", "#fff", 24) + P_("M0 -40 V40 M-64 0 H64", "#c23b32", 13)) + '<rect x="-60" y="-36" width="120" height="72" fill="none" stroke="' + INK + '" stroke-width="3.4"/>'); };
  g += pbub(110, 80, u - W(23, 8) + 0.1, fl(0, 0, 1)) + tag("12,000+ women", 390, 80, u - W(23, 6), INK, 32) + tag("Sitting 7+ hours a day", 320, 178, u - T1, BLUE, 30);
  g += '<rect x="318" y="250" width="4" height="700" fill="' + INK + '" opacity=".25"/>';
  g += G(130, 553, 0.265, chair() + body({ who: "w1", H: SH0, B: SB, B2: [570, FL], hand: [120, 180], ha: 20, t: t, mouth: "sad" })) + G(440, 553, 0.265, chair() + body({ who: "w2", H: SH0, B: SB, fi: lift(k), B2: [570, FL], hand: [120, 180], ha: 20, t: t + 1, mouth: "smile" }) + tapM(k));
  g += tag("Barely fidgets", 162, 858, u - T3 + 0.2, INK, 25) + tag("Fidgets", 484, 858, u - T3 + 0.05, INK, 25);
  g += pbub(162, 950, u - T2, numBox("+30% risk", 0, 0, 1, 27)) + tag("No added risk", 484, 950, u - T3 - 0.5, OLIVE, 25);
  return g;
});
