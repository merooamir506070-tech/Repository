// لو كلب أو قطة عضتك: مشهد لكل سطر (0 لـ24)، بستايل السكتش. العالم 640×1045 والكاميرا [x, y, zoom].
// الحوض (sinkHand) رسمة مشتركة للسطور 2–4، وجسم الإنسان بالأعصاب (bodyN) للسطور 8–11 و13. الشخصية: شاب جديد (man) بدل زيزو.
var STILL = {};
var MILK = "#fbfaf2";
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function E(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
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
function hsh(i) { var x = Math.sin(i * 91.7 + 7.3) * 43758.5; return x - Math.floor(x); }
function cal2(x, y, txt, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 34; var w = Math.max(130, txt.length * sz * 0.62 + 30); return G(x, y, k, R(-w / 2, -70, w, 140, BONE, 2.4, 6) + R(-w / 2, -70, w, 36, TERRA, 2.4, 6) + '<circle cx="-30" cy="-70" r="6" fill="' + INK + '"/><circle cx="30" cy="-70" r="6" fill="' + INK + '"/>' + T(txt, 0, 40, sz, INK, 900)); }
function flip(x, inner) { return '<g transform="translate(' + f(2 * x) + ' 0) scale(-1 1)">' + inner + '</g>'; }
// ── ألوان الفيديو ─────────────────────────────────────────
var DRUG = "#e0424b", RED = "#d8483f", PINK = "#f0a0a0", BLOOD = "#b8322c", WATER = "#9fd0ec", WATERD = "#5fa2cc", SOAP = "#f4f8fb", BETA = "#a3561f", COFFEE = "#5a3a22", ONION = "#d9a35a", SOIL = "#8a6a45";
var VIR = "#7a8f3a", VIRD = "#56682a", SHIELD = "#4f86c6", NERVE = "#e0b13a", BRAIN = "#efb2b4", SEPIA = "#e2cfa6", SEPD = "#8a6a3e";
var HAIRM = "#1f1a17", BEARD = "#3a2e28", TEE = "#6f7a3e", DENIM = "#8fb0cf", DENIMD = "#6d8fb0", PANTB = "#cdb48a", PANTBD = "#a99167", SHOE = "#c9463d";
var DOGC = "#c08a52", DOGD = "#8c5e33", CATC = "#e0a35a", CATD = "#b97a36", EPI = "#efbfa2", DERM = "#f6d9c8", FATC = "#f3dc8e";
var FL = 960, WOOD = "#c9925a";   // الأرضية

// ── الشاب الجديد (من الجنب، باصص يمين). الأصل عند رجليه، وطوله حوالي ٤٢٠ ─────
function ik(sx, sy, hx, hy, l1, l2, bend) {
  var dx = hx - sx, dy = hy - sy, dd = Math.min(Math.hypot(dx, dy), l1 + l2 - 1), a = Math.atan2(dy, dx);
  var c = Math.acos(clamp((l1 * l1 + dd * dd - l2 * l2) / (2 * l1 * dd))); var b = a + (bend || 1) * c;
  return [sx + Math.cos(b) * l1, sy + Math.sin(b) * l1, sx + Math.cos(a) * dd, sy + Math.sin(a) * dd];
}
function man(x, y, s, t, o) {
  o = o || {}; var w = o.walk ? t * 6 : 0, sw = o.walk ? 22 : 0, d = "", bob = o.walk ? Math.abs(Math.sin(w)) * -4 : Math.sin(t * 2) * 1.2;
  // الرجلين
  function legD(ph) { var fx = Math.sin(ph) * sw, ky = -95, kx = fx * 0.5 + 8; return "M0 -190 L" + f(kx) + " " + f(ky) + " L" + f(fx) + " -14"; }
  function shoe(ph) { var fx = Math.sin(ph) * sw; return R(fx - 16, -18, 46, 18, SHOE, 2.2, 8) + R(fx - 16, -6, 46, 6, "#f4efe0", 1.4, 3); }
  d += members(legD(w + Math.PI), 26, PANTBD) + shoe(w + Math.PI);
  var back = o.hand2 || [ -10 + Math.sin(w) * 20, -200 ];
  var sh = [-4, -318], ab = ik(sh[0], sh[1], back[0], back[1], 80, 78, -1);
  d += members("M" + f(sh[0]) + " " + f(sh[1]) + " L" + f(ab[0]) + " " + f(ab[1]) + " L" + f(ab[2]) + " " + f(ab[3]), 20, DENIMD) + circle(ab[2], ab[3], 11, SKIN, false, 1.8);
  d += members(legD(w), 26, PANTB) + shoe(w);
  // الجسم: جاكت جينز مفتوح وتحته تيشيرت زيتوني
  d += shape("M-36 -330 C-44 -280 -40 -220 -36 -180 L30 -180 C36 -230 38 -290 28 -334 C10 -346 -20 -344 -36 -330 Z", DENIM, true, 2.4);
  d += shape("M12 -338 C22 -300 24 -230 22 -182 L32 -182 C38 -240 38 -300 28 -336 Z", TEE, false, 1.8);
  d += '<path d="M-30 -230 H24" stroke="' + DENIMD + '" stroke-width="2"/>' + R(-24, -296, 22, 18, DENIMD, 1.4, 3);
  d += R(-36, -192, 68, 14, "#3b3f46", 1.6, 3);
  // الرقبة والراس
  var hd = o.head || 0;
  var hdS = R(-6, -372, 18, 34, SKIN, 2) + circle(8, -398, 34, SKIN, false, 2.4);
  hdS += circle(-6, -396, 8, SKIN, false, 1.8);   // الودن
  hdS += '<path d="M40 -398 L48 -386 L40 -382" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>';
  // دقن خفيفة
  hdS += '<path d="M-2 -384 C2 -364 18 -360 34 -368 C38 -372 40 -376 40 -378 C30 -372 18 -372 10 -380 Z" fill="' + BEARD + '" opacity=".85"/>';
  // شعر كيرلي
  var cu = [[-22, -412], [-10, -426], [6, -432], [22, -428], [34, -418], [-28, -396], [-18, -420]];
  cu.forEach(function (c, i) { hdS += circle(c[0], c[1], 13 + (i % 2) * 2, HAIRM, false, 1.4); });
  // العين والحاجب والبق
  var pain = o.pain || 0;
  hdS += pain > 0.5 ? '<path d="M24 -404 l8 4 l-8 4" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' : circle(28, -402, 3.4, INK, false, 0);
  hdS += '<path d="M20 ' + f(-414 + pain * 4) + ' L36 ' + f(-416 - pain * 2) + '" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
  hdS += pain > 0.5 ? E(32, -372, 7, 9, "#7a2b2b", 1.6) : '<path d="M26 -376 Q32 -372 37 -376" stroke="' + INK + '" stroke-width="2" fill="none"/>';
  d += G(0, 0, 1, hdS, hd);
  // الدراع اللي قدام
  var fr = o.hand || [24 + Math.sin(w + Math.PI) * 20, -200];
  var af = ik(sh[0] + 8, sh[1], fr[0], fr[1], 80, 78, o.bend || -1);
  d += members("M" + f(sh[0] + 8) + " " + f(sh[1]) + " L" + f(af[0]) + " " + f(af[1]) + " L" + f(af[2]) + " " + f(af[3]), 20, DENIM);
  d += circle(af[2], af[3], 11, SKIN, false, 1.8);
  if (o.phone) d += R(af[2] - 6, af[3] - 22, 14, 28, "#2f3a44", 1.6, 3);
  if (o.band) d += R(af[2] - 13, af[3] - 6, 26, 12, "#fbfaf2", 1.6, 4);
  return G(x, y + bob, s, d);
}

// ── الكلب (من الجنب، باصص شمال) ──────────────────────────
function dog(x, y, s, t, o) {
  o = o || {}; var w = o.walk ? t * 8 : 0, wag = Math.sin(t * (o.angry ? 14 : 9)) * 18, d = "", bite = o.bite || 0;
  function legP(x0, ph) { var fx = Math.sin(ph) * (o.walk ? 12 : 0); return members("M" + x0 + " -60 L" + f(x0 + fx) + " -6", 14, DOGC) + E(x0 + fx - 4, -4, 11, 6, DOGD, 1.6); }
  d += legP(50, w + 3) + legP(-50, w);
  d += '<path d="M78 -74 Q' + f(110 + wag * 0.3) + ' ' + f(-120 + wag) + ' ' + f(104 + wag * 0.4) + ' ' + f(-140 + wag) + '" stroke="' + INK + '" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M78 -74 Q' + f(110 + wag * 0.3) + ' ' + f(-120 + wag) + ' ' + f(104 + wag * 0.4) + ' ' + f(-140 + wag) + '" stroke="' + DOGC + '" stroke-width="7" fill="none" stroke-linecap="round"/>';
  d += E(0, -76, 84, 36, DOGC, 2.4) + '<path d="M-60 -70 C-20 -50 30 -50 70 -66" stroke="' + DOGD + '" stroke-width="3" fill="none" opacity=".6"/>';
  d += E(30, -84, 24, 18, DOGD, 0, ' opacity=".55"');
  d += legP(36, w) + legP(-64, w + 3);
  // الراس والبوز
  var hx = -86, hy = -116 + (o.angry ? 6 : Math.sin(t * 3) * 2);
  var hdS = E(0, 0, 34, 30, DOGC, 2.4);
  hdS += '<path d="M-26 -4 L-64 ' + f(2 - bite * 6) + ' L-64 ' + f(12 - bite * 4) + ' L-26 14 Z" fill="' + DOGC + '" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  hdS += '<path d="M-26 16 L-62 ' + f(16 + bite * 16) + ' L-56 ' + f(24 + bite * 18) + ' L-20 24 Z" fill="' + DOGC + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>';
  if (bite > 0.1) { for (var i = 0; i < 3; i++) hdS += '<path d="M' + f(-58 + i * 12) + ' ' + f(12 - bite * 4) + ' l4 8 l4 -8" fill="#fff" stroke="' + INK + '" stroke-width="1.2"/>'; }
  hdS += E(-64, 4 - bite * 6, 7, 6, INK, 0);
  hdS += circle(-14, -8, 4, INK, false, 0) + (o.angry ? '<path d="M-24 -20 L-4 -12" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' : "");
  hdS += '<path d="M8 -24 C24 -30 30 -6 24 18 C16 16 10 0 8 -24 Z" fill="' + DOGD + '" stroke="' + INK + '" stroke-width="2"/>';
  d += G(hx, hy, 1, hdS);
  return G(x, y, s, d);
}

// ── القطة (من الجنب، باصة شمال) ──────────────────────────
function cat(x, y, s, t, o) {
  o = o || {}; var d = "", tw = Math.sin(t * 3) * 14, bite = o.bite || 0;
  d += '<path d="M60 -40 C100 -40 110 -90 ' + f(96 + tw) + ' -130" stroke="' + INK + '" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M60 -40 C100 -40 110 -90 ' + f(96 + tw) + ' -130" stroke="' + CATC + '" stroke-width="8" fill="none" stroke-linecap="round"/>';
  d += members("M40 -40 L44 -4", 12, CATD) + members("M-36 -40 L-40 -4", 12, CATD);
  d += E(0, -52, 66, 30, CATC, 2.4);
  for (var i = 0; i < 4; i++) d += '<path d="M' + (-20 + i * 18) + ' -80 q4 12 0 22" stroke="' + CATD + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  d += members("M30 -40 L28 -4", 12, CATC) + members("M-46 -40 L-50 -4", 12, CATC);
  var hS = circle(0, 0, 30, CATC, false, 2.4);
  hS += '<path d="M-24 -16 L-22 -46 L-4 -26 Z M10 -28 L22 -48 L26 -16 Z" fill="' + CATC + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>';
  hS += '<path d="M-16 -2 l7 -3" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' + circle(-12, -4, 3.6, "#5c8a2a", false, 1.2);
  hS += '<path d="M-30 6 L-46 2 M-30 10 L-46 12" stroke="' + INK + '" stroke-width="1.2"/>';
  if (bite > 0.1) hS += '<path d="M-26 8 Q-18 ' + f(8 + bite * 18) + ' -6 10 Z" fill="#7a2b2b" stroke="' + INK + '" stroke-width="1.6"/><path d="M-22 9 l2 ' + f(6 + bite * 4) + ' l2 -' + f(6 + bite * 4) + ' M-14 10 l2 ' + f(6 + bite * 4) + ' l2 -' + f(6 + bite * 4) + '" fill="#fff" stroke="' + INK + '" stroke-width="1"/>';
  else hS += '<path d="M-26 10 q4 4 8 0" stroke="' + INK + '" stroke-width="1.6" fill="none"/>';
  d += G(-60, -76, 1, hS);
  return G(x, y, s, d);
}

// ── الشارع ─────────────────────────────────────────────────
function street(t) {
  var s = paper() + '<rect x="-600" y="' + FL + '" width="1840" height="600" fill="#d9ccb0"/><path d="M-600 ' + FL + ' H1240" stroke="' + INK + '" stroke-width="3"/>';
  for (var i = -2; i < 8; i++) s += '<path d="M' + (i * 120 - (t * 0) % 120) + ' ' + (FL + 40) + ' h60" stroke="#b9a98a" stroke-width="5"/>';
  s += R(-80, 420, 200, 540, "#e6d8bd", 2.4) + R(-40, 480, 50, 70, "#b9d3e6", 2) + R(40, 480, 50, 70, "#b9d3e6", 2) + R(-40, 600, 50, 70, "#b9d3e6", 2);
  s += R(520, 380, 200, 580, "#e2d3b6", 2.4) + R(550, 440, 50, 70, "#b9d3e6", 2) + R(550, 560, 50, 70, "#b9d3e6", 2);
  s += members("M470 " + FL + " L470 600", 8, GREY) + circle(470, 590, 16, "#f3e3a8", false, 2);
  return s;
}

// ── الإيد من قريب (الدراع جاي من الشمال) ────────────────
function handC(x, y, s, t, o) {
  o = o || {}; var d = "";
  d += shape("M-340 -40 L-60 -46 C-20 -48 10 -40 40 -36 C80 -32 110 -28 130 -20 C150 -14 150 4 130 8 L60 14 C40 30 0 40 -60 40 L-340 46 Z", SKIN, false, 2.6);
  d += '<path d="M-340 -60 L-150 -64 L-150 60 L-340 64 Z" fill="' + DENIM + '" stroke="' + INK + '" stroke-width="2.6"/><rect x="-340" y="-64" width="190" height="128" fill="url(#hatch)"/>';
  for (var i = 0; i < 3; i++) d += '<path d="M' + (60 + i * 22) + ' -30 C' + (90 + i * 22) + ' -34 ' + (130 + i * 10) + ' -26 ' + (146 + i * 4) + ' -14" stroke="' + INK + '" stroke-width="1.4" fill="none" opacity=".5"/>';
  d += '<path d="M10 -40 C30 -70 70 -76 96 -62" stroke="' + INK + '" stroke-width="2.4" fill="' + SKIN + '"/>';
  // الجرح: علامات سنان
  var wk = o.wound == null ? 1 : o.wound;
  if (wk > 0) {
    var wd = "";
    [[-60, -18], [-30, -24], [0, -20], [-56, 18], [-24, 22], [4, 16]].forEach(function (p, i) { wd += E(p[0], p[1], 5 + (o.deep || 0) * 3, 4 + (o.deep || 0) * 2, BLOOD, 1.2); });
    if (o.scratch) wd = '<path d="M-70 -10 L10 -24 M-66 2 L14 -10 M-60 14 L18 4" stroke="' + BLOOD + '" stroke-width="3.4" stroke-linecap="round"/>';
    d += op(wk, wd);
    if (o.red) d += '<ellipse cx="-28" cy="0" rx="' + f(60 + o.red * 30) + '" ry="' + f(40 + o.red * 20) + '" fill="' + RED + '" opacity="' + f(o.red * 0.35) + '"/>';
  }
  if (o.beta) d += '<ellipse cx="-28" cy="0" rx="' + f(80 * o.beta) + '" ry="' + f(46 * o.beta) + '" fill="' + BETA + '" opacity=".55"/>';
  if (o.wet) { for (var j = 0; j < 7; j++) { var p = (t * 0.9 + j / 7) % 1; d += dropS(-120 + j * 40, 50 + p * 120, 0.32, WATER); } }
  return G(x, y, s, d);
}

// ── الرجل من قريب (من الجنب: البنطلون متني لحد الركبة، والسمانة، والقدم عريانة وصوابعها لفوق) ──
function legC(x, y, s, t, o) {
  o = o || {}; var d = "";
  // السمانة والساق
  var calf = "M-190 -44 C-120 -48 -20 -44 70 -34 C84 -32 92 -30 98 -28 L98 30 C80 34 60 40 30 50 C-40 76 -120 84 -190 60 Z";
  d += shape(calf, SKIN, false, 2.6) + '<path d="M-150 66 C-90 74 -30 66 20 52" stroke="#c98a6e" stroke-width="2" fill="none" opacity=".7"/>';
  d += '<path d="M-180 -36 C-100 -40 0 -36 80 -28" stroke="#fff" stroke-width="5" fill="none" opacity=".35" stroke-linecap="round"/>';
  // القدم: الكعب تحت، والصوابع لفوق
  var foot = "M86 -30 C104 -46 118 -92 128 -134 C132 -150 172 -152 178 -132 C184 -96 178 -20 160 30 C150 52 112 56 86 34 Z";
  d += shape(foot, SKIN, false, 2.6);
  for (var i = 0; i < 5; i++) d += E(132 + i * 10, -140 + Math.abs(i - 1) * 3, 7 - i * 0.6, 9 - i * 0.6, SKIN, 1.8);
  d += '<path d="M110 -6 a9 9 0 1 0 0.1 0" stroke="#c98a6e" stroke-width="2" fill="none"/>' + '<path d="M150 -110 C156 -70 156 -20 146 20" stroke="#c98a6e" stroke-width="1.6" fill="none" opacity=".6"/>';
  // البنطلون متني لحد الركبة
  d += '<path d="M-360 -66 L-176 -62 L-170 78 L-360 84 Z" fill="' + PANTB + '" stroke="' + INK + '" stroke-width="2.6"/><rect x="-360" y="-66" width="186" height="150" fill="url(#hatch)" opacity=".5"/>';
  d += R(-204, -70, 40, 154, PANTBD, 2.4, 6) + line(-196, -60, -196, 76, INK, 1.2) + line(-176, -60, -176, 76, INK, 1.2);
  // الجرح: علامات سنان في السمانة (فك فوق وفك تحت)
  var wk = o.wound == null ? 1 : o.wound, cx = 0, cy = 14;
  if (wk > 0) {
    var wd = "", dp = o.deep || 0;
    if (o.scratch) wd = '<path d="M' + (cx - 50) + ' ' + (cy - 14) + ' L' + (cx + 40) + ' ' + (cy - 26) + ' M' + (cx - 46) + ' ' + cy + ' L' + (cx + 44) + ' ' + (cy - 12) + ' M' + (cx - 40) + ' ' + (cy + 14) + ' L' + (cx + 48) + ' ' + (cy + 2) + '" stroke="' + BLOOD + '" stroke-width="3.4" stroke-linecap="round"/>';
    else for (var k = 0; k < 6; k++) { var a = Math.PI + k / 5 * Math.PI; wd += E(cx + Math.cos(a) * 44, cy - 6 + Math.sin(a) * 16, 5 + dp * 3, 4 + dp * 2, BLOOD, 1.2) + E(cx + Math.cos(a) * 40, cy + 10 - Math.sin(a) * 14, 5 + dp * 3, 4 + dp * 2, BLOOD, 1.2); }
    d += op(wk, wd);
    if (o.red) d += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + f(70 + o.red * 30) + '" ry="' + f(40 + o.red * 14) + '" fill="' + RED + '" opacity="' + f(o.red * 0.35) + '"/>';
  }
  if (o.beta) d += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + f(80 * o.beta) + '" ry="' + f(42 * o.beta) + '" fill="' + BETA + '" opacity=".55"/>';
  if (o.wet) { for (var j = 0; j < 7; j++) { var p = (t * 0.9 + j / 7) % 1; d += dropS(-120 + j * 40, 70 + p * 120, 0.32, WATER); } }
  return G(x, y, s, d);
}

// ── الحوض والحنفية (رسمة مشتركة للسطور ٢–٦) ──────────────
var SX = 320, SY = 560;   // مكان الإيد
function sink(t, o) {
  o = o || {}; var s = paper() + R(-600, 760, 1840, 600, "#d8cdb6", 2.6) + '<rect x="-600" y="760" width="1840" height="600" fill="url(#hatch)" opacity=".5"/>';
  for (var i = 0; i < 12; i++) s += R(-560 + i * 120, 120, 120, 120, "#eef0ea", 1.2) + R(-560 + i * 120, 240, 120, 120, "#eef0ea", 1.2);
  s += shape("M60 700 L580 700 L540 900 L100 900 Z", "#eef2f4", true, 2.8) + E(320, 700, 260, 26, "#dfe6ea", 2.8);
  // الحنفية
  s += R(410, 300, 40, 150, "#c3c6ca", 2.6, 6) + '<path d="M430 310 C430 250 340 250 330 300 L330 340" stroke="' + INK + '" stroke-width="28" fill="none" stroke-linecap="round"/><path d="M430 310 C430 250 340 250 330 300 L330 340" stroke="#c3c6ca" stroke-width="22" fill="none" stroke-linecap="round"/>';
  s += R(400, 236, 60, 20, ORANGE, 2.2, 6);
  var on = o.water == null ? 1 : o.water;
  if (on > 0) { for (var k = 0; k < 5; k++) { var xx = 322 + k * 4, ph = (t * 3 + k * 0.3) % 1; s += '<path d="M' + xx + ' 350 L' + xx + ' ' + f(lerp(350, 690, on)) + '" stroke="' + WATER + '" stroke-width="5" opacity=".8" stroke-dasharray="26 10" stroke-dashoffset="' + f(-ph * 72) + '"/>'; } }
  // الصابونة
  s += G(150, 740, 1, E(0, 0, 54, 20, "#f3d9e6", 2.4) + R(-46, -34, 92, 34, "#f6e3ee", 2.4, 14) + T("صابون", 0, -10, 18, INK, 800));
  for (var b = 0; b < 5; b++) { var p = (t * 0.6 + b / 5) % 1; s += circle(150 + Math.sin(b * 2 + t) * 30, 700 - p * 80, 6 + b, SOAP, false, 1.2); }
  return s;
}
function sinkHand(t, o) { return sink(t, o) + legC(SX, SY, 0.95, t, Object.assign({ wet: (o && o.water) == null ? 1 : o.water }, o || {})); }

// ── الفيروس (شكل الرصاصة) ─────────────────────────────────
function virus(x, y, s, rot, t, o) {
  o = o || {}; var br = o.broken || 0, d = "";
  var core = R(-34, -13, 60, 26, VIRD, 2, 3) + '<path d="M26 -13 C46 -13 46 13 26 13" fill="' + VIRD + '" stroke="' + INK + '" stroke-width="2"/>';
  for (var i = 0; i < 6; i++) core += '<path d="M' + (-28 + i * 10) + ' -10 v20" stroke="#cfe08a" stroke-width="2" opacity=".6"/>';
  if (br < 1) {
    var env = '<path d="M-40 -20 L28 -20 C56 -20 56 20 28 20 L-40 20 Z" fill="' + VIR + '" stroke="' + INK + '" stroke-width="2.4" opacity="' + f(1 - br) + '"/>';
    for (var j = 0; j < 9; j++) { var px = -36 + j * 8; env += '<path d="M' + px + ' -20 v-8 M' + px + ' 20 v8" stroke="' + INK + '" stroke-width="2" opacity="' + f(1 - br) + '"/>'; }
    d += env;
  }
  if (br > 0) { for (var k = 0; k < 6; k++) { var a = k / 6 * 6.28, r = 30 + br * 40; d += op(1 - br * 0.6, '<path d="M' + f(Math.cos(a) * r - 8) + ' ' + f(Math.sin(a) * r) + ' q8 -8 16 0" stroke="' + VIR + '" stroke-width="5" fill="none" stroke-linecap="round"/>'); } }
  d += core;
  return G(x, y, s, d, rot + Math.sin(t * 2 + x) * 6);
}
function microbe(x, y, s, t, col) { var d = circle(0, 0, 10, col || "#8fb04a", false, 1.6); for (var i = 0; i < 6; i++) { var a = i / 6 * 6.28 + t; d += line(Math.cos(a) * 10, Math.sin(a) * 10, Math.cos(a) * 15, Math.sin(a) * 15, INK, 1.4); } return G(x + Math.sin(t * 3 + y) * 3, y + Math.cos(t * 2 + x) * 3, s, d); }

// ── قطاع الجرح جوه دايرة الزووم ─────────────────────────
function woundSec(t, o) {
  o = o || {}; var s = '<rect x="-200" y="-200" width="400" height="400" fill="' + FATC + '"/>' + '<rect x="-200" y="-200" width="400" height="200" fill="' + DERM + '"/><rect x="-200" y="-200" width="400" height="60" fill="' + EPI + '"/>';
  s += '<path d="M-200 -140 H200 M-200 0 H200" stroke="' + INK + '" stroke-width="1.6"/>';
  s += '<path d="M-30 -200 L-10 40 L12 -200 Z" fill="' + BLOOD + '" opacity=".85" stroke="' + INK + '" stroke-width="2"/>';
  return s;
}

// ── المستطيل الساعة ─────────────────────────────────────────
function stopwatch(x, y, s, frac, txt, t) { var a = frac * 6.283 - 1.5708, d = circle(0, 0, 80, BONE, false, 3) + R(-14, -108, 28, 22, INK, 0, 4) + '<path d="M0 0 L0 -80 A80 80 0 ' + (frac > 0.5 ? 1 : 0) + ' 1 ' + f(Math.cos(a) * 80) + ' ' + f(Math.sin(a) * 80) + ' Z" fill="' + WATER + '" opacity=".7"/>' + circle(0, 0, 80, "none", false, 3) + line(0, 0, Math.cos(a) * 66, Math.sin(a) * 66, ORANGE, 5) + circle(0, 0, 7, INK, false, 0); return G(x, y, s, d) + (txt ? T(txt, x, y + 80 * s + 44, 34, INK, 900) : ""); }
function bottle(x, y, s, col, txt, rot) { var d = R(-40, -80, 80, 140, col, 2.6, 12) + R(-16, -116, 32, 38, "#f4efe0", 2.4, 4) + R(-30, -40, 60, 54, "#f8f2e4", 1.8, 4) + T(txt, 0, -6, 16, INK, 900); return G(x, y, s, d, rot); }
function jar(x, y, s, rot) { var d = R(-46, -70, 92, 120, COFFEE, 2.6, 14) + R(-50, -88, 100, 24, "#c9a36a", 2.4, 6) + R(-34, -40, 68, 50, "#f2e6cc", 1.8, 4) + T("بن", 0, -6, 24, INK, 900); return G(x, y, s, d, rot); }
function onion(x, y, s, t) { var d = '<path d="M0 -60 C40 -40 52 10 30 40 C14 56 -14 56 -30 40 C-52 10 -40 -40 0 -60 Z" fill="' + ONION + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M0 -58 C16 -30 18 20 0 52 M0 -58 C-16 -30 -18 20 0 52" stroke="#a8742f" stroke-width="2" fill="none"/><path d="M0 -60 L-6 -84 M0 -60 L8 -80" stroke="' + OLIVE + '" stroke-width="4" stroke-linecap="round"/>'; return G(x, y, s, d, Math.sin(t * 2) * 5); }
function syringe(x, y, s, rot, fill, col) { fill = fill == null ? 1 : fill; var d = R(-90, -16, 140, 32, "#f4f8fb", 2.4, 4) + R(-90 + 140 * (1 - fill), -12, 140 * fill, 24, col || "#9fc7e0", 0) + R(-120, -6, 32, 12, "#c3c6ca", 2) + R(-130, -20, 12, 40, "#c3c6ca", 2) + R(50, -8, 16, 16, "#c3c6ca", 2) + line(66, 0, 126, 0, INK, 3); for (var i = 0; i < 5; i++) d += line(-70 + i * 26, -16, -70 + i * 26, -6, INK, 1.4); return G(x, y, s, d, rot); }
function shield(x, y, s, k) { k = pop(k); if (k <= 0) return ""; return G(x, y, k * s, '<path d="M0 -70 L56 -46 C56 10 34 50 0 70 C-34 50 -56 10 -56 -46 Z" fill="' + SHIELD + '" stroke="' + INK + '" stroke-width="3"/><path d="M0 -50 L38 -34 C38 6 22 34 0 50 Z" fill="#fff" opacity=".25"/>' + T("تطعيم", 0, 10, 22, "#fff", 900)); }

// ── جسم الإنسان بالأعصاب (رسمة مشتركة للسطور ٨–١١ و١٣) ──────
var BX = 320, BY = 990;
var P_ARM = [[520, 610], [490, 520], [455, 420], [420, 352], [360, 330], [330, 300], [326, 250], [322, 190]];
var P_LEG = [[372, 960], [366, 820], [358, 690], [344, 590], [330, 470], [326, 380], [324, 300], [322, 190]];
var P_FACE = [[350, 222], [336, 210], [322, 190]];
function bodyN(t, o) {
  o = o || {}; var s = paper();
  var skin = "M320 120 C360 120 380 150 378 190 C376 226 356 246 344 252 L344 276 C380 284 420 296 438 320 C470 360 500 440 520 520 C530 560 536 600 530 626 L510 630 C500 590 486 540 466 480 C452 440 436 400 420 380 C420 460 410 520 404 560 C396 640 392 760 388 960 L344 960 C344 800 336 690 322 620 C308 690 300 800 300 960 L256 960 C252 760 248 640 240 560 C234 520 224 460 224 380 C208 400 192 440 178 480 C158 540 144 590 134 630 L114 626 C108 600 114 560 124 520 C144 440 174 360 206 320 C224 296 264 284 300 276 L300 252 C288 246 268 226 266 190 C264 150 284 120 320 120 Z";
  s += shape(skin, "#f2d2bc", false, 2.6) + '<path d="' + skin + '" fill="url(#hatch)" opacity=".5"/>';
  // المخ
  s += E(322, 172, 40, 30, o.brainRed ? lerp(0, 1, o.brainRed) > 0.5 ? "#e06a6a" : BRAIN : BRAIN, 2.2);
  s += '<path d="M296 166 q10 -10 20 0 q10 10 20 0 q10 -10 18 2 M298 182 q12 8 24 -2 q12 -8 22 4" stroke="#c98088" stroke-width="2" fill="none"/>';
  if (o.brainRed) s += '<ellipse cx="322" cy="172" rx="' + f(50 + 10 * Math.sin(t * 6)) + '" ry="' + f(40 + 8 * Math.sin(t * 6)) + '" fill="' + RED + '" opacity="' + f(o.brainRed * 0.35) + '"/>';
  // الأعصاب
  var nv = '<path d="M322 200 L322 560 M322 560 L280 960 M322 560 L366 960 M322 300 L420 352 L490 520 L520 610 M322 300 L224 352 L154 520 L124 610 M322 196 L350 222 M322 196 L294 222" stroke="' + NERVE + '" stroke-width="5" fill="none" stroke-linecap="round" opacity=".95"/>';
  for (var i = 0; i < 14; i++) nv += circle(322, 210 + i * 25, 3.6, NERVE, false, 1);
  s += op(o.nerve == null ? 1 : o.nerve, nv);
  return s;
}
function travel(P, p, t, r) { var q = along(P, p); return '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + f((r || 14) + Math.sin(t * 8) * 2) + '" fill="' + RED + '" opacity=".35"/>' + virus(q[0], q[1], 0.42, 0, t); }
function trail(P, p, col, w) { var pts = [], n = 30; for (var i = 0; i <= n; i++) pts.push(along(P, p * i / n)); return '<path d="' + poly(pts) + '" stroke="' + (col || RED) + '" stroke-width="' + (w || 8) + '" fill="none" stroke-linecap="round" opacity=".8"/>'; }

// ── كرة أرضية بنقط ───────────────────────────────────────
function globeDots(x, y, r, t, k) { var s = globe(x, y, r, t); var n = Math.round(k * 40); for (var i = 0; i < n; i++) { var a = hsh(i) * 6.283, rr = Math.sqrt(hsh(i + 50)) * r * 0.85; s += circle(x + Math.cos(a) * rr, y + Math.sin(a) * rr, 5, RED, false, 1); } return s; }

// ── المستشفى ───────────────────────────────────────────────
function hospital(x, y, t) {
  var s = R(x - 220, y - 420, 440, 420, "#efe7d6", 2.8) + '<rect x="' + (x - 220) + '" y="' + (y - 420) + '" width="440" height="420" fill="url(#hatch)" opacity=".4"/>';
  for (var r = 0; r < 3; r++) for (var c = 0; c < 4; c++) if (!(r === 2 && (c === 1 || c === 2))) s += R(x - 190 + c * 100, y - 360 + r * 110, 60, 70, "#b9d3e6", 2);
  s += R(x - 60, y - 140, 120, 140, "#8fb0cf", 2.6) + line(x, y - 140, x, y, INK, 2);
  s += R(x - 180, y - 500, 360, 70, "#fbfaf2", 2.6, 8) + T("مستشفى حميات", x, y - 452, 34, INK, 900);
  var gl = 0.6 + 0.4 * Math.sin(t * 5);
  s += G(x, y - 560, 1, R(-30, -10, 60, 20, RED, 2, 3) + R(-10, -30, 20, 60, RED, 2, 3)) + '<circle cx="' + x + '" cy="' + (y - 560) + '" r="48" fill="' + RED + '" opacity="' + f(gl * 0.18) + '"/>';
  return s;
}

// ── الدراع من الجنب (للحقن) ───────────────────────────────
function upperArm(t, o) {
  o = o || {}; var s = paper();
  s += shape("M140 200 C240 150 400 150 480 220 C520 260 520 330 500 380 L470 900 L230 900 L190 420 C150 360 110 260 140 200 Z", "#f2d2bc", true, 2.8);
  s += '<path d="M150 210 C130 150 160 120 230 110 L420 110 C500 120 520 170 500 240" fill="' + TEE + '" stroke="' + INK + '" stroke-width="2.6"/>';
  return s;
}
function dots5(x, y, n, k, col) { var s = ""; for (var i = 0; i < n; i++) { var kk = clamp(k * n - i); if (kk > 0) s += pbub(x + (i % 3) * 50 - 50, y + Math.floor(i / 3) * 50, kk, circle(0, 0, 10, col || BLOOD, false, 1.6)); } return s; }

// ── البطن (للأسطورة) ──────────────────────────────────────
function belly(t) { var s = paper() + shape("M120 200 C120 140 520 140 520 200 L540 900 L100 900 Z", "#f2d2bc", true, 2.8) + E(320, 600, 10, 14, "#d9a184", 2); return s; }

// ── كارت التطعيم ────────────────────────────────────────────
function vacCard(x, y, k, rows, stampK) { k = pop(k); if (k <= 0) return ""; var d = card(-200, -170, 400, 340, "#fbfaf2") + R(-200, -170, 400, 60, SHIELD, 2.6, 14) + T("كارت التطعيم", 0, -128, 30, "#fff", 900); rows.forEach(function (r, i) { d += line(-170, -70 + i * 70 + 24, 170, -70 + i * 70 + 24, PUTTY, 2) + T(r, 150, -70 + i * 70 + 10, 28, INK, 800, "end"); }); if (stampK > 0) d += pbub(-90, 70, stampK, '<circle r="44" fill="none" stroke="' + ORANGE + '" stroke-width="5"/>' + T("؟", 0, 16, 50, ORANGE, 900)); return G(x, y, k, d); }

// ── أرضية الإطار القديم (سيبيا) ──────────────────────────
function sepiaBg(t) { var s = '<rect x="-600" y="-600" width="1840" height="2200" fill="' + SEPIA + '"/><rect x="-600" y="-600" width="1840" height="2200" fill="url(#hatch)" opacity=".5"/>'; s += R(30, 140, 580, 860, "none", 6, 4) + R(44, 154, 552, 832, "none", 2, 2); return s; }
function boy(x, y, s, t, o) { o = o || {}; var d = members("M-10 -100 L-14 -6 M10 -100 L14 -6", 16, "#6b5a44") + shape("M-26 -190 L26 -190 L30 -96 L-30 -96 Z", "#c9b48a", true, 2.2) + circle(0, -222, 28, "#e8c9a6", false, 2.2) + '<path d="M-28 -230 C-24 -260 24 -262 28 -230 C16 -240 -16 -240 -28 -230 Z" fill="#5a4630" stroke="' + INK + '" stroke-width="1.8"/>' + (o.pain ? '<path d="M4 -230 l8 4 l-8 4" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' + E(16, -208, 5, 7, "#7a2b2b", 1.4) + members("M20 -180 L44 -236", 12, "#c9b48a") + circle(46, -240, 9, "#e8c9a6", false, 1.6) + members("M-20 -180 L-40 -236", 12, "#c9b48a") + circle(-42, -240, 9, "#e8c9a6", false, 1.6) : circle(10, -224, 3, INK, false, 0) + members("M20 -180 L40 -130", 12, "#c9b48a") + circle(40, -128, 9, "#e8c9a6", false, 1.6) + (o.band ? R(28, -140, 26, 18, "#fbfaf2", 1.6, 4) : "") + members("M-20 -180 L-34 -120", 12, "#c9b48a")); return G(x, y + Math.sin(t * 2) * 1.5, s, d); }
function scientist(x, y, s, t) { var d = members("M-12 -170 L-14 -6 M12 -170 L14 -6", 22, "#3b3530") + shape("M-40 -320 L40 -320 L46 -150 L-46 -150 Z", "#f4efe0", true, 2.4) + R(-8, -340, 16, 24, "#e8c9a6", 2) + circle(0, -372, 34, "#e8c9a6", false, 2.4) + '<path d="M-30 -360 C-30 -330 30 -330 30 -360 C30 -330 20 -300 0 -296 C-20 -300 -30 -330 -30 -360 Z" fill="#8a8070" stroke="' + INK + '" stroke-width="1.8"/>' + '<path d="M-34 -380 C-30 -410 30 -412 34 -380" fill="none" stroke="#8a8070" stroke-width="8"/>' + circle(-12, -378, 3, INK, false, 0) + circle(12, -378, 3, INK, false, 0) + members("M30 -300 L70 -240 L110 -250", 16, "#f4efe0"); return G(x, y + Math.sin(t * 2) * 1.2, s, d); }
function doorman(x, y, s, t) { var d = members("M-12 -170 L-14 -6 M12 -170 L14 -6", 22, "#3b3530") + shape("M-40 -320 L40 -320 L44 -160 L-44 -160 Z", "#4a4a5e", true, 2.4) + R(-44, -170, 88, 12, "#2a2622", 1.6, 2); for (var i = 0; i < 4; i++) d += circle(0, -300 + i * 34, 4, "#d4a537", false, 1); d += R(-8, -340, 16, 24, "#e8c9a6", 2) + circle(0, -372, 32, "#e8c9a6", false, 2.4) + '<path d="M-14 -352 C-6 -346 6 -346 14 -352" stroke="#5a4630" stroke-width="6" fill="none" stroke-linecap="round"/>' + R(-36, -416, 72, 26, "#4a4a5e", 2.2, 4) + R(-44, -396, 88, 8, "#2a2622", 1.6, 2) + circle(-12, -376, 3, INK, false, 0) + circle(12, -376, 3, INK, false, 0) + members("M-36 -300 L-44 -200", 14, "#4a4a5e") + members("M36 -300 L50 -230 L20 -200", 14, "#4a4a5e"); return G(x, y + Math.sin(t * 2) * 1.2, s, d); }
function flask(x, y, s, col, t) { var d = '<path d="M-14 -70 L-14 -30 L-50 40 C-56 52 -48 60 -36 60 L36 60 C48 60 56 52 50 40 L14 -30 L14 -70 Z" fill="#eef2f4" stroke="' + INK + '" stroke-width="2.4"/><path d="M-40 30 L40 30 L50 40 C56 52 48 60 36 60 L-36 60 C-48 60 -56 52 -50 40 Z" fill="' + col + '" opacity=".8"/>'; for (var i = 0; i < 3; i++) { var p = (t * 0.7 + i / 3) % 1; d += circle(-8 + i * 8, 40 - p * 90, 4, "#fff", false, 1); } return G(x, y, s, d); }

// ═══════════════════ المشاهد ═══════════════════
// 0: الشاب ماشي بيتكلم في الموبايل، والكلب بيعض إيده
shot(0, camMove([300, 700, 1.0], [300, 740, 1.15]), function (u, d, t) {
  var bk = clamp((u - 0.9) / 0.3), s = street(t);
  var mx = lerp(150, 220, clamp(u / 0.9));
  // قبل العضة: ماشي بيتكلم في الموبايل. بعدها: إيديه لفوق ووشه بيتوجع، والموبايل بيقع
  var sh = bk > 0 ? Math.sin(t * 40) * 3 * bk : 0;
  s += man(mx + sh, FL, 1.0, t, bk > 0 ? { pain: 1, hand: [30, -160 + Math.sin(t * 9) * 6], hand2: [-80, -430 + Math.cos(t * 9) * 10] } : { walk: 1, hand2: [-14, -380] });
  if (bk <= 0) s += R(mx - 22, FL - 420, 16, 32, "#2f3a44", 1.6, 3);
  else { var fk = clamp((u - 0.9) / 0.6); s += G(mx - 40 - fk * 60, lerp(FL - 420, FL - 14, fk * fk), 1, R(-8, -16, 16, 32, "#2f3a44", 1.6, 3), fk * 260); }
  // الكلب: بييجي جري وبعدين بيعض رجله ومش سايبها (بيهز راسه)
  var dx = bk > 0 ? mx + 158 + Math.sin(t * 22) * 4 : lerp(560, mx + 200, clamp(u / 0.9));
  s += dog(dx, FL, 1.0, t, { walk: bk <= 0, angry: 1, bite: bk > 0 ? 0.25 : 0.6 });
  if (bk > 0) {
    var bx = mx + 10, by = FL - 112;
    for (var i = 0; i < 8; i++) { var a = i / 8 * 6.283 + t * 2, r1 = 34 + Math.sin(t * 12 + i) * 4; s += op(bk, line(bx + Math.cos(a) * r1, by + Math.sin(a) * r1, bx + Math.cos(a) * (r1 + 22), by + Math.sin(a) * (r1 + 22), RED, 4)); }
    s += G(bx - 60, by - 70, pop(bk), '<path d="M0 -40 L-12 -4 L6 -4 L-6 34 L20 -10 L2 -10 L14 -40 Z" fill="#f3c63c" stroke="' + INK + '" stroke-width="2.4"/>');
    for (var j = 0; j < 3; j++) { var p = (t * 1.4 + j / 3) % 1; s += op(1 - p, dropS(mx + 60 + j * 14, FL - 440 + j * 18 + p * 50, 0.3, WATER)); }
    s += bubble("آآآه!", mx + 140, FL - 520, (u - 1.0) / 0.3, 34);
  }
  s += stopwatch(500, 330, 0.62, clamp((u - 1.8) / 1.4), "", t);
  return s + tag("أول دقيقة؟", 500, 210, (u - 2.0) / 0.4, ORANGE, 28);
});
// 1: بن وبصلة جنب الجرح: بيفيدوا ولا بيضروا؟
shot(1, camMove([320, 560, 1.0], [320, 580, 1.08]), function (u, d, t) {
  var s = paper() + legC(320, 760, 0.9, t, {});
  s += jar(170, 380, 1.1, Math.sin(t * 2) * 4) + onion(470, 390, 1.2, t);
  s += tag("بيفيدوا؟", 170, 210, (u - 1.6) / 0.4, OLIVE, 30) + tag("ولا بيضروا؟", 470, 210, (u - 2.4) / 0.4, ORANGE, 30);
  return s + qMark(320, 300, (u - 0.6) / 0.4, t, 0.7);
});
// 2: الحنفية: مية جارية وصابون
shot(2, camMove([320, 520, 1.0], [320, 560, 1.12]), function (u, d, t) {
  var w = clamp((u - 0.4) / 0.6);
  var s = sinkHand(t, { water: w });
  return s + label(330, 440, 250, 330, "مية جارية", BLUE, ease((u - 1.4) / 0.5), 24) + label(150, 720, 120, 620, "صابون", OLIVE, ease((u - 2.3) / 0.5), 24);
});
// 3: ربع ساعة، حتى لو خربوش
shot(3, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var m = counter(u, 0.2, 2.2, 0, 15);
  var s = sinkHand(t, { scratch: u > 1.9 ? 1 : 0 });
  s += stopwatch(150, 250, 0.7, m / 60, ar(m) + " دقيقة", t);
  return s + tag("حتى لو خربوش", 470, 150, (u - 2.0) / 0.4, ORANGE, 28);
});
// 4: زووم جوه الجرح: الصابون بيكسر غلاف الفيروس
shot(4, camMove([320, 520, 1.0], [320, 520, 1.04]), function (u, d, t) {
  var s = sinkHand(t, {});
  var br = clamp((u - 1.6) / 1.4), out = clamp((u - 3.4) / 1.2);
  var inner = woundSec(t);
  [[-10, -40], [10, -90], [-14, 10]].forEach(function (p, i) { inner += virus(p[0] + out * (60 + i * 30) * (i % 2 ? 1 : -1), p[1] - out * 140, 0.9, 90, t, { broken: br }); });
  for (var b = 0; b < 8; b++) { var a = b / 8 * 6.283 + t * 0.6, r = lerp(150, 60, clamp((u - 0.8) / 1.0)); inner += circle(Math.cos(a) * r, -50 + Math.sin(a) * r, 14, SOAP, false, 1.4); }
  s += line(SX - 20, SY + 10, 420, 490, INK, 1.4) + inset(430, 300, 190, inner, (u - 0.2) / 0.4);
  return s + label(430, 260, 140, 130, "الغلاف الدهني", ORANGE, ease((u - 1.0) / 0.5), 22);
});
// 5: بيتادين، والجرح يفضل مفتوح
shot(5, camMove([320, 560, 1.0], [320, 580, 1.1]), function (u, d, t) {
  var pk = clamp((u - 0.3) / 1.2);
  var s = paper() + legC(320, 700, 1.0, t, { beta: pk });
  s += bottle(lerp(500, 360, ease(u / 0.6)), 420, 1.0, BETA, "بيتادين", lerp(0, -120, ease((u - 0.3) / 0.5)));
  if (pk > 0 && pk < 1) for (var i = 0; i < 3; i++) { var p = (t * 2 + i / 3) % 1; s += dropS(300, 520 + p * 140, 0.35, BETA); }
  var bd = clamp((u - 2.4) / 0.5);
  s += op(bd, R(150, 640, 300, 40, "#fbfaf2", 2.4, 6) + '<rect x="150" y="640" width="300" height="40" fill="url(#hatch)"/>') + crossMark(300, 660, 1, (u - 2.9) / 0.3);
  return s + tag("مفتوح", 300, 880, (u - 3.3) / 0.4, OLIVE, 32);
});
// 6: بن وبصل وتراب = ميكروبات أكتر ← ممنوع
shot(6, camMove([320, 560, 1.0], [320, 560, 1.08]), function (u, d, t) {
  var s = paper() + legC(320, 720, 1.0, t, { red: clamp((u - 2.0) / 2) });
  var k = ease((u - 0.2) / 1.2);
  s += G(lerp(140, 230, k), lerp(330, 600, k), 0.7, jar(0, 0, 1, 40)) + onion(lerp(320, 300, k), lerp(300, 600, k), 0.8, t) + G(lerp(500, 380, k), lerp(330, 620, k), 1, E(0, 0, 50, 24, SOIL, 2.4));
  var n = Math.round(clamp((u - 1.4) / 2.4) * 14);
  for (var i = 0; i < n; i++) s += microbe(200 + hsh(i) * 220, 650 + hsh(i + 9) * 120, 1.1, t, i % 3 ? "#8fb04a" : "#c98a3a");
  s += crossMark(320, 600, 3.2, (u - 4.4) / 0.4);
  return s + tag("ممنوعين خالص", 320, 300, (u - 4.6) / 0.4, ORANGE, 34);
});
// 7: ليه الخوف؟ فيروس السعار
shot(7, camMove([320, 520, 1.15], [320, 520, 1.0]), function (u, d, t) {
  var s = dark("#2d2a26") + '<circle cx="320" cy="520" r="' + f(260 + 10 * Math.sin(t * 2)) + '" fill="url(#glowO)" opacity=".25"/>';
  s += virus(320, 500, lerp(1.6, 4, ease((u - 1.0) / 0.8)), -10, t);
  s += op(1 - clamp((u - 1.0) / 0.4), qMark(320, 500, u / 0.3, t, 1));
  return s + tag("السعار", 320, 830, (u - 2.0) / 0.4, ORANGE, 46, "#f8f2e4");
});
// 8: الفيروس بيمشي في الأعصاب من الإيد للمخ
shot(8, camMove([380, 450, 1.25], [330, 360, 1.1]), function (u, d, t) {
  var p = clamp((u - 1.6) / (d - 2.0));
  var s = bodyN(t, { nerve: clamp((u - 0.8) / 0.6) });
  s += op(1 - clamp((u - 0.8) / 0.4), crossMark(200, 520, 0.8, u / 0.3) + T("مش في الدم", 200, 640, 26, ORANGE, 900));
  s += trail(P_ARM, p) + travel(P_ARM, p, t);
  return s + label(470, 460, 400, 470, "عصب", NERVE, ease((u - 1.0) / 0.4), 22) + label(345, 160, 470, 120, "المخ", ORANGE, ease((u - 4.0) / 0.4), 24);
});
// 9: الوش أقرب للمخ من الرجل
shot(9, camMove([320, 560, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var s = bodyN(t, {});
  var p1 = clamp((u - 0.6) / 2.4), p2 = clamp((u - 0.6) / 0.6);
  s += trail(P_LEG, p1) + travel(P_LEG, p1, t) + trail(P_FACE, p2, ORANGE) + travel(P_FACE, p2, t, 10);
  s += tag("قصير", 470, 200, (u - 2.6) / 0.4, ORANGE, 28) + tag("طويل", 470, 760, (u - 3.0) / 0.4, BLUE, 28);
  return s;
});
// 10: الرحلة: من أسبوع لسنة، والغالب ٢–٣ شهور
shot(10, camMove([320, 520, 1.0], [320, 520, 1.04]), function (u, d, t) {
  var p = clamp(u / d) * 0.9;
  var s = bodyN(t, {}) + trail(P_ARM, p) + travel(P_ARM, p, t);
  var lab = u < 1.2 ? "أسبوع" : u < 2.2 ? "سنة" : "٢–٣ شهور";
  s += cal2(150, 330, lab, (u - 0.2) / 0.3, 34);
  return s;
});
// 11: لو الأعراض ظهرت: المخ أحمر، ١٠٠٪
shot(11, camMove([320, 380, 1.4], [322, 260, 1.7]), function (u, d, t) {
  var s = bodyN(t, { brainRed: clamp((u - 0.6) / 1.0) }) + trail(P_ARM, 1);
  for (var i = 0; i < 6; i++) s += virus(300 + hsh(i) * 50, 160 + hsh(i + 3) * 30, 0.25, hsh(i) * 180, t);
  return s + nb("١٠٠٪", 320, 360, (u - 2.0) / 0.4, 34);
});
// 12: ٥٩ ألف كل سنة، وأغلبهم من عضة كلب
shot(12, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper() + globeDots(320, 460, 190, t, clamp((u - 0.3) / 2.2));
  var n = counter(u, 0.3, 2.4, 0, 59);
  s += nb(ar(n) + " ألف", 320, 760, (u - 0.2) / 0.3, 34) + T("كل سنة", 320, 830, 30, INK, 800);
  return s + dog(520, 990, 0.7, t, { angry: 1 }) + tag("أغلبهم من كلب", 220, 960, (u - 3.0) / 0.4, ORANGE, 26);
});
// 13: التطعيم بدري = درع بيوقف الفيروس
shot(13, camMove([380, 440, 1.2], [370, 430, 1.25]), function (u, d, t) {
  var p = Math.min(clamp((u - 0.2) / 2.2), 0.45);
  var s = bodyN(t, {}) + trail(P_ARM, p) + travel(P_ARM, p, t);
  s += shield(440, 380, 0.9, (u - 1.4) / 0.4);
  return s + check(330, 170, (u - 3.0) / 0.4) + tag("بدري", 200, 300, (u - 1.8) / 0.4, OLIVE, 30);
});
// 14: مستشفى حميات في نفس اليوم، ببلاش
shot(14, camMove([330, 590, 0.95], [330, 600, 0.98]), function (u, d, t) {
  var s = paper() + '<rect x="-600" y="' + FL + '" width="1840" height="600" fill="#d9ccb0"/><path d="M-600 ' + FL + ' H1240" stroke="' + INK + '" stroke-width="3"/>';
  s += G(345, FL, 1.15, hospital(0, 0, t));
  var mx = lerp(-20, 300, clamp(u / 4.5));
  s += man(mx, FL, 0.5, t, { walk: u < 4.5, pain: 0 });
  s += stopwatch(90, 250, 0.5, 0.2 + t * 0.02 % 1, "", t) + tag("نفس اليوم", 110, 370, (u - 2.6) / 0.4, ORANGE, 24);
  return s + tag("غالباً ببلاش", 500, 860, (u - 5.2) / 0.4, OLIVE, 26);
});
// 15: أسطورة ٢١ حقنة في البطن
shot(15, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = belly(t), n = Math.round(clamp(u / 1.6) * 21);
  for (var i = 0; i < n; i++) s += circle(180 + (i % 7) * 46, 440 + Math.floor(i / 7) * 70 + (i % 2) * 14, 8, BLOOD, false, 1.4);
  s += nb(ar(n) + " حقنة", 320, 330, 1, 30) + crossMark(320, 540, 3, (u - 1.8) / 0.3);
  return s + tag("لقاح قديم", 320, 820, (u - 2.2) / 0.4, ORANGE, 32);
});
// 16: دلوقتي ٤ أو ٥ حقن في الدراع على شهر
shot(16, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = upperArm(t), k = clamp((u - 0.4) / 1.6);
  s += dots5(330, 300, 5, k, BLOOD);
  s += syringe(lerp(560, 470, ease((u - 0.2) / 0.5)), 330, 0.9, 180, 1 - k);
  var days = ["٠", "٣", "٧", "١٤", "٢٨"], dk = Math.floor(clamp((u - 1.0) / 2.6) * 5);
  for (var i = 0; i < 5; i++) s += cal2(110 + i * 105, 720, days[i], (u - 1.0 - i * 0.5) / 0.3, 30);
  return s + tag("على حوالي شهر", 320, 900, (u - 3.6) / 0.4, OLIVE, 30);
});
// 17: عضة عميقة: مصل جاهز حوالين الجرح
shot(17, camMove([320, 600, 1.0], [320, 620, 1.12]), function (u, d, t) {
  var s = paper() + legC(320, 700, 1.1, t, { deep: 1 });
  var rk = clamp((u - 1.8) / 1.6);
  for (var i = 0; i < 3; i++) s += '<ellipse cx="290" cy="700" rx="' + f(40 + rk * 60 + i * 26) + '" ry="' + f(30 + rk * 40 + i * 18) + '" fill="none" stroke="' + SHIELD + '" stroke-width="4" opacity="' + f(rk * (1 - i * 0.25)) + '" stroke-dasharray="10 8"/>';
  s += syringe(lerp(520, 420, ease((u - 1.2) / 0.6)), 560, 1.0, 140, 1 - rk, SHIELD);
  return s + tag("عميقة؟", 170, 420, (u - 0.4) / 0.4, ORANGE, 30) + tag("مصل جاهز", 450, 380, (u - 2.4) / 0.4, BLUE, 30);
});
// 18: سنان القطة زي الإبر، والميكروبات في العمق
shot(18, camMove([320, 520, 1.0], [320, 560, 1.08]), function (u, d, t) {
  var s = paper() + '<rect x="-600" y="520" width="1840" height="80" fill="' + EPI + '"/><rect x="-600" y="600" width="1840" height="220" fill="' + DERM + '"/><rect x="-600" y="820" width="1840" height="400" fill="' + FATC + '"/><path d="M-600 520 H1240 M-600 600 H1240 M-600 820 H1240" stroke="' + INK + '" stroke-width="2"/>';
  s += cat(470, 470, 1.4, t, { bite: clamp((u - 1.0) / 0.5) });
  var dk = ease((u - 1.6) / 1.2), ty = lerp(420, 820, dk);
  s += '<path d="M290 ' + f(ty - 300) + ' L320 ' + f(ty) + ' L350 ' + f(ty - 300) + ' Z" fill="#fbfaf2" stroke="' + INK + '" stroke-width="2.6"/>';
  var n = Math.round(clamp((u - 2.8) / 1.4) * 8);
  for (var i = 0; i < n; i++) s += microbe(260 + hsh(i) * 120, 760 + hsh(i + 4) * 90, 1, t, "#8fb04a");
  return s + label(340, 760, 480, 700, "في العمق", ORANGE, ease((u - 3.0) / 0.4), 24) + tag("زي الإبر", 170, 330, (u - 2.0) / 0.4, ORANGE, 28);
});
// 19: واحدة من كل ٣ عضات بتلتهب، ومضاد حيوي
shot(19, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper(), rk = clamp((u - 1.2) / 1.0);
  for (var i = 0; i < 3; i++) { var x = 140 + i * 180; s += inset(x, 420, 76, '<rect x="-80" y="-80" width="160" height="160" fill="' + (i === 1 ? (rk > 0.5 ? "#f0b4a4" : "#f2d2bc") : "#f2d2bc") + '"/>' + E(-14, 0, 6, 5, BLOOD, 1.2) + E(14, 0, 6, 5, BLOOD, 1.2) + (i === 1 ? '<circle r="' + f(30 + rk * 30 + Math.sin(t * 6) * 3) + '" fill="' + RED + '" opacity="' + f(rk * 0.45) + '"/>' : ""), (u - i * 0.2) / 0.3); }
  s += nb("١ من ٣", 320, 580, (u - 1.6) / 0.4, 30);
  var pk = clamp((u - 2.6) / 0.4);
  s += pbub(320, 790, pk, '<g transform="rotate(-25)">' + R(-90, -34, 90, 68, ORANGE, 2.6, 34) + R(0, -34, 90, 68, "#fbfaf2", 2.6, 34) + '<rect x="-56" y="-34" width="56" height="68" fill="' + ORANGE + '"/><path d="M0 -34 V34" stroke="' + INK + '" stroke-width="2.6"/><path d="M-90 0 C-90 -50 -56 -34 -56 -34 M-90 0 C-90 50 -56 34 -56 34" stroke="' + INK + '" stroke-width="0"/></g>');
  return s + tag("مضاد حيوي", 320, 930, (u - 3.0) / 0.4, OLIVE, 28);
});
// 20: حقنة التيتانوس لو آخر جرعة من زمان
shot(20, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper() + vacCard(320, 470, u / 0.4, ["سعار", "تيتانوس", "آخر جرعة"], clamp((u - 2.0) / 0.4));
  s += op(clamp((u - 1.0) / 0.3), '<rect x="150" y="425" width="340" height="54" fill="#f3c63c" opacity=".35"/>');
  return s + syringe(320, 780, 1.1, -10 + Math.sin(t * 2) * 4, 1) + tag("من زمان؟", 320, 900, (u - 2.6) / 0.4, ORANGE, 28);
});
// 21: راقب الحيوان ١٠ أيام
shot(21, camMove([320, 600, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var s = paper() + '<rect x="-600" y="' + FL + '" width="1840" height="600" fill="#cfd8b0"/><path d="M-600 ' + FL + ' H1240" stroke="' + INK + '" stroke-width="3"/>';
  s += R(380, 780, 200, 180, WOOD, 2.6, 4) + '<path d="M370 790 L480 700 L590 790 Z" fill="' + TERRA + '" stroke="' + INK + '" stroke-width="2.6"/>' + E(480, 900, 50, 60, "#3b3530", 2);
  s += dog(260, FL, 1.0, t, {});
  var n = counter(u, 0.3, 2.8, 1, 10);
  s += cal2(180, 330, ar(n) + " يوم", (u - 0.2) / 0.3, 34);
  return s + check(470, 330, (u - 3.0) / 0.4) + tag("سليم", 470, 460, (u - 3.2) / 0.4, OLIVE, 30);
});
// 22: سنة ١٨٨٥: جوزيف مايستر، ٩ سنين، عضه كلب مسعور
shot(22, camMove([320, 600, 1.0], [300, 640, 1.12]), function (u, d, t) {
  var s = sepiaBg(t) + '<rect x="44" y="840" width="552" height="146" fill="#cdb488"/>';
  var bk = clamp((u - 3.6) / 0.3), sh = bk > 0 ? Math.sin(t * 22) * 4 : 0;
  s += boy(230, 860, 1.6, t, { pain: bk > 0 });
  // الكلب جاي من اليمين وبعدين بيعض رجل الطفل وماسك فيها
  var dx = bk > 0 ? 410 + sh : lerp(620, 430, clamp((u - 1.4) / 2.2));
  s += op(0.9, dog(dx, 860, 1.1, t, { walk: bk <= 0, angry: 1, bite: bk > 0 ? 0.25 : 0.5 }));
  if (bk > 0) {
    var bx = 250, by = 742;
    for (var i = 0; i < 8; i++) { var a = i / 8 * 6.283 + t * 2, r1 = 30 + Math.sin(t * 12 + i) * 4; s += op(bk, line(bx + Math.cos(a) * r1, by + Math.sin(a) * r1, bx + Math.cos(a) * (r1 + 20), by + Math.sin(a) * (r1 + 20), BLOOD, 4)); }
    s += bubble("آآه!", 140, 400, (u - 3.8) / 0.3, 30);
  }
  s += nb("١٨٨٥", 320, 230, u / 0.3, 34) + tag("٩ سنين", 480, 340, (u - 1.8) / 0.4, SEPD, 26);
  return s;
});
// 23: باستير بيجرب لقاح جديد: ١٣ حقنة
shot(23, camMove([320, 600, 1.0], [320, 620, 1.08]), function (u, d, t) {
  var s = sepiaBg(t) + R(44, 640, 552, 26, "#a88a5a", 2.4) + '<rect x="44" y="840" width="552" height="146" fill="#cdb488"/>';
  s += flask(130, 580, 0.7, ORANGE, t) + flask(540, 580, 0.6, OLIVE, t);
  // باستير بيدّي الطفل الحقنة: الدكتور شمال، والطفل يمين باصص له وإيده متربطة
  s += flip(450, boy(450, 900, 1.45, t, { band: 1 }));
  s += scientist(170, 985, 1.25, t);
  var push = 0.5 + 0.5 * Math.sin(t * 3), n = counter(u, 1.6, 4.4, 0, 13);
  s += syringe(328 + push * 4, 674, 0.6, 0, 1 - (n % 1 === 0 ? (t * 0.5 % 1) : 0) * 0.8, ORANGE);
  s += nb(ar(n) + " حقنة", 430, 360, (u - 1.4) / 0.3, 30);
  return s + tag("لقاح جديد", 200, 250, (u - 0.6) / 0.4, ORANGE, 28);
});
// 24: الطفل عاش، وكبر واشتغل بواب في معهد باستير
shot(24, camMove([320, 620, 1.0], [320, 600, 1.08]), function (u, d, t) {
  var s = sepiaBg(t) + R(80, 380, 480, 460, "#d8c296", 2.6) + R(120, 300, 400, 80, "#f1e5c8", 2.6, 6) + T("معهد باستير", 320, 352, 36, INK, 900);
  for (var i = 0; i < 4; i++) s += R(130 + i * 110, 440, 60, 90, "#b9a37a", 2);
  s += R(270, 640, 100, 200, "#8a6a3e", 2.6) + '<rect x="44" y="840" width="552" height="146" fill="#cdb488"/>';
  var gk = ease(u / 1.0);
  s += op(1 - gk, boy(320, 900, 1.4, t, { band: 1 }));
  s += op(gk, doorman(180, 930, 1.0, t));
  return s + check(470, 640, (u - 0.8) / 0.4) + tag("عاش!", 470, 520, (u - 0.6) / 0.4, OLIVE, 32) + tag("بوّاب", 470, 780, (u - 2.0) / 0.4, ORANGE, 28);
});
