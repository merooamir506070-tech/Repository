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
// ══ ليه رجلك بتتهز: الراجل من قدام، الساق من ورا، والشريان من جوه زي النفق ══
function S(u, a, b) { return ease((u - a) / (b - a)); }
function W(i, n) { return LN[i].w[n] - LN[i].start; }      // وقت الكلمة رقم n من أول السطر
function P_(d, col, w, ex) { return '<path d="' + d + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function blob(d, col, ex) { return '<path d="' + d + '" fill="' + col + '"' + (ex || "") + '/>'; }
function lbl(px, py, cx, cy, text, col, k, sz) { k = clamp(k); if (k <= 0) return ""; var a = clamp(k * 1.7); return P_("M" + f(px) + " " + f(py) + " L" + f(lerp(px, cx, a)) + " " + f(lerp(py, cy, a)), INK, 3) + circle(px, py, 6, col || ORANGE, false, 2) + tag(text, cx, cy, k * 0.5, col, sz || 30); }
function bn(t, hz) { return 0.5 - 0.5 * Math.cos(t * 6.283 * (hz || 2.2)); }
function closed(P) { var n = P.length, d = "M" + f(P[0][0]) + " " + f(P[0][1]); for (var i = 0; i < n; i++) { var a = P[(i + n - 1) % n], b = P[i], c = P[(i + 1) % n], e = P[(i + 2) % n]; d += " C" + f(b[0] + (c[0] - a[0]) / 6) + " " + f(b[1] + (c[1] - a[1]) / 6) + " " + f(c[0] - (e[0] - b[0]) / 6) + " " + f(c[1] - (e[1] - b[1]) / 6) + " " + f(c[0]) + " " + f(c[1]); } return d + " Z"; }
function mir(P) { return P.concat(P.slice().reverse().filter(function (q) { return q[0] !== 0; }).map(function (q) { return [-q[0], q[1]]; })); }   // نص شكل ومرايته
function mix(a, b, k) { var h = function (s, i) { return parseInt(s.substr(i, 2), 16); }, o = "#"; for (var i = 1; i < 7; i += 2) o += ("0" + Math.round(lerp(h(a, i), h(b, i), clamp(k))).toString(16)).slice(-2); return o; }
function CM(a, b, u0, u1) { return function (u, d) { var k = S(u, u0 || 0, u1 || d); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)]; }; }
function bg(col) { return '<rect x="-900" y="-900" width="2440" height="2900" fill="' + col + '"/>'; }
function limb(d, w, col, sw) { return P_(d, INK, w + (sw || 4) * 2) + P_(d, col, w); }
function rbc(x, y, r, col, a) { return G(x, y, 1, E(0, 0, r, r * 0.74, col, r > 12 ? 2.4 : 1.4) + '<ellipse rx="' + f(r * 0.5) + '" ry="' + f(r * 0.32) + '" fill="#000" opacity=".18"/>', a || 0); }
var SK = "#d79b76", SKD = "#bd7f5b", HAIR = "#2b2320", HOOD = "#d9a43a", HOODD = "#b98526", SHORT = "#4a4f5e", ART = "#c4453a", VEIN = "#5b7fa6", VEIND = "#8fabc9", MUS = "#cf6a55", BONEC = "#e8dab6";

// ── الراجل قاعد من قدام (المركز 0، القعدة y=0) ──
// o: k هزة رجله اليمين على الشاشة، kl الشمال، lap لابتوب، look [x,y]، mouth, sleepy, raise حواجب، xr أشعة على الرجلين، calf 0..1 المضخة، brain، nerve 0..1، shirt/hair/skin
function face(o) {
  var sk = o.skin || SK, hr = o.hair || HAIR, lx = (o.look || [0, 0])[0], ly = (o.look || [0, 0])[1], sl = o.sleepy || 0, bl = Math.sin((o.t || 0) * 1.7) > 0.985 ? 1 : 0, sh = lx * 5, s = "";
  s += E(-57, -326, 11, 17, sk, 4) + E(57, -326, 11, 17, sk, 4);
  s += shape("M-55 -350 C-58 -400 58 -400 55 -350 C58 -310 48 -282 26 -266 C12 -256 -12 -256 -26 -266 C-48 -282 -58 -310 -55 -350 Z", sk, false, 4.5);
  if (!o.fem) s += blob("M-54 -326 C-52 -296 -42 -278 -25 -267 C-10 -257 10 -257 25 -267 C42 -278 52 -296 54 -326 C46 -306 34 -300 20 -304 C8 -308 -8 -308 -20 -304 C-34 -300 -46 -306 -54 -326 Z", hr, ' opacity=".34"');
  if (o.fem) s += shape("M-62 -260 C-76 -330 -72 -412 0 -414 C72 -412 76 -330 62 -260 C52 -262 48 -280 52 -330 C46 -356 20 -372 -8 -374 C-30 -366 -46 -352 -51 -330 C-48 -280 -52 -262 -62 -260 Z", hr, false, 4.5);
  else s += shape("M-60 -336 C-70 -366 -64 -396 -42 -404 C-34 -420 -12 -416 -4 -410 C10 -422 34 -416 40 -406 C62 -400 70 -366 60 -336 C54 -344 52 -356 46 -366 C30 -360 16 -368 6 -366 C-10 -360 -26 -370 -40 -362 C-50 -354 -54 -344 -60 -336 Z", hr, false, 4.5) + P_("M-34 -392 q12 -12 26 -4 M4 -394 q14 -12 28 0", "#6b5c54", 3);
  if (o.brain) s += op(o.brain, G(0, -374, 1, E(0, 0, 53, 34, "#f6e7da", 3)) + G(0, -374, 0.9, G(0, 374, 1, brainF(o.t, 1))));
  [-1, 1].forEach(function (d) {
    var x = d * 24 + sh, op_ = clamp(1 - sl * 0.62) * (1 - bl);
    s += op_ < 0.15 ? P_("M" + f(x - 11) + " -326 q11 7 22 0", INK, 3.5) : '<g>' + E(x, -326, 11.5, 9 * op_, "#fff", 2.6) + circle(x + lx * 5, -326 + ly * 4 * op_, 4.6 * Math.max(0.6, op_), INK, false, 0.5) + (sl ? P_("M" + f(x - 12) + " " + f(-326 - 9 * op_) + " h24", INK, 4) : "") + '</g>';
    s += P_("M" + f(x - 13) + " " + f(-343 - (o.raise || 0) * 9 + (o.sad ? d * -d * 0 + 3 : 0)) + " q" + f(13 - d * 3) + " " + f(-7 - (o.raise || 0) * 3) + " 26 " + f(d * 2), hr, 5.5);
  });
  s += P_("M" + f(sh - 2) + " -318 q-9 16 2 19 q7 1 9 -3", SKD, 3.6);
  var m = o.mouth || "flat", y = -284;
  s += m === "o" ? E(sh, y, 7, 9, "#6d2f28", 3) : m === "smile" ? P_("M" + f(sh - 15) + " " + (y - 3) + " q15 12 30 0", INK, 4) : m === "sad" ? P_("M" + f(sh - 13) + " " + (y + 4) + " q13 -10 26 0", INK, 4) : P_("M" + f(sh - 12) + " " + y + " h24", INK, 4);
  return s;
}
function brainF(t, k) {   // مخ من قدام جوه الراس
  var g = 0.5 + 0.5 * Math.sin((t || 0) * 7);
  return op(0.3 + 0.5 * g * k, circle(0, -372, 86, "url(#glowO)", false, 0.01)) + shape("M0 -346 C-14 -338 -48 -342 -50 -362 C-56 -384 -38 -404 -20 -402 C-12 -408 -4 -406 0 -400 C4 -406 12 -408 20 -402 C38 -404 56 -384 50 -362 C48 -342 14 -338 0 -346 Z", "#e59a94", false, 4) + P_("M0 -400 V-346 M-12 -396 q-12 10 0 18 q10 10 -4 18 M-28 -396 q-12 12 0 18 q8 8 -6 16 M-42 -374 q8 2 8 10 M12 -396 q12 10 0 18 q-10 10 4 18 M28 -396 q12 12 0 18 q-8 8 6 16 M42 -374 q-8 2 -8 10", "#9c4f4c", 2.6);
}
function shin(d, k, o) {   // ساق من قدام. d = -1 شمال الشاشة، 1 يمين
  var x = d * 88, up = -34 * k, sk = o.skin || SK, y0 = 92 + up, ya = 322 + up, s = "", c = o.calf == null ? 0 : o.calf * (o.kc == null ? 1 : o.kc);
  // الجزمة: المشط على الأرض والكعب بيترفع
  s += k > 0.05 ? shape("M" + f(x - 27) + " " + f(ya + 20) + " L" + f(x - 30) + " 366 L" + f(x + 30) + " 366 L" + f(x + 27) + " " + f(ya + 20) + " Z", "#cfd3d6", false, 4) : "";
  var B = 40 + 5 * c;
  s += shape(closed([[x - 38, y0], [x - B, y0 + 70], [x - 34, y0 + 130], [x - 22, y0 + 190], [x - 22, ya + 14], [x + 22, ya + 14], [x + 22, y0 + 190], [x + 34, y0 + 130], [x + B, y0 + 70], [x + 38, y0]]), o.xr ? mix(sk, "#f7e8da", o.xr) : sk, false, 4.5);
  if (o.xr) s += op(o.xr, xshin(x, y0, ya, c, o, d));
  else s += P_("M" + f(x - d * 6) + " " + f(y0 + 40) + " q" + f(d * 8) + " 50 " + f(d * 2) + " 110", SKD, 3.4);
  s += shape("M" + f(x - 25) + " " + f(ya - 16) + " h50 v34 h-50 Z", o.sock || "#f4efe0", false, 4) + P_("M" + f(x - 23) + " " + f(ya - 5) + " h46", ORANGE, 4);
  s += shape("M" + f(x - 30) + " " + f(lerp(346, 352, k) + up * 0.55) + " C" + f(x - 26) + " " + f(330 + up * 0.8) + " " + f(x + 26) + " " + f(330 + up * 0.8) + " " + f(x + 30) + " " + f(lerp(346, 352, k) + up * 0.55) + " C" + f(x + 46) + " 366 " + f(x + 48) + " 388 " + f(x + 40) + " 394 L" + f(x - 40) + " 394 C" + f(x - 48) + " 388 " + f(x - 46) + " 366 " + f(x - 30) + " " + f(lerp(346, 352, k) + up * 0.55) + " Z", o.shoe || "#e9ecee", false, 4.5);
  s += P_("M" + f(x - 42) + " 383 h84", INK, 3) + P_("M" + f(x - 14) + " " + f(352 + up * 0.4) + " l28 7 M" + f(x + 14) + " " + f(352 + up * 0.4) + " l-28 7", ORANGE, 4);
  return s;
}
function xshin(x, y0, ya, c, o, d) {
  var g = o.grey || 0, m = mix(mix(MUS, "#e0432e", c), "#b7a9a0", g), P1 = [[x - 9, y0 + 14], [x - 10, y0 + 90], [x - 8, ya + 8]], P2 = [[x + 11, ya + 8], [x + 12, y0 + 90], [x + 9, y0 + 14]], s = "";
  if (c > 0.1) s += circle(x, y0 + 78, 84, "url(#glowO)", false, 0.01);
  s += [-1, 1].map(function (e) { return shape("M" + f(x + e * 22) + " " + f(y0 + 22) + " C" + f(x + e * (40 + 4 * c)) + " " + f(y0 + 40) + " " + f(x + e * (40 + 4 * c)) + " " + f(y0 + 105) + " " + f(x + e * 17) + " " + f(y0 + 150) + " C" + f(x + e * (14 - 4 * c)) + " " + f(y0 + 100) + " " + f(x + e * (15 - 5 * c)) + " " + f(y0 + 60) + " " + f(x + e * 22) + " " + f(y0 + 22) + " Z", m, false, 3); }).join("");
  s += tube(P1, 9, ART) + tube(P2, 11, VEIN);
  if (o.pool) s += op(o.pool, P_("M" + f(x + 11) + " " + f(ya + 8) + " V" + f(ya - 95 * o.pool), "#2f4d74", 13));
  return s + flow(P1, o.t || 0, 4, "#f0b0a4", 0.25 * (o.sp == null ? 1 : o.sp), 3.2) + flow(P2, o.t || 0, 4, "#dbe6f1", 0.25 * (o.sp == null ? 1 : o.sp), 3.2);
}
function thigh(d, k, o) { var x = d * 88, up = -34 * k, y = 100 + up, c = o.short || SHORT; return shape("M" + f(d * 2) + " -34 C" + f(d * 60) + " -52 " + f(d * 112) + " -44 " + f(d * 118) + " -6 C" + f(x + d * 52) + " 40 " + f(x + d * 52) + " " + f(y - 20) + " " + f(x + d * 50) + " " + f(y) + " C" + f(x + d * 40) + " " + f(y + 24) + " " + f(x - d * 40) + " " + f(y + 24) + " " + f(x - d * 50) + " " + f(y) + " C" + f(x - d * 52) + " " + f(y - 40) + " " + f(d * 20) + " 20 " + f(d * 2) + " -34 Z", c, false, 4.5) + P_("M" + f(x - 44) + " " + f(y - 6) + " q44 26 88 0", "#2f3340", 3) + E(x, y + 9, 33, 15, o.skin || SK, 3.6) + P_("M" + f(x - 14) + " " + f(y + 12) + " q14 8 28 0", SKD, 3); }
function man(o) {
  var c = o.shirt || HOOD, cd = o.shirtD || HOODD, kr = o.k || 0, kl = o.kl || 0, br = Math.sin((o.t || 0) * 1.6) * 2, s = "";
  s += shin(-1, kl, Object.assign({}, o, { kc: o.both ? 1 : 0 })) + shin(1, kr, o);
  s += G(0, br, 1, shape("M-24 -276 L-26 -236 L26 -236 L24 -276 Z", SKD, false, 4) +
    shape("M-30 -244 C-70 -236 -104 -226 -112 -196 C-116 -120 -98 -50 -96 16 L96 16 C98 -50 116 -120 112 -196 C104 -226 70 -236 30 -244 C18 -226 -18 -226 -30 -244 Z", c, false, 5) +
    (o.plain ? "" : shape("M-34 -246 C-54 -232 -40 -204 0 -196 C40 -204 54 -232 34 -246 C20 -224 -20 -224 -34 -246 Z", cd, false, 4) + P_("M-14 -198 v44 M14 -198 v40", "#f4efe0", 4)));
  if (o.nerve) s += nerveF(o);
  s += G(0, br * 1.3, 1, face(o), o.tilt || 0);
  s += thigh(-1, kl, o) + thigh(1, kr, o);
  if (o.nerve) s += nerveLeg(o, kr);
  var hy = o.lap ? -2 : 20 - 8 * 0;
  [-1, 1].forEach(function (d) {
    var kk = d > 0 ? kr : kl, hx = o.lap ? d * 92 : d * 84, h = o.lap ? hy : 44 - 26 * kk;
    if (o.arms === "chin" && d < 0) return;
    s += limb("M" + d * 100 + " " + f(-190 + br) + " Q" + d * 152 + " -100 " + d * 138 + " -58 Q" + d * 126 + " " + f(h - 34) + " " + f(hx + d * 12) + " " + f(h - 8), 40, c, 4.5) + E(hx, h, 21, 17, o.skin || SK, 4) + E(d * 90, -178 + br, 17, 27, c, 0.01, ' stroke-opacity="0"');
  });
  if (o.lap) s += shape("M-104 -112 Q-104 -120 -96 -120 H96 Q104 -120 104 -112 L98 8 H-98 Z", "#aab1b8", false, 5) + '<circle cx="0" cy="-56" r="13" fill="#e8ecef" opacity=".8"/>' + shape("M-116 8 H116 L108 24 H-108 Z", "#8b939b", false, 4.5);
  return s;
}
// العصب: من المخ على العمود الفقري لحد السمانة
function nervePts(k) { var up = -34 * k; return [[0, -262], [0, -250], [0, -120], [4, -30], [50, -8], [88, 60 + up], [90, 120 + up], [92, 190 + up]]; }
function nerveF(o) { var s = ""; for (var i = 0; i < 9; i++) s += R(-13, -240 + i * 24, 26, 16, BONEC, 2.6, 6); return op(0.95, s); }
function nerveLeg(o, k) { var P = nervePts(k), p = clamp(o.nerve), q = along(P, p), s = P_("M0 -262 L0 -120 L4 -30", "#e9c24d", 7) + P_(smooth(P.slice(3)), INK, 9) + P_(smooth(P.slice(3)), "#e9c24d", 6); for (var i = 0; i < 4; i++) { var z = along(P, wrap((o.t || 0) * 0.55 + i / 4, 0, 1) * p); s += circle(z[0], z[1], 7, "#ff8a3a", false, 2.4); } return s + circle(q[0], q[1], 26, "url(#glowO)", false, 0.01); }

// ── الأوضة ──
function room(t, o) {
  o = o || {}; var n = o.night || 0, wall = mix("#cbd6c3", "#4b5668", n), s = bg(wall);
  for (var i = -4; i < 14; i++) s += P_("M" + (i * 70) + " -900 V830", mix("#bccab3", "#434d5e", n), 3);
  s += '<rect x="-900" y="850" width="2440" height="1200" fill="' + mix("#b98a5e", "#5f4d42", n) + '"/>' + R(-900, 832, 2440, 20, mix("#f0e8d4", "#77808d", n), 4);
  s += E(320, 962, 330, 62, mix("#c4532c", "#74403a", n), 4) + E(320, 962, 284, 48, mix("#e9d9b8", "#8d8478", n), 3);
  // برواز وساعة
  s += R(40, 70, 130, 160, mix("#f8f2e4", "#8d95a3", n), 5, 4) + shape("M54 214 L54 170 Q86 120 112 160 Q136 130 156 176 L156 214 Z", mix("#6b9a7a", "#4a6a62", n), false, 3) + circle(130, 112, 13, mix("#e8b04a", "#d9dde2", n), false, 3);
  var h = o.clock == null ? 9 + t * 0.01 : o.clock; s += circle(548, 140, 58, "#f8f2e4", false, 5); for (i = 0; i < 12; i++) s += P_("M" + f(548 + Math.cos(i * 0.5236) * 46) + " " + f(140 + Math.sin(i * 0.5236) * 46) + " L" + f(548 + Math.cos(i * 0.5236) * 51) + " " + f(140 + Math.sin(i * 0.5236) * 51), INK, 3);
  var a = h / 12 * 6.283 - 1.5708, b = (h % 1) * 6.283 - 1.5708; s += P_("M548 140 L" + f(548 + Math.cos(a) * 27) + " " + f(140 + Math.sin(a) * 27), INK, 6) + P_("M548 140 L" + f(548 + Math.cos(b) * 42) + " " + f(140 + Math.sin(b) * 42), ORANGE, 4) + circle(548, 140, 5, INK, false, 1);
  // الكنبة
  var c = mix("#7d8fa6", "#4d5a70", n), cd = mix("#65778f", "#3f4a5e", n);
  s += R(60, 880, 26, 52, "#6b4a30", 4) + R(554, 880, 26, 52, "#6b4a30", 4) + shape("M40 700 V440 Q40 390 92 390 H548 Q600 390 600 440 V700 Z", c, false, 5) + P_("M320 396 V690", cd, 5) + R(60, 660, 520, 110, mix("#93a4b8", "#5a6880", n), 5, 24) + R(56, 762, 528, 122, cd, 5, 14) + shape("M8 884 V590 Q8 550 48 550 Q92 550 92 590 V884 Z", c, false, 5) + shape("M632 884 V590 Q632 550 592 550 Q548 550 548 590 V884 Z", c, false, 5);
  return s;
}
function sit(o) { return G(320, 660, 1.0, man(o)); }
function tea(x, y, t, k) {   // كوباية شاي بتترعش
  var j = k ? Math.sin(t * 34) * 3 * k : 0, s = R(x - 62, y + 48, 124, 14, "#9a6a3e", 4, 4) + R(x - 8, y + 62, 16, 190, "#7b5230", 4);
  return s + G(x + j, y, 1, blob("M-24 -26 L-18 44 H18 L24 -26 Z", "#a63f1e") + shape("M-27 -40 L-19 46 H19 L27 -40 Z", "#fff", false, 0.01).replace('fill="#fff"', 'fill="#fff" fill-opacity=".18"') + P_("M-27 -40 L-19 46 H19 L27 -40", INK, 4) + E(0, -27 + j * 0.6, 24, 5, "#c65a2e", 2.5) + P_("M-8 -52 q-8 -14 0 -26 q8 -12 0 -24 M10 -54 q-8 -14 0 -24", "#fff", 4, ' opacity=".7"'));
}
function arcs(x, y, k) { return op(1 - k * 0.6, P_("M" + (x + 60) + " " + (y - 40) + " q20 24 6 50 M" + (x + 80) + " " + (y - 56) + " q32 40 10 82 M" + (x - 60) + " " + (y - 40) + " q-20 24 -6 50", ORANGE, 7)); }

// ── الساق من ورا (من فوق الركبة للكعب)، المركز x=0، الركبة y=230، الأرض y=960 ──
// o: c انقباض، h الكعب مرفوع، t، ph حركة الدم، grey، pool، skinOnly
function bmus(e, c, g) { var ins = 30 - 13 * c, out = 100 + 9 * c; return shape("M" + e * 34 + " 250 C" + e * (out - 8) + " 280 " + e * out + " 380 " + e * (out - 12 - (e < 0 ? 0 : 6)) + " " + (e < 0 ? 470 : 450) + " C" + e * 62 + " " + (e < 0 ? 560 : 530) + " " + e * 36 + " 570 " + e * 14 + " 610 C" + e * (ins - 4) + " 520 " + e * (ins - 6) + " 330 " + e * 34 + " 250 Z", mix(mix(MUS, "#e2402b", c), "#b9aaa0", g || 0), false, 4.5) + [0.25, 0.5, 0.75].map(function (q) { return P_("M" + f(e * lerp(40, 46, q)) + " 285 C" + f(e * lerp(ins + 4, out - 14, q)) + " 370 " + f(e * lerp(ins + 2, out - 24, q)) + " 450 " + f(e * lerp(20, 40, q)) + " 545", "#fff", 3, ' opacity=".35"'); }).join(""); }
var VB = [[14, 905], [16, 760], [10, 640], [6, 520], [6, 380], [8, 250], [14, 120], [14, -60]], AB = [[-22, -60], [-20, 120], [-14, 240], [-14, 380], [-14, 520], [-16, 660], [-20, 780], [-24, 890]];
function legB(o) {
  var c = o.c || 0, h = o.h || 0, t = o.t || 0, g = o.grey || 0, s = "", w = 26 - 13 * c, i;
  // مشط الرجل على الأرض
  s += E(0, 948, 74, 20, "#00000022", 0.01) + shape("M-58 " + f(930 - h) + " C-74 940 -70 958 -50 960 H50 C70 958 74 940 58 " + f(930 - h) + " Z", mix(SK, "#a56b4c", 0.4), false, 4.5);
  var out = [[-118, -60], [-112, 60], [-86, 200], [-92, 260], [-118 - 7 * c, 380], [-108 - 4 * c, 480], [-74, 610], [-50, 740], [-44, 820], [-60, 880], [-58, 930], [-24, 950], [24, 950], [58, 930], [60, 880], [44, 820], [50, 740], [72, 600], [102 + 4 * c, 460], [114 + 7 * c, 370], [92, 260], [86, 200], [112, 60], [118, -60]];
  var b = shape(smooth(out), "#f6e3d2", false, 6);
  // عضم
  b += op(0.9, shape("M-34 -60 L-30 110 C-70 130 -72 200 -44 214 C-20 222 20 222 44 214 C72 200 70 130 30 110 L34 -60 Z", BONEC, false, 3) + shape("M-58 236 C-30 224 30 224 58 236 C56 268 26 290 22 340 L16 790 C30 820 26 838 0 838 C-26 838 -30 820 -18 790 L-24 340 C-28 290 -56 268 -58 236 Z", BONEC, false, 3) + shape("M56 270 C72 270 72 290 62 306 L44 800 L34 800 L46 306 C40 290 44 272 56 270 Z", BONEC, false, 3) + shape("M-36 850 C-40 830 40 830 36 850 C48 880 44 926 20 934 H-20 C-44 926 -48 880 -36 850 Z", BONEC, false, 3));
  if (c > 0.05) b += E(0, 420, 210, 250, "url(#glowO)", 0.01, ' opacity="' + f(c) + '"');
  // وتر أكيلس
  b += shape("M-16 590 C-10 680 -12 780 -26 868 H26 C12 780 10 680 16 590 Z", "#f3ecd9", false, 3.5);
  b += bmus(-1, c, g) + bmus(1, c, g);
  b += tube(AB, 17, ART) + tube(VB, 26, VEIN);
  if (c > 0) b += P_(smooth([[8, 330], [6, 380], [6, 460], [7, 540]]), "#8fabc9", 26 - 9 * c, "") + P_("M" + f(8 - w / 2) + " 330 V540 M" + f(8 + w / 2) + " 330 V540", INK, 3);
  if (o.pool) b += P_(smooth(VB.slice(0, 3)), "#2b4a73", 30 + 8 * o.pool, ' opacity="' + f(o.pool) + '"');
  for (i = 0; i < 16; i++) { var q = along(VB, wrap((o.ph || 0) + i / 16, 0, 1)); b += rbc(q[0] + (hash(i) - 0.5) * 8 * (1 - c * 0.8), q[1], 8, "#8b3a52", i * 40); }
  for (i = 0; i < 12; i++) { q = along(AB, wrap((o.pa || 0) + i / 12, 0, 1)); b += rbc(q[0], q[1], 5.5, "#f0a79b", i * 50); }
  if (o.pool) for (i = 0; i < 14; i++) b += op(o.pool, rbc(12 + (hash(i) - 0.5) * 22, 700 + hash(i + 9) * 190 + Math.sin(t * 2 + i) * 3, 8, "#6d3150", i * 60));
  return s + G(0, -h, 1, b);
}
function pump(t, hz) { var x = t * hz, n = Math.floor(x), q = x - n, c = q < 0.5 ? Math.sin(q * 6.283) : 0; return { c: c, ph: (n + ease(q * 2.2)) }; }
function secbg() { return paper(); }
function upArr(x, y, t, col, n) { var s = ""; for (var i = 0; i < (n || 3); i++) { var p = wrap(t * 0.8 + i / (n || 3), 0, 1); s += op(Math.sin(p * 3.14), P_("M" + (x - 24) + " " + f(y - p * 260 + 22) + " l24 -26 l24 26", col || BLUE, 11)); } return s; }

// ── الشريان من جوه (نفق) ──
// o: ph، n، r نص قطر، pale 0..1 جدار باهت، spark، no 0..1، fast
function tunnel(x, y, r, t, o) {
  o = o || {}; var s = "", i, pale = o.pale || 0, w = o.wall || 1, wob = 1 + 0.018 * Math.sin(t * 5);
  r *= wob;
  s += circle(0, 0, r + 92 * w, mix("#eeb7a2", "#d6c7ba", pale), false, 5) + circle(0, 0, r + 72 * w, mix(ART, "#b09a90", pale), false, 4);
  for (i = 0; i < 48; i++) { var a = i / 48 * 6.283; s += P_("M" + f(Math.cos(a) * (r + 62 * w)) + " " + f(Math.sin(a) * (r + 62 * w)) + " A" + f(r + 50 * w) + " " + f(r + 50 * w) + " 0 0 1 " + f(Math.cos(a + 0.1) * (r + 40 * w)) + " " + f(Math.sin(a + 0.1) * (r + 40 * w)), mix("#8f2b24", "#857168", pale), 2.6 * w); }
  s += circle(0, 0, r + 22 * w, mix("#f2cf87", "#ddd2bb", pale), false, 4);
  for (i = 0; i < 18; i++) { a = i / 18 * 6.283 + 0.1; s += P_("M" + f(Math.cos(a) * r) + " " + f(Math.sin(a) * r) + " L" + f(Math.cos(a) * (r + 22 * w)) + " " + f(Math.sin(a) * (r + 22 * w)), INK, 2.4) + E(Math.cos(a + 0.17) * (r + 11 * w), Math.sin(a + 0.17) * (r + 11 * w), 6 * w, 5 * w, mix("#b5702f", "#93866f", pale), 1.5); }
  var inr = circle(0, 0, r, "#7a1f22", false, 4); [0.82, 0.62, 0.44, 0.28, 0.15].forEach(function (q, j) { inr += '<circle r="' + f(r * q) + '" fill="' + ["#6a1a1e", "#58151a", "#471116", "#360c11", "#22070a"][j] + '" stroke="#8f2b2b" stroke-width="2.4"/>'; });
  if (o.fast) for (i = 0; i < 16; i++) { a = i * 0.3927 + 0.2; var p = wrap(t * 2.2 + hash(i), 0, 1); inr += P_("M" + f(Math.cos(a) * r * p) + " " + f(Math.sin(a) * r * p) + " L" + f(Math.cos(a) * r * (p + 0.2)) + " " + f(Math.sin(a) * r * (p + 0.2)), "#f3a79a", 4, ' opacity=".7"'); }
  var N = o.n || 13, C = []; for (i = 0; i < N; i++) C.push([wrap((o.ph || 0) + i / N, 0, 1), i]); C.sort(function (p, q) { return p[0] - q[0]; });
  C.forEach(function (q) { var z = q[0] * q[0], an = q[1] * 2.4, rr = z * r * 0.86; inr += op(clamp(q[0] * 5), rbc(Math.cos(an) * rr, Math.sin(an) * rr, (3 + z * 27) * r / 170, "#d8483c", an * 57)); });
  s += clipD("M" + f(-r) + " 0 A" + f(r) + " " + f(r) + " 0 1 1 " + f(r) + " 0 A" + f(r) + " " + f(r) + " 0 1 1 " + f(-r) + " 0 Z", inr) + '<circle r="' + f(r) + '" fill="none" stroke="' + INK + '" stroke-width="4"/>';
  if (o.spark) for (i = 0; i < 9; i++) { a = i / 9 * 6.283 + 0.35; p = wrap(t * 1.6 + hash(i * 3), 0, 1); s += op(o.spark * Math.sin(p * 3.14), G(Math.cos(a) * r, Math.sin(a) * r, 1, P_("M-20 -9 L-3 0 L-20 9 M-3 -20 V20", "#ffd23f", 6), a * 57.3)); }
  if (o.no) for (i = 0; i < 14; i++) { a = i / 14 * 6.283; p = wrap(t * 0.45 + hash(i * 5), 0, 1); rr = lerp(r + 10, r + 66, p); s += op(o.no * Math.min(1, Math.sin(p * 3.14) * 2), G(Math.cos(a) * rr, Math.sin(a) * rr, 1, circle(-9, 0, 12, "#46698a", false, 2.4) + circle(10, 0, 13, "#c4532c", false, 2.4) + T("N", -9, 5, 14, "#fff", 800) + T("O", 10, 5, 14, "#fff", 800))); }
  return G(x, y, 1, s);
}
function gauge(x, y, v, s, a, b) { var an = lerp(-2.7, -0.44, clamp(v)); return G(x, y, s, card(-120, -110, 240, 150) + P_("M-80 0 A80 80 0 0 1 -40 -69", "#5b7fa6", 18) + P_("M-34 -72 A80 80 0 0 1 34 -72", "#e3b13e", 18, ' stroke-linecap="butt"') + P_("M40 -69 A80 80 0 0 1 80 0", ORANGE, 18) + P_("M0 0 L" + f(Math.cos(an) * 62) + " " + f(Math.sin(an) * 62), INK, 8) + circle(0, 0, 11, INK, false, 1) + T(a || "بطيء", -84, 30, 21, INK, 800) + T(b || "سريع", 84, 30, 21, INK, 800)); }
function sw(x, y, k, t) { return G(x, y, 1, card(-104, -44, 208, 88) + R(12, -24, 78, 48, mix("#a59c90", OLIVE, k), 4, 24) + circle(lerp(36, 66, k), 0, 19, "#fff", false, 3.5) + T(k > 0.5 ? "شغالة" : "واقفة", -46, 10, 28, k > 0.5 ? OLIVE : ORANGE, 900)); }

// ── جسم واقف من قدام (طوله 950) ──
var BOD = [[0, 128], [24, 128], [52, 150], [104, 172], [126, 250], [134, 350], [146, 450], [150, 505], [146, 552], [126, 560], [118, 505], [112, 440], [102, 350], [88, 262], [80, 340], [72, 400], [90, 480], [94, 570], [70, 695], [74, 770], [42, 890], [60, 930], [36, 946], [14, 932], [16, 885], [14, 780], [18, 700], [10, 570], [0, 530]];
var AF = [[6, 262], [2, 360], [0, 470], [36, 560], [42, 700], [38, 790], [28, 905]], VF = [[40, 905], [52, 790], [54, 700], [48, 560], [14, 470], [14, 360], [16, 280]];
function fl(P) { return P.map(function (q) { return [-q[0], q[1]]; }); }
function hrt(x, y, s, t) { return G(x, y, s * (1 + 0.1 * Math.max(0, Math.sin(t * 7))), shape("M0 30 C-44 0 -38 -34 -14 -34 C-2 -34 2 -24 4 -18 C10 -34 40 -32 38 -4 C36 16 14 26 0 30 Z", ART, false, 4) + P_("M0 -30 q-2 -18 14 -20 M14 -28 q6 -16 20 -12", ART, 9)); }
function bodyX(t, o) {
  var s = shape(closed(mir(BOD)), "#f3dcc8", false, 5) + G(0, 398, 1, face({ t: t, mouth: "flat", look: [0, 0.2] }));
  s += op(0.75, shape("M-14 200 C-60 190 -74 250 -70 320 C-50 330 -26 318 -16 300 Z", "#e9b3aa", false, 3) + shape("M16 200 C60 190 74 250 70 320 C52 330 40 322 34 316 Z", "#e9b3aa", false, 3));
  s += tube(fl(VF), 9, VEIN) + tube(VF, 9, VEIN) + tube(fl(AF), 9, ART) + tube(AF, 9, ART) + hrt(8, 262, 0.95, t);
  s += flow(AF, t, 9, "#ffd9d0", 0.3, 4) + flow(fl(AF), t, 9, "#ffd9d0", 0.3, 4);
  return s + flow(VF, t, 5, "#dbe6f1", 0.12, 4, o.stuck ? 0.24 + 0.02 * Math.sin(t * 5) : 1) + flow(fl(VF), t, 5, "#dbe6f1", 0.12, 4, o.stuck ? 0.24 + 0.02 * Math.sin(t * 5) : 1);
}
// ── العمارة والماتور (تشبيه) ──
function bld(t, lv, on) {
  var s = "", i, H = 760, y0 = 900; s += R(40, 130, 230, 770, "#e2c7a0", 5);
  for (i = 0; i < 5; i++) { var y = 160 + i * 148; s += R(70, y, 92, 92, i === 0 ? "#ffe9ae" : "#a9c3cf", 4, 4) + P_("M116 " + y + " v92 M70 " + (y + 46) + " h92", INK, 3) + P_("M40 " + (y + 124) + " H270", INK, 3); }
  s += R(70, 60, 134, 70, "#dfe7ec", 4.5, 8) + T("آخر دور", 134, 104, 25, INK, 800);
  var top = lerp(900, 112, lv); s += P_("M222 900 V100 H200", INK, 30) + P_("M222 900 V100 H200", "#e9eef1", 23) + P_("M222 900 V" + f(top), "#4a8fc0", 23) + E(222, top, 11, 5 + Math.sin(t * 6), "#9fd0ee", 0.5);
  for (i = 0; i < 6; i++) { var p = wrap(t * 0.4 + i / 6, 0, 1), yy = 890 - p * (890 - top); if (yy > top + 10) s += circle(222 + Math.sin(i * 9) * 5, yy, 4, "#fff", false, 0.8); }
  if (lv > 0.96) for (i = 0; i < 3; i++) { p = wrap(t * 1.4 + i / 3, 0, 1); s += dropS(190, 84 + p * 34, 0.36, "#4a8fc0"); }
  var j = on ? Math.sin(t * 40) * 2 : 0; s += G(222 + j, 912, 1, R(-62, -34, 124, 62, on ? OLIVE : "#9a938a", 5, 10) + circle(-26, -3, 21, "#f4efe0", false, 4) + G(-26, -3, 1, P_("M0 -14 V14 M-14 0 H14", INK, 5), on ? t * 700 : 20) + T("ماتور", 28, 7, 22, "#fff", 800));
  return s;
}
// ══ المشاهد ══
shot(0, CM([320, 500, 1.0], [350, 655, 1.2], 0.7, 2.2), function (u, d, t) { var k = bn(t) * S(u, 0.2, 0.5); return room(t) + sit({ t: t, k: k, lap: 1, look: [0, 0.8] }) + tea(596, 700, t, k * 0.8 + 0.2) + arcs(408, 760, k); });
shot(1, CM([320, 480, 1.18], [330, 560, 1.0], 1.2, 3), function (u, d, t) {
  var k = bn(t) * S(u, 1.6, 2), a = S(u, W(1, 5), W(1, 5) + 0.4);
  return room(t) + sit({ t: t, k: k, lap: 1, look: [a * 0.7, 0.8 + a * 0.4], raise: a, mouth: a > 0.5 ? "o" : "flat", tilt: a * 5 }) + tea(596, 700, t, k * 0.8 + 0.2) + (a > 0.5 ? arcs(408, 760, k) : "") + pbub(200, 270, u - W(1, 5) - 0.3, circle(0, 0, 44, "#f8f2e4", false, 4) + T("؟", 0, 26, 74, ORANGE, 900));
});
// عدسة مكبرة بتمشي على الساق وتبيّن اللي جوه
shot(2, CM([340, 640, 1.15], [408, 830, 1.75], 0, 1.4), function (u, d, t) {
  var k = bn(t), b = S(u, 0.3, 1), x = lerp(620, 408, b), y = lerp(600, 836, b) + Math.sin(t * 2.2) * 14, r = 74, o = { t: t, k: k, lap: 1, look: [0.7, 1], calf: k };
  return room(t) + sit(o) + P_("M" + f(x + 54) + " " + f(y + 54) + " l70 74", INK, 28) + P_("M" + f(x + 56) + " " + f(y + 56) + " l68 72", "#9a6a3e", 18) + clipD("M" + f(x - r) + " " + f(y) + " a" + r + " " + r + " 0 1 0 " + 2 * r + " 0 a" + r + " " + r + " 0 1 0 " + -2 * r + " 0", bg("#dfe7df") + G(x, y, 1.18, G(-x, -y, 1, sit(Object.assign({ xr: 1 }, o))))) + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="15"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + r + '" fill="none" stroke="#d9b45a" stroke-width="8"/>' + P_("M" + f(x - 46) + " " + f(y - 34) + " q14 -22 38 -26", "#fff", 7, ' opacity=".8"');
});
shot(3, function (u, d) { var a = S(u, 0.4, 1.6), b = S(u, W(3, 6), W(3, 6) + 1); return [320, lerp(lerp(440, 512, a), 740, b), lerp(lerp(1.15, 1.0, a), 1.34, b)]; }, function (u, d, t) {
  var b = u > W(3, 6); return secbg() + G(320, 40, 1, bodyX(t, { stuck: 1 })) + (b ? "" : lbl(335, 300, 500, 250, "القلب", ART, S(u, 0.1, 0.6)) + lbl(361, 660, 520, 620, "نازل بسهولة", ART, S(u, W(3, 4), W(3, 4) + 0.6), 26)) + (b ? lbl(372, 800, 462, 700, "طريق الرجوع", BLUE, S(u, W(3, 8), W(3, 8) + 0.6), 23) + pbub(218, 760, u - W(3, 7), circle(0, 0, 34, "#f8f2e4", false, 4) + T("؟", 0, 21, 58, ORANGE, 900)) : "");
});
function legSide(t, o) { return G(450, 96, 0.84, legB(o)); }
shot(4, camPush(320, 522, 1.0, 1.04), function (u, d, t) {
  var q = Math.abs(Math.sin(t * 1.7)), lv = 0.1 + 0.32 * q, k = S(u, W(4, 4), W(4, 4) + 0.4);
  return secbg() + P_("M-600 928 H1240", INK, 5) + bld(t, lv, false) + legSide(t, { t: t, ph: 0.05 * Math.sin(t * 3.4), pa: t * 0.1, grey: 0.7 }) + op(k, G(308, 340, 0.72, bigDown(0, 0, t))) + tag("الجاذبية", 316, 262, u - W(4, 5), ORANGE, 26);
});
function bigDown(x, y, t) { return G(x, y + 14 * Math.sin(t * 5), 1, shape("M-24 -20 H24 V120 H56 L0 190 L-56 120 H-24 Z", ORANGE, false, 5)); }
shot(5, CM([320, 522, 1.02], [452, 460, 1.42], W(5, 6), W(5, 6) + 1), function (u, d, t) {
  var on = S(u, W(5, 3), W(5, 3) + 0.4), P = pump(t, 1.1), lv = lerp(0.2, 1, S(u, W(5, 3), W(5, 3) + 1.5));
  return secbg() + P_("M-600 928 H1240", INK, 5) + bld(t, lv, on > 0.5) + legSide(t, { t: t, c: P.c * on, ph: P.ph * 0.0625 * 2 * on, pa: t * 0.12, grey: 0.7 * (1 - on) }) + lbl(388, 440, 340, 640, "عضلة السمانة", ORANGE, S(u, W(5, 7), W(5, 7) + 0.6), 25);
});
shot(6, camPush(320, 470, 1.18, 1.28), function (u, d, t) {
  var P = pump(t, 1.15); return secbg() + G(320, 60, 1, legB({ t: t, c: P.c, ph: P.ph * 0.125, pa: t * 0.12 })) + op(P.c, P_("M118 460 h62 m-20 -20 l22 20 l-22 20 M522 460 h-62 m20 -20 l-22 20 l22 20", ORANGE, 11)) + upArr(334, 300, t, "#2f5f94") + lbl(330, 640, 480, 720, "الوريد", BLUE, S(u, W(6, 5), W(6, 5) + 0.5)) + tag("عصر!", 150, 380, u - W(6, 4), ORANGE, 32);
});
// صمامات: وريدين جنب بعض
function vtube(x, open, t, ph, back) {
  var s = '<rect x="' + (x - 98) + '" y="-100" width="196" height="1300" fill="#7f9dbd"/>' + R(x - 78, -100, 156, 1300, "#d5e2ee", 4) + P_("M" + (x - 98) + " -100 V1200 M" + (x + 98) + " -100 V1200", INK, 5), i;
  for (i = 0; i < 13; i++) { var p = wrap(ph + i / 13, 0, 1), y = back ? lerp(150, 480, hash(i)) + Math.sin(t * 5 + i) * 6 : 1120 - p * 1200, xx = x + (hash(i + 3) - 0.5) * 84; if (!back) xx = x + (hash(i + 3) - 0.5) * (Math.abs(y - 520) < 90 ? 34 : 92); s += rbc(xx, y, 19, "#9c3a4c", i * 47 + t * 20); }
  if (back) for (i = 0; i < 5; i++) s += rbc(x + (hash(i) - 0.5) * 90, 760 + i * 60, 19, "#9c3a4c", i * 60);
  [-1, 1].forEach(function (e) { var tx = x + e * lerp(3, 46, open), ty = lerp(520, 420, open); s += shape("M" + (x + e * 78) + " 600 C" + (x + e * 74) + " 560 " + f(x + e * lerp(30, 58, open)) + " " + f(ty + 60) + " " + f(tx) + " " + f(ty) + " C" + f(x + e * lerp(16, 52, open)) + " " + f(ty + 10) + " " + (x + e * 74) + " " + f(lerp(500, 470, open)) + " " + (x + e * 78) + " 520 Z", "#f2dca4", false, 5); });
  return s;
}
shot(7, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var r = u - W(7, 4), sh = Math.abs(Math.sin(t * 3.4)) * 0.07;
  return bg("#f0cdbd") + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)"/>' + vtube(172, 0.85 + 0.15 * Math.sin(t * 6), t, t * 0.22) + upArr(172, 380, t, "#2f5f94", 2) + tag("مفتوح للطالع", 172, 880, u - 0.3, OLIVE, 26) + op(S(r, -0.2, 0.2), vtube(468, 0, t, 0, 1) + G(468, 150 + sh * 300, 0.55, bigDown(0, 0, t))) + tag("مقفول للراجع", 468, 880, r - 0.2, ORANGE, 26) + pbub(468, 690, r - 0.5, '<path d="M-24 -24 L24 24 M24 -24 L-24 24" stroke="' + ORANGE + '" stroke-width="15" stroke-linecap="round"/>') + lbl(424, 540, 320, 720, "صمام", BLUE, S(u, W(7, 2), W(7, 2) + 0.5) * (r > -0.2 ? 1 : 0), 28);
});
shot(8, CM([320, 500, 1.0], [330, 640, 1.18], 0.5), function (u, d, t) {
  var p = S(u, 0.2, 2), k = S(u, W(8, 7), W(8, 7) + 0.3); return room(t, { night: p, clock: 2 + p * 6 }) + sit({ t: t, lap: 1, look: [0, 0.8], sleepy: p * 0.7, xr: S(u, 0.3, 0.9), calf: 0, grey: 0.9 * p, sp: 1 - 0.85 * p, pool: 0.6 * p }) + sw(488, 330, 1 - k, t);
});
// الكاحلين والقدمين من قدام
function footF(x, s, t, lv) {
  var a = 52 + 24 * s, b = 84 + 16 * s, out = [[x - 78, -60], [x - 76, 140], [x - 62 - 12 * s, 330], [x - a, 520], [x - a - 6 * s, 640], [x - b, 760], [x - b - 6, 850], [x - 60, 890], [x + 60, 890], [x + b + 6, 850], [x + b, 760], [x + a + 6 * s, 640], [x + a, 520], [x + 62 + 12 * s, 330], [x + 76, 140], [x + 78, -60]], q = shape(smooth(out) + " Z", mix(SK, "#d98a7a", s * 0.7), false, 6);
  var y = lerp(960, 330, lv), wv = ""; for (var i = 0; i <= 10; i++) wv += (i ? " L" : "M") + f(x - 120 + i * 24) + " " + f(y + Math.sin(i * 1.3 + t * 3) * 7); q += clipD(smooth(out) + " Z", op(0.4, blob(wv + " V1000 H" + (x - 120) + " Z", "#48699a")) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return op(lv, rbc(x + (hash(i + x) - 0.5) * 110, lerp(y + 40, 850, hash(i + 4)) + Math.sin(t * 2 + i) * 6, 13, "#7d3350", i * 50)); }).join(""));
  [-62, -34, -6, 22, 54].forEach(function (tx, i) { var big = (x < 320 ? i === 4 : i === 0); q += E(x + (x < 320 ? tx : tx + 6), 878, big ? 23 : 15, big ? 25 : 19, mix(SK, "#d98a7a", s * 0.7), 4) + P_("M" + f(x + tx - 7 + (x < 320 ? 0 : 6)) + " 880 q7 -7 14 0", "#fff", 5); });
  return q + P_("M" + f(x - a + 6) + " 560 q14 10 4 26 M" + f(x + a - 6) + " 560 q-14 10 -4 26", SKD, 5) + (s > 0.3 ? op(s, P_("M" + f(x - 66 - 8 * s) + " 360 q66 22 " + f(132 + 16 * s) + " 0 M" + f(x - 66 - 8 * s) + " 376 q66 22 " + f(132 + 16 * s) + " 0", "#a5604c", 5)) : "");
}
shot(9, camPush(320, 540, 0.98, 1.06), function (u, d, t) {
  var lv = 0.1 + 0.9 * S(u, 0.1, 1.3), s = S(u, W(9, 4), W(9, 6) + 0.3); return room9() + footF(180, s, t, lv) + footF(460, s, t, lv) + [0, 1, 2].map(function (i) { var p = wrap(t * 0.6 + i / 3, 0, 1); return op(Math.sin(p * 3.14), P_("M296 " + f(200 + p * 260) + " l24 26 l24 -26", "#2f5f94", 11)); }).join("") + lbl(196, 700, 320, 610, "دم متجمع", BLUE, S(u, W(9, 1), W(9, 1) + 0.5), 28) + tag("ورم", 320, 150, u - W(9, 6), ORANGE, 38);
});
function room9() { return bg("#cbd6c3") + '<rect x="-900" y="720" width="2440" height="1300" fill="#b98a5e"/>' + E(320, 890, 420, 90, "#e9d9b8", 5); }
shot(10, CM([320, 500, 1.0], [320, 440, 1.1], 1.4), function (u, d, t) {
  var v = 1 - 0.85 * S(u, W(10, 5), W(10, 6) + 0.4), k = S(u, W(10, 7), W(10, 11)); return bg("#f0dccb") + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)"/>' + tunnel(320, 390, 186 - 14 * k, t, { ph: t * 0.09, pale: k }) + gauge(205, 840, 0.08 + 0.7 * v, 1.05) + lbl(490, 500, 468, 780, "جدار الشريان", ART, S(u, W(10, 7), W(10, 7) + 0.4), 27);
});
shot(11, CM([320, 760, 1.35], [320, 520, 0.97], 0.3, 1.6), function (u, d, t) {
  var P = pump(t, 1.5), on = S(u, W(11, 3), W(11, 3) + 0.3); return secbg() + P_("M-600 1008 H1240", INK, 5) + '<rect x="-600" y="1010" width="1840" height="400" fill="#d9c49c"/>' + G(320, 46, 1, legB({ t: t, c: P.c * on, h: 46 * P.c, ph: P.ph * 0.125 * on, pa: t * 0.2, grey: 0.6 * (1 - on) })) + op(1 - P.c * 0.6, P_("M226 900 q-24 26 -8 58 M200 880 q-40 44 -12 92 M414 900 q24 26 8 58 M440 880 q40 44 12 92", ORANGE, 8)) + G(538, 520, 0.82, sw(0, 0, on, t)) + op(on, upArr(334, 330, t, "#2f5f94"));
});
shot(12, camPush(320, 460, 1.02, 1.14), function (u, d, t) {
  var v = S(u, 0.1, 0.9), k = S(u, W(12, 3), W(12, 3) + 0.3); return bg("#f0dccb") + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)"/>' + tunnel(320, 390, 178, t, { ph: t * 0.75, n: 18, fast: 1, spark: k, pale: 0.6 * (1 - v) }) + gauge(205, 840, 0.2 + 0.74 * v + 0.03 * Math.sin(t * 20), 1.05) + tag("احتكاك", 474, 780, u - W(12, 3), ORANGE, 30);
});
shot(13, camPush(320, 470, 1.0, 1.0), function (u, d, t) {
  var k = S(u, W(13, 3), W(13, 3) + 0.5), w = S(u, W(13, 8), W(13, 10)), r = 150 + 46 * w; return bg("#f0dccb") + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatch)"/>' + tunnel(320, 440, r, t, { ph: t * 0.5, n: 16, no: k }) + op(w, '<circle cx="320" cy="440" r="150" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="14 12"/>' + [0, 1, 2, 3].map(function (i) { return G(320, 440, 1, G(204 + 60 + 10 * Math.sin(t * 6), 0, 1, P_("M0 0 H60 m-24 -24 l26 24 l-26 24", INK, 20) + P_("M0 0 H60 m-24 -24 l26 24 l-26 24", OLIVE, 12)), i * 90 + 45); }).join("")) + tag("أكسيد النيتريك NO", 320, 850, u - W(13, 6), BLUE, 34) + tag("الشريان بيوسع", 320, 950, u - W(13, 9), OLIVE, 30);
});
// ١١ شخص من فوق
function topMan(x, y, a, i, t) { var c = ["#d9a43a", "#4f8f86", "#cf6b52", "#6b7fa6", "#8a6a9c", "#7f9a4c"][i % 6], h = ["#2b2320", "#5a3a26", "#3a3430", "#7a4a2a"][i % 4], w = Math.sin(t * 13 + i) * 5; return G(x, y, 0.8, R(-50, -40, 100, 82, "#8a939c", 4, 16) + R(-38, 14, 30, 62, SHORT, 4, 13) + G(0, w * 0.6, 1, R(8, 14, 30, 62, SHORT, 4, 13) + E(23, 82, 13, 16, "#f4efe0", 3.5)) + E(-23, 82, 13, 16, "#f4efe0", 3.5) + shape("M-54 0 C-54 -26 54 -26 54 0 C54 26 30 28 0 28 C-30 28 -54 26 -54 0 Z", c, false, 4.5) + circle(0, -4, 25, h, false, 4.5) + P_("M-10 -14 q10 -10 20 0", "#fff", 3, ' opacity=".35"') + P_("M46 66 q10 10 4 24", ORANGE, 5), a); }
shot(14, camPush(320, 500, 0.95, 1.03), function (u, d, t) {
  var s = bg("#d8dfe0"), i; for (i = -3; i < 12; i++) s += P_("M" + i * 90 + " -200 V1300 M-300 " + (i * 110) + " H1000", "#c4cdcf", 3);
  s += E(320, 500, 285, 390, "#e9d9b8", 4);
  for (i = 0; i < 11; i++) { var a = i / 11 * 6.283 - 1.5708, k = pop(u - 0.1 - i * 0.13); if (k > 0) s += G(320 + Math.cos(a) * 238, 500 + Math.sin(a) * 348, k, topMan(0, 0, a * 57.3 + 90, i, t)); }
  var h = 3 * S(u, W(14, 6), d - 0.2), b = h * 6.283 - 1.5708, c = h / 12 * 6.283 - 1.5708; s += circle(320, 470, 96, "#f8f2e4", false, 6); for (i = 0; i < 12; i++) s += P_("M" + f(320 + Math.cos(i * 0.5236) * 78) + " " + f(470 + Math.sin(i * 0.5236) * 78) + " L" + f(320 + Math.cos(i * 0.5236) * 87) + " " + f(470 + Math.sin(i * 0.5236) * 87), INK, 4);
  if (h > 0.01) s += blob("M320 470 V400 A70 70 0 0 1 " + f(320 + Math.cos(c) * 70) + " " + f(470 + Math.sin(c) * 70) + " Z", "#f0b79d");
  return s + P_("M320 470 L" + f(320 + Math.cos(c) * 46) + " " + f(470 + Math.sin(c) * 46), INK, 8) + P_("M320 470 L" + f(320 + Math.cos(b) * 70) + " " + f(470 + Math.sin(b) * 70), ORANGE, 5) + circle(320, 470, 7, INK, false, 1) + tag(u < W(14, 7) ? "١١ شخص" : "٣ ساعات", 320, 620, u < W(14, 7) ? u - W(14, 4) : u - W(14, 7), INK, 34);
});
var P2 = { shirt: "#6f9c94", shirtD: "#527c75", hair: "#5a3a26", skin: "#e2b08c", short: "#7a6a56", shoe: "#f2f2ee", plain: 1 };
function lab(t) { return bg("#dfe5e4") + '<rect x="-900" y="830" width="2440" height="1200" fill="#b8c2c2"/>' + P_("M-900 830 H1540", INK, 4) + R(150, 420, 340, 300, "#8a939c", 5, 40) + R(136, 650, 368, 70, "#717a84", 5, 20) + P_("M170 720 V900 M470 720 V900", INK, 16) + P_("M170 720 V900 M470 720 V900", "#a8b0b8", 8); }
shot(15, CM([320, 560, 1.0], [320, 660, 1.0], 0.6), function (u, d, t) {
  var cyc = clamp((u - W(15, 6)) / (W(15, 10) - W(15, 6))) * 5, bz = u < W(15, 6) || cyc < 1.05 || u > W(15, 11) ? 1 : 0, k = bn(t) * bz, s = lab(t) + sit(Object.assign({ t: t, k: k, look: [0, 0.3], mouth: "flat" }, P2)) + (bz ? arcs(408, 760, k) : "");
  s += tag("بتتهز", 548, 700, u - W(15, 3), ORANGE, 30) + tag("ثابتة", 92, 700, u - W(15, 13), BLUE, 30);
  if (u > W(15, 6) - 0.2) { s += card(40, 1068, 560, 92); for (var i = 0; i < 5; i++) s += R(56 + (4 - i) * 106, 1084, 100, 60, i === 0 ? (cyc > 0.05 ? ORANGE : "#eee2cb") : (cyc > i ? "#b9c7a0" : "#eee2cb"), 3.5, 8) + T(i === 0 ? "هز" : "راحة", 106 + (4 - i) * 106, 1124, 26, i === 0 && cyc > 0.05 ? "#fff" : INK, 800); }
  return s;
});
shot(16, camPush(320, 522, 1.0, 1.03), function (u, d, t) {
  var g = S(u, W(16, 6), W(16, 9) + 0.3), H = 78, h2 = H * lerp(1, 6.6, g), y = 930; function bar(x, h, c, sp) { var s = R(x - 72, y - h, 144, h, c, 5, 8); for (var i = 0; i < 12; i++) { var yy = y - wrap(t * sp + hash(i), 0, 1) * h; if (h > 40) s += op(0.8, rbc(x + (hash(i + 2) - 0.5) * 104, clampY(yy, y - h + 14, y - 14), 12, "#f2b1a6", i * 40)); } return s; }
  return secbg() + P_("M40 930 H600", INK, 6) + bar(170, H, "#b98f84", 0.1) + bar(460, h2, ART, 0.8) + tunnel(170, 700, 58, t, { ph: t * 0.08, pale: 0.4, wall: 0.42 }) + tunnel(460, y - h2 - 118, 62, t, { ph: t * 0.8, wall: 0.42, fast: 1 }) + T("قاعد ثابت", 170, 980, 32, INK, 800) + T("وقت الهز", 460, 980, 32, ORANGE, 800) + tag("أكتر من ٦ مرات", 190, 500, u - W(16, 7), ORANGE, 32) + tag("قوة سريان الدم", 180, 60, u - 0.2, INK, 28);
});
function clampY(v, a, b) { return Math.max(a, Math.min(b, v)); }
function legCard(y, k, t, o) { return card(26, y, 588, 440) + clipD("M30 " + (y + 4) + " H610 V" + (y + 436) + " H30 Z", G(150, y - 10, 1.05, G(-88, 0, 1, shin(1, k, Object.assign({ t: t }, P2)) + thigh(1, k, P2)))) + P_("M40 " + (y + 411) + " H262", INK, 5); }
shot(17, camPush(320, 515, 0.99, 1.02), function (u, d, t) {
  var a = S(u, W(17, 5), W(17, 5) + 0.6), b = S(u, W(17, 9), W(17, 9) + 0.4), k = bn(t); return secbg() + T("بعد ٣ ساعات", 320, 48, 36, INK, 900) + legCard(76, 0, t, 0) + tunnel(436, 290, 104 - 26 * a, t, { ph: t * 0.08, pale: a, wall: 0.75 }) + tag("ثابتة", 436, 462, u - 0.5, BLUE, 28) + op(S(u, W(17, 6) - 0.3, W(17, 6)), legCard(546, k, t, 0) + arcs(150, 660, k) + tunnel(436, 752, 104 + 5 * Math.sin(t * 5), t, { ph: t * 0.5, wall: 0.75 })) + tag("اتهزت", 436, 930, u - W(17, 8), ORANGE, 28) + pbub(562, 130, u - W(17, 5), circle(0, 0, 34, ORANGE, false, 4) + P_("M0 -16 V14 m-13 -12 l13 14 l13 -14", "#fff", 7)) + G(562, 602, 0.74, check(0, 0, u - W(17, 9)));
});
shot(18, function (u, d) { var a = S(u, 0.8, 1.7), b = S(u, W(18, 5) + 0.3, d - 0.3); return [320, lerp(lerp(420, 300, a), 600, b), lerp(lerp(1.0, 1.65, a), 1.04, b)]; }, function (u, d, t) {
  var a = S(u, W(18, 5) - 0.4, W(18, 5)), n = S(u, W(18, 5) + 0.2, d - 0.9), k = bn(t); return room(t) + sit({ t: t, k: k, brain: a > 0.02 ? a : 0, nerve: a > 0.02 ? 0.02 + 0.98 * n : 0, look: [-0.7, 0], mouth: "flat", xr: a > 0.3 ? n : 0, calf: k * n }) + pbub(320, 150, u - 0.2, a > 0.5 ? "" : circle(0, 0, 50, "#f8f2e4", false, 4) + T("؟", 0, 30, 84, ORANGE, 900)) + arcs(408, 760, k) + lbl(350, 292, 440, 215, "مخك", ORANGE, S(u, W(18, 5), W(18, 5) + 0.4) * (u < W(18, 7) ? 1 : 0), 26);
});
shot(19, CM([320, 430, 1.12], [320, 545, 1.0], 1), function (u, d, t) {
  var b = u > W(19, 7) - 0.1, v = S(u, W(19, 4), W(19, 6) + 0.6), aw = S(u, W(19, 8), W(19, 10)), k = bn(t), s = room(t, { clock: 3 + u * 0.3 }) + sit({ t: t, k: k * (b ? aw : 1), look: [0, b ? 0.1 : 0.5], raise: b ? aw * 0.6 : (1 - v) * 0.8, sleepy: b ? 1.2 * (1 - aw) : 0, mouth: b ? (aw > 0.6 ? "smile" : "flat") : v > 0.7 ? "smile" : "sad", tilt: b ? 9 * (1 - aw) : 0 }) + arcs(408, 760, k);
  if (!b) { for (var i = 0; i < 7; i++) { var p = wrap(t * 0.7 + i / 7, 0, 1), e = i % 2 ? 1 : -1; s += op((1 - v * 0.8) * Math.sin(p * 3.14), circle(320 + e * (70 + p * 90), 330 - p * 90, 14 + p * 24, "#fff", false, 3.5)); } s += gauge(320, 150, 1 - 0.85 * v, 0.95, "هادي", "متوتر"); }
  else s += zzz(400, 260, t, 1 - aw, BLUE) + gauge(320, 150, 0.08 + 0.8 * aw, 0.95, "نعسان", "مركز");
  return s;
});
// ماشي من قدام في الشارع
function walkF(t) {
  var p = t * 4.6, c = Math.sin(p), bob = Math.abs(Math.cos(p)) * 10, s = ""; function lg(d, f_) { var fr = clamp(f_), up = 70 * fr, x = d * 42; var hy = 216 - up * 0.25; return limb("M" + f(x + d * 2) + " " + f(hy - 20) + " L" + f(x) + " " + f(390 - up), 48, SK, 4.5) + shape("M" + (x - 40) + " 30 H" + (x + 40) + " L" + f(x + 39) + " " + f(hy) + " Q" + x + " " + f(hy + 12) + " " + f(x - 39) + " " + f(hy) + " Z", SHORT, false, 5) + P_("M" + f(x - 36) + " " + f(hy - 12) + " q36 12 72 0", "#2f3340", 3) + P_("M" + f(x - 12) + " " + f(hy + 30) + " q12 8 24 0", SKD, 3.5) + shape("M" + f(x - 30) + " " + f(400 - up) + " C" + f(x - 20) + " " + f(372 - up) + " " + f(x + 20) + " " + f(372 - up) + " " + f(x + 30) + " " + f(400 - up) + " C" + f(x + 48) + " " + f(424 - up) + " " + f(x + 40) + " " + f(444 - up + 8 * fr) + " " + f(x) + " " + f(444 - up + 10 * fr) + " C" + f(x - 40) + " " + f(444 - up + 8 * fr) + " " + f(x - 48) + " " + f(424 - up) + " " + f(x - 30) + " " + f(400 - up) + " Z", "#e9ecee", false, 4.5) + P_("M" + f(x - 14) + " " + f(402 - up) + " h28", ORANGE, 5); }
  s += c > 0 ? lg(1, c) + lg(-1, -c) : lg(-1, -c) + lg(1, c);
  s += [-1, 1].map(function (d) { var q = d * c, y = 10 - 60 * clamp(q); return limb("M" + d * 98 + " -190 Q" + d * 142 + " -100 " + f(d * (132 - 20 * clamp(q))) + " " + f(y - 20), 38, HOOD, 4.5) + E(d * (130 - 24 * clamp(q)), y + 4, 18, 21, SK, 4); }).join("");
  s += shape("M-24 -276 L-26 -236 L26 -236 L24 -276 Z", SKD, false, 4) + shape("M-30 -244 C-70 -236 -104 -226 -112 -196 C-112 -120 -92 -40 -90 60 L90 60 C92 -40 112 -120 112 -196 C104 -226 70 -236 30 -244 C18 -226 -18 -226 -30 -244 Z", HOOD, false, 5) + shape("M-34 -246 C-54 -232 -40 -204 0 -196 C40 -204 54 -232 34 -246 C20 -224 -20 -224 -34 -246 Z", HOODD, false, 4) + P_("M-14 -198 v44 M14 -198 v40", "#f4efe0", 4) + P_("M-56 -10 h112", HOODD, 5) + face({ t: t, mouth: "smile", look: [0, 0] });
  return G(0, -bob, 1, s);
}
function street(t) {
  var s = bg("#bcd9dd") + circle(500, 130, 44, "#f0b94a", false, 4) + E(130 + 12 * Math.sin(t * 0.6), 150, 80, 24, "#fff", 0.01) + shape("M-300 470 L-300 200 L130 330 L250 470 Z", "#a9c48c", false, 4) + shape("M940 470 L940 170 L520 320 L400 470 Z", "#93b27a", false, 4) + '<rect x="-900" y="470" width="2440" height="1500" fill="#9db67c"/>' + shape("M282 470 H358 L900 1300 H-260 Z", "#d8c9ab", false, 4);
  for (var i = 0; i < 6; i++) { var p = wrap(t * 0.22 + i / 6, 0, 1), z = p * p; s += P_("M" + f(320 - 38 - 560 * z) + " " + f(470 + 800 * z) + " H" + f(320 + 38 + 560 * z), "#b9a888", 2 + 5 * z); }
  var A = []; for (i = 0; i < 6; i++) A.push(wrap(t * 0.22 + i / 6, 0, 1)); A.sort().forEach(function (p) { var z = p * p, k = 0.14 + 1.5 * z; [-1, 1].forEach(function (e) { s += op(clamp(p * 6), G(320 + e * (90 + 760 * z), 480 + 700 * z, k, R(-14, -150, 28, 150, "#8a5a38", 5) + circle(0, -200, 88, "#6f9a55", false, 6) + circle(-46, -160, 46, "#7ea862", false, 5) + circle(48, -160, 46, "#638c4b", false, 5))); }); }); return s;
}
shot(20, camPush(320, 560, 0.98, 1.05), function (u, d, t) { return street(t) + E(320, 985, 130, 20, "#00000030", 0.01) + G(320, 540, 1, walkF(t)) + tag("قوم اتحرك!", 496, 236, u - W(20, 6), OLIVE, 28); });
// بالليل من فوق السرير، وبعدين الدكتور
shot(21, CM([320, 480, 1.0], [320, 620, 1.12], 0.5, 3.5), function (u, d, t) {
  var tw = Math.sin(t * 9) * 10 * (0.4 + 0.6 * Math.max(0, Math.sin(t * 2.1))), doc = W(21, 8), nm = W(21, 14), s = bg("#39445a") + '<rect x="-900" y="-900" width="2440" height="2900" fill="url(#hatchW)" opacity=".25"/>' + R(80, 60, 480, 960, "#7b5230", 6, 20) + R(100, 100, 440, 905, "#cfd8e2", 5, 26) + R(190, 124, 260, 130, "#f4f2ea", 5, 40);
  s += limb("M288 600 C262 720 " + f(250 + tw) + " 800 " + f(262 + tw) + " 925", 50, SK, 5) + limb("M352 600 C382 720 " + f(392 - tw) + " 790 " + f(372 - tw) + " 915", 50, SK, 5) + E(258 + tw, 950, 24, 34, SK, 5) + E(376 - tw, 942, 24, 34, SK, 5);
  s += [-1, 1].map(function (e) { return limb("M" + (320 + e * 92) + " 330 Q" + (320 + e * 146) + " 430 " + (320 + e * 120) + " 540", 38, "#8fa3bd", 5) + E(320 + e * 118, 560, 19, 23, SK, 4); }).join("");
  s += shape("M250 290 C214 300 214 330 222 400 L228 640 Q275 668 318 640 L322 640 Q365 668 412 640 L418 400 C426 330 426 300 390 290 Z", "#8fa3bd", false, 5) + P_("M320 300 V600", "#6f839e", 4) + G(320, 543, 0.98, face({ t: t, look: [0, 0.6], mouth: "sad", raise: 0.6 }));
  for (var i = 0; i < 8; i++) { var e = i % 2, y = 690 + (i >> 1) * 62, x = (e ? 382 - tw * 0.6 : 258 + tw * 0.6), a = 0.5 + 0.5 * Math.sin(t * 8 + i * 1.8); s += op(a, P_("M" + f(x - 16) + " " + y + " l11 -12 l10 20 l11 -14", "#ffb347", 6)); }
  s += op(S(u, W(21, 7) - 0.1, W(21, 7) + 0.2), G(568, 90, 1, blob("M10 -40 A42 42 0 1 0 40 26 A34 34 0 1 1 10 -40 Z", "#f6e3a1"))) + op((u < doc ? 1 : 0) * S(u, 1.2, 1.6), P_("M210 720 q-40 30 -20 70 M446 720 q40 30 20 70", ORANGE, 7));
  if (u > doc - 0.2) s += op(S(u, doc - 0.2, doc + 0.15), bg("#d5e3e1") + R(60, 180, 160, 210, "#f8f2e4", 5, 6) + P_("M84 230 h112 M84 266 h112 M84 302 h80", BLUE, 6) + R(424, 200, 160, 130, "#f8f2e4", 5, 6) + P_("M440 268 h36 l12 -34 l20 64 l14 -30 h40", ORANGE, 6) + G(320, 800, 1.3, man({ t: t, plain: 1, shirt: "#f7f7f2", shirtD: "#8fb8b0", hair: "#8d8a86", skin: "#e0ae88", look: [0, 0], mouth: "smile" }) + shape("M-30 -244 L0 -150 L30 -244 C18 -226 -18 -226 -30 -244 Z", "#8fb8b0", false, 4) + P_("M0 -150 V0", INK, 3) + P_("M-34 -238 C-44 -170 -20 -150 -14 -128 M34 -238 C44 -170 20 -150 14 -128 M0 -128 V-104", "#3b4654", 7) + circle(0, -92, 14, "#b9c2ca", false, 4) + [-1, 1].map(function (e) { return P_("M" + e * 24 + " -330 m-19 0 a19 16 0 1 0 38 0 a19 16 0 1 0 -38 0", "#3b4654", 5); }).join("") + P_("M-5 -332 h10", "#3b4654", 5)) + R(-60, 735, 760, 60, "#a8784a", 6, 8) + R(-60, 795, 760, 400, "#8a5f38", 6) + G(180, 700, 1, card(-90, -26, 180, 60) + P_("M-70 -4 h110 M-70 14 h80", GREY, 5)) + tag("متلازمة تململ الساقين", 320, 890, u - nm, BLUE, 34));
  return s;
});
// أنبوبتين دم: حديد كفاية وحديد قليل
function vial(x, n, t, low) { var s = G(x, 0, 1, R(-84, 150, 168, 60, low ? ORANGE : OLIVE, 6, 14) + shape("M-70 210 V760 Q-70 840 0 840 Q70 840 70 760 V210 Z", "#f3f4ef", false, 6)); s += clipD("M" + (x - 66) + " 210 V760 Q" + (x - 66) + " 836 " + x + " 836 Q" + (x + 66) + " 836 " + (x + 66) + " 760 V210 Z", blob("M" + (x - 80) + " " + f(300 + Math.sin(t * 2) * 5) + " Q" + x + " " + f(300 - Math.sin(t * 2) * 12) + " " + (x + 80) + " " + f(300 + Math.sin(t * 2 + 1) * 5) + " V900 H" + (x - 80) + " Z", low ? "#d98d80" : "#b3362f")); for (var i = 0; i < n; i++) { var xx = x + (i % 2 ? 28 : -28) + Math.sin(t * 1.4 + i * 2) * 5, yy = (low ? 620 : 372) + i * (low ? 110 : 54) + Math.sin(t * 1.9 + i) * 8; s += circle(xx, yy, 25, "#7c8791", false, 4) + T("Fe", xx, yy + 8, 23, "#fff", 900) + P_("M" + f(xx - 14) + " " + f(yy - 12) + " q6 -8 14 -8", "#fff", 3); } return s + P_("M" + (x - 48) + " 250 V740", "#fff", 9, ' opacity=".6"'); }
shot(22, camPush(320, 500, 0.99, 1.05), function (u, d, t) { var k = S(u, 0.5, 1.1); return bg("#dbe6e4") + '<rect x="-900" y="840" width="2440" height="1200" fill="#b8a07c"/>' + P_("M-900 840 H1540", INK, 5) + E(170, 846, 90, 14, "#00000025", 0.01) + E(470, 846, 90, 14, "#00000025", 0.01) + vial(170, 8, t, false) + vial(470, 2, t, true) + tag("طبيعي", 170, 910, u - 0.2, OLIVE, 32) + tag("نقص الحديد", 470, 910, u - W(22, 5), ORANGE, 32) + op(S(u, W(22, 5), W(22, 5) + 0.3), G(470, 480 + 12 * Math.sin(t * 5), 0.62, shape("M-24 -80 H24 V30 H56 L0 96 L-56 30 H-24 Z", ORANGE, false, 6))); });
