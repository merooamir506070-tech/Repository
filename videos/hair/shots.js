// زراعة الشعر: lib.js + lib_zizo.js + scenes_src.js مجمّعين في shots.js (build.sh)
var STILL = {};
var BLOOD = "#b8483e", BLOODL = "#e8a59b", DRUG = "#fbfaf2", SHIRT = "#4f7aa0", SCRUB = "#6f9f94", SCRUBD = "#4f7d72", SHEET = "#a9c3cf", STEEL = "#b9bcc0", SCREEN = "#1f2a2a", ECG = "#7ee08a", MINUS = "#46698a", SEPIA = "#e2cfa6", WOOD = "#9a6a3e", COAT = "#3a3430";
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
var MILK = "#fbfaf2";
function star(x, y, r, col, rot) { var P = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; P.push([Math.cos(a) * rr, Math.sin(a) * rr]); } return G(x, y, 1, shape(poly(P) + " Z", col || "#f2c14e", false, 2.2), rot || 0); }
function sparkle(x, y, t, k, n, rad) { var s = ""; n = n || 5; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + t * 0.6, p = 0.6 + 0.4 * Math.sin(t * 4 + i * 1.7); s += op(k * p, star(x + Math.cos(a) * (rad || 90), y + Math.sin(a) * (rad || 90) * 0.8, 10 + 6 * p, "#f2c14e")); } return s; }
var DRESSM = "#d6a12f", DRESSD = "#b5832a", SLEEVE = "#4f7aa0", SLEEVED = "#3e6385", HAIRM = "#3a2418", LIPS = "#c4535a";
function flip(x, inner) { return '<g transform="translate(' + f(2 * x) + ' 0) scale(-1 1)">' + inner + '</g>'; }
var SKINB = "#f2c7a6", SKINS = "#e3a98a";
var PANTS = "#3d4a5c", HAIRC = "#2f2a26";

// ══ زيزو بشكل فيديو الإغماء (videos/faint): هيكل بمفاصل وراس حقيقية من الجنب، وشه لليمين ══
var FSHIRT = "#3f8f8a", FPANTS = "#6b5a45", COAT = "#f6f3ea";
function smoothP(P) { var d = "M" + f(P[0][0]) + " " + f(P[0][1]); for (var i = 0; i < P.length - 1; i++) { var p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)]; d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6) + " " + f(p1[1] + (p2[1] - p0[1]) / 6) + " " + f(p2[0] - (p3[0] - p1[0]) / 6) + " " + f(p2[1] - (p3[1] - p1[1]) / 6) + " " + f(p2[0]) + " " + f(p2[1]); } return d; }
// ══ الشخص: هيكل بمفاصل من الجنب، وشه لليمين. (x, y) = الوسط (الحوض). P زوايا بالدرجات (0 يمين، 90 تحت، -90 فوق) ══
var LEN = { th: 46, sh: 44, to: 60, ua: 30, fa: 28, nk: 7, hr: 12 };
function dir(a) { a = a * Math.PI / 180; return [Math.cos(a), Math.sin(a)]; }
function add(p, a, l) { var d = dir(a); return [p[0] + d[0] * l, p[1] + d[1] * l]; }
var POSE = {
  STAND: { tr: -90, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 96, fa1: 100, ua2: 84, fa2: 92, hd: 0 },
  WALK:  { tr: -88, th1: 70, sh1: 95, th2: 108, sh2: 120, ua1: 115, fa1: 95, ua2: 70, fa2: 60, hd: 0 },
  DIZZY: { tr: -98, th1: 95, sh1: 92, th2: 82, sh2: 92, ua1: -50, fa1: -170, ua2: 100, fa2: 110, hd: 12 },
  FALL1: { tr: -120, th1: 50, sh1: 125, th2: 60, sh2: 120, ua1: 150, fa1: 160, ua2: 30, fa2: 40, hd: 30 },
  LIE:   { tr: -180, th1: 0, sh1: 0, th2: -3, sh2: 2, ua1: 6, fa1: 2, ua2: 4, fa2: 0, hd: 0 },
  LEGSUP:{ tr: -180, th1: -30, sh1: -6, th2: -32, sh2: -8, ua1: 6, fa1: 2, ua2: 4, fa2: 0, hd: 0 },
  SIDE:  { tr: -180, th1: -8, sh1: 165, th2: 2, sh2: 3, ua1: 160, fa1: 20, ua2: 20, fa2: 30, hd: 150 },
  SIT:   { tr: -80, th1: -12, sh1: 72, th2: -6, sh2: 78, ua1: 40, fa1: -15, ua2: 50, fa2: 0, hd: 0 },
  KNEEL: { tr: -80, th1: 2, sh1: 90, th2: 95, sh2: 180, ua1: 70, fa1: 40, ua2: 80, fa2: 50, hd: 15 },
  CPR:   { tr: -45, th1: 92, sh1: 180, th2: 88, sh2: 180, ua1: 80, fa1: 80, ua2: 76, fa2: 76, hd: 30 },
  LIFT:  { tr: -70, th1: 2, sh1: 90, th2: 95, sh2: 180, ua1: 10, fa1: -30, ua2: 0, fa2: -40, hd: 10 },
  TENSE: { tr: -90, th1: 100, sh1: 90, th2: 80, sh2: 90, ua1: 75, fa1: -95, ua2: 105, fa2: -85, hd: 0 },
  PHONE: { tr: -88, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 70, fa1: -110, ua2: 90, fa2: 95, hd: 0 }
};
function lerpPose(A, B, k) { var o = {}; for (var key in A) o[key] = lerp(A[key], B[key], k); return o; }
function joints(P) {
  var H = [0, 0], K1 = add(H, P.th1, LEN.th), A1 = add(K1, P.sh1, LEN.sh), K2 = add(H, P.th2, LEN.th), A2 = add(K2, P.sh2, LEN.sh);
  var S = add(H, P.tr, LEN.to), N = add(S, P.tr, LEN.nk), C = add(N, P.tr + P.hd * 0.3, LEN.hr);
  var E1 = add(S, P.ua1, LEN.ua), W1 = add(E1, P.fa1, LEN.fa), E2 = add(S, P.ua2, LEN.ua), W2 = add(E2, P.fa2, LEN.fa);
  return { H: H, K1: K1, A1: A1, K2: K2, A2: A2, S: S, N: N, C: C, E1: E1, W1: W1, E2: E2, W2: W2 };
}
function limb(a, b, c, w, col, op_) { var d = "M" + f(a[0]) + " " + f(a[1]) + " L" + f(b[0]) + " " + f(b[1]) + " L" + f(c[0]) + " " + f(c[1]); return '<g opacity="' + f(op_ == null ? 1 : op_) + '"><path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 3) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>'; }
function shoe(p, a) { var d = dir(a); return '<ellipse cx="' + f(p[0] + d[0] * 6) + '" cy="' + f(p[1] + d[1] * 6) + '" rx="10" ry="5" transform="rotate(' + f(a) + ' ' + f(p[0] + d[0] * 6) + ' ' + f(p[1] + d[1] * 6) + ')" fill="#2a2622" stroke="' + INK + '" stroke-width="1.5"/>'; }
function headG(o, rot) {
  var g = (o.xray ? '<circle r="12" fill="#e8f0f2" stroke="#2a2622" stroke-width="1.8" opacity=".6"/>' : circle(0, 0, 12, o.pale ? "#e6d3c4" : SKINB, false, 1.8)), fik = o.who === "fikri";
  if (fik) g += '<path d="M-12 1 C-15 -10 -8 -17 1 -16 C7 -16 11 -12 12 -7 L8 -10 L5 -6 L2 -12 L-2 -7 L-4 -13 L-7 -6 L-9 -2 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/>';
  else g += '<path d="M-12 2 C-14 -9 -7 -15 2 -14 C8 -14 12 -10 12 -6 C6 -8 0 -8 -3 -4 C-6 -1 -8 2 -12 2 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.4"/>';
  g += circle(-2, 2, 3, o.pale ? "#e6d3c4" : SKINB, false, 1.2);
  var eo = o.eyes == null ? 1 : o.eyes;
  if (eo > 0.5) g += circle(6.5, -2, 1.7, INK, false, 0); else g += '<path d="M4.5 -1.5 q2 1.6 4 0" stroke="' + INK + '" stroke-width="1.4" fill="none"/>';
  g += '<path d="M4 -6 l5 -0.6" stroke="' + INK + '" stroke-width="1.3"/><path d="M11.6 -1 l2 3.6 l-2.2 0.4" stroke="' + INK + '" stroke-width="1.3" fill="' + SKINB + '"/>';
  g += o.mouth ? '<ellipse cx="8" cy="6.5" rx="1.8" ry="1.4" fill="' + INK + '"/>' : '<path d="M6 6.5 h4" stroke="' + INK + '" stroke-width="1.3"/>';
  if (fik) g += '<circle cx="7" cy="-2" r="4" fill="none" stroke="' + INK + '" stroke-width="1.3"/><path d="M3 -2 h-5" stroke="' + INK + '" stroke-width="1.1"/><path d="M-7 -8 L-1 -1" stroke="' + ORANGE + '" stroke-width="2.4" stroke-linecap="round"/>';
  if (o.xray) g += '<ellipse cx="-1" cy="-3" rx="9" ry="7" fill="' + (o.brainCol || BRAINC) + '" stroke="' + INK + '" stroke-width="1.2" opacity=".95"/><path d="M-6 -4 q2 -3 4 0 q2 3 4 0 q2 -3 4 0 M-6 0 q3 -2 6 0 q3 2 6 0" stroke="' + INK + '" stroke-width=".8" fill="none" opacity=".6"/>';
  return '<g transform="rotate(' + f(rot) + ')">' + g + '</g>';
}
// o: {who: "zizo"|"fikri", flip, eyes (0 مقفولة، 1 مفتوحة), xray, brain (0..1 قد إيه المخ واخد دم), pool (0..1 الدم متجمع في الرجلين), wide (العروق واسعة)، flow (حركة الدم)، t، coat}
// ── رسم الشخص بشكل حقيقي: أطراف مخروطية، جسم بقميص وبنطلون، جزمة، إيد بصوابع، وش من الجنب ──
function perp(a) { return dir(a + 90); }
function taperPath(a, b, w1, w2) { var ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, n = perp(ang); return "M" + f(a[0] + n[0] * w1 / 2) + " " + f(a[1] + n[1] * w1 / 2) + " L" + f(b[0] + n[0] * w2 / 2) + " " + f(b[1] + n[1] * w2 / 2) + " L" + f(b[0] - n[0] * w2 / 2) + " " + f(b[1] - n[1] * w2 / 2) + " L" + f(a[0] - n[0] * w1 / 2) + " " + f(a[1] - n[1] * w1 / 2) + " Z"; }
// طرف من حتتين (فخد + رجل، أو دراع + ساعد) بخط بره بس، من غير خطوط جوه عند المفصل
function limb2(a, b, c, w1, w2, w3, col) {
  var p1 = taperPath(a, b, w1, w2), p2 = taperPath(b, c, w2, w3), cA = '<circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="' + f(w1 / 2) + '"', cB = '<circle cx="' + f(b[0]) + '" cy="' + f(b[1]) + '" r="' + f(w2 / 2) + '"';
  var ol = ' fill="' + INK + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>', fi = ' fill="' + col + '"/>';
  return '<path d="' + p1 + '"' + ol + '<path d="' + p2 + '"' + ol + cA + ol + cB + ol + '<path d="' + p1 + '"' + fi + '<path d="' + p2 + '"' + fi + cA + fi + cB + fi + '<path d="' + p2 + '" fill="url(#hatch)" opacity=".5"/>';
}
function shoeR(p, a, col) {   // جزمة: a اتجاه مقدمة الرجل
  var g = '<path d="M-5 -6 C2 -9 8 -7 14 -4 C22 -3 27 0 27 4 L27 6 L-6 6 C-8 2 -7 -3 -5 -6 Z" fill="' + (col || "#2b2a2a") + '" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/><path d="M-6 4 H27" stroke="#777" stroke-width="1.6"/>';
  return G(p[0], p[1], 1, g, a);
}
function handR(p, a, skin) {   // إيد: a اتجاه الصوابع
  var g = '<path d="M-2 -4.5 C5 -6 11 -4 13 -1 C14 2 11 5 5 5 C1 5 -2 3 -2 0 Z" fill="' + skin + '" stroke="' + INK + '" stroke-width="1.4"/><path d="M2 -4 C5 -9 9 -9 9 -6" fill="' + skin + '" stroke="' + INK + '" stroke-width="1.3"/><path d="M6 -1 h6 M6 2 h5" stroke="' + INK + '" stroke-width=".8" opacity=".5"/>';
  return G(p[0], p[1], 1, g, a);
}
function headR(o, rot) {   // راس حقيقية من الجنب، الوش ناحية +x
  var fik = o.who === "fikri", sk = o.pale ? "#ead6c6" : SKINB, eo = o.eyes == null ? 1 : o.eyes, g = "";
  g += '<path d="M-10 -7 C-9 -14 -2 -17 4 -16 C10 -15 13 -10 13 -4 L13.5 -1 L16 3 L13.5 4 L13.5 6 C13 7 12.5 8 13 9 C12 11 10 13 6 13 C3 13 1 12 -1 10 C-4 10 -8 8 -10 4 C-12 0 -11 -4 -10 -7 Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/>';
  g += '<path d="M-1 10 C2 9.5 5 10 7.5 9" stroke="' + INK + '" stroke-width=".9" fill="none" opacity=".45"/>';   // خط الفك
  g += '<path d="M-3 -2 C-1 -4 2 -3 2 0 C2 3 0 5 -2 4 C-3 3 -4 1 -3 -2 Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.1"/><path d="M-1.5 -0.5 q1.5 0.5 1 2.5" stroke="' + INK + '" stroke-width=".8" fill="none"/>';   // ودن
  if (eo > 0.5) g += '<path d="M6.5 -3.2 q2.6 -1.6 5 0 q-2.4 1.4 -5 0 Z" fill="#fff" stroke="' + INK + '" stroke-width=".9"/>' + circle(9.6, -3.1, 1.25, "#3a2a20", false, 0);
  else g += '<path d="M6.5 -2.8 q2.6 1.4 5 -0.2" stroke="' + INK + '" stroke-width="1.1" fill="none"/>';
  g += '<path d="M6 -6.5 q3 -1.3 6.5 -0.3" stroke="' + HAIRC + '" stroke-width="1.5" fill="none" stroke-linecap="round"/>';
  g += o.mouth ? '<path d="M11 7 q1.5 1 2.6 0" stroke="' + INK + '" stroke-width="1.1" fill="#7a3a33"/>' : '<path d="M10.5 7 q1.6 0.5 3 -0.2" stroke="#9a5a4a" stroke-width="1.1" fill="none"/>';
  if (o.who === "man2") g += '<path d="M-11 1 C-14 -4 -14 -10 -10 -13 C-9 -18 -4 -20 0 -18 C3 -21 8 -20 10 -17 C13 -16 15 -12 13 -9 C10 -11 7 -10 5 -8 C2 -7 -1 -7 -3 -4 C-5 -2 -7 0 -11 1 Z" fill="#1e1612" stroke="' + INK + '" stroke-width="1.2"/>' + '<path d="M-9 -12 q2 -2 4 0 M-4 -16 q2 -2 4 0 M2 -17 q2 -2 4 0 M7 -15 q2 -2 4 0 M-11 -6 q2 -2 4 0" stroke="#5a463a" stroke-width=".9" fill="none"/>' + '<path d="M1 10 C4 12 8 13 12 9 L13.5 6 C11 8 8 9 5 8 C3 8 2 7 1 6 Z" fill="#3a2a22" opacity=".55"/>';
  else if (o.who === "doc") g += '<path d="M-11 1 C-13 -6 -11 -11 -7 -13 C-6 -9 -6 -6 -4 -4 C-6 -2 -8 0 -11 1 Z" fill="#c9c6c0" stroke="' + INK + '" stroke-width="1.1"/>' + '<path d="M-7 -13 C-2 -16 6 -16 11 -12" stroke="#c9c6c0" stroke-width="1.6" fill="none" opacity=".8"/>' + '<path d="M0 9 C3 13 8 14 12 11 L13.6 6 C11 9 8 9 6 8 C4 8 2 7 0 6 Z" fill="#d9d6d0" stroke="' + INK + '" stroke-width=".9"/>' + '<path d="M9 5 q2.4 -0.8 4.4 0.4" stroke="#bdbab4" stroke-width="1.6" fill="none"/>' + R(6.4, -5.2, 6.8, 4.4, "none", 1.2, 1) + '<path d="M6.4 -3.4 L-2 -2.2" stroke="' + INK + '" stroke-width="1"/>';
  else if (o.who === "doc2") g += '<path d="M-11 0 C-13 -9 -7 -17 2 -17 C8 -17 12 -14 13 -10 C8 -12 2 -12 -2 -10 C-5 -8 -6 -5 -7 -2 C-8 0 -9 1 -11 0 Z" fill="#3a2a22" stroke="' + INK + '" stroke-width="1.2"/>' + '<path d="M-2 -10 C3 -12 8 -12 13 -10" stroke="#6b5444" stroke-width=".8" fill="none"/>' + '<path d="M9.5 4.6 q2 -1.6 4.6 0.2 q-2 1.2 -4.6 -0.2 Z" fill="#3a2a22" stroke="' + INK + '" stroke-width=".8"/>';
  else if (o.who === "bald") { g += '<path d="M-1 -6 C-4 -10 -10 -9 -12 -3 C-13 1 -11 5 -8 8 C-7 4 -6 1 -5 -1 C-4 -3 -2 -4 -1 -6 Z" fill="#3a2e26" stroke="' + INK + '" stroke-width="1.1"/>' + '<path d="M-2 -16 q5 -2 9 0" stroke="#fff" stroke-width="1.2" fill="none" opacity=".7"/>' + (o.grown ? op(o.grown, '<path d="M-11 0 C-13 -9 -7 -17 2 -17 C8 -17 12 -14 13 -9 C9 -11 4 -11 1 -8 C-2 -6 -4 -6 -5 -3 C-6 -1 -8 1 -11 0 Z" fill="#3a2e26" stroke="' + INK + '" stroke-width="1.2"/>') : ""); }
  else if (fik) g += '<path d="M-11 -2 C-13 -10 -8 -18 1 -18 C6 -19 11 -16 13 -11 L10 -12 L11 -9 L7 -11 L6 -8 L3 -12 L1 -8 L-2 -12 L-3 -7 L-6 -10 L-6 -4 L-9 -7 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/>' +
    '<circle cx="9.5" cy="-3" r="3.6" fill="none" stroke="' + INK + '" stroke-width="1.2"/><path d="M6 -3.3 L-2 -2" stroke="' + INK + '" stroke-width="1"/><path d="M-7 -9 L0 -3" stroke="' + ORANGE + '" stroke-width="2.2" stroke-linecap="round"/><path d="M-7 -9 l-1.4 -1.2" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/>';
  else g += '<path d="M-11 0 C-13 -9 -7 -17 2 -17 C8 -17 12 -14 13 -9 C9 -11 4 -11 1 -8 C-2 -6 -4 -6 -5 -3 C-6 -1 -8 1 -11 0 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.2"/>' + '<path d="M13.4 2 C13 6 11 9 7.5 10" stroke="' + INK + '" stroke-width=".6" fill="none" opacity=".35"/>';
  return '<g transform="rotate(' + f(rot) + ')">' + g + '</g>';
}
function person(x, y, s, P, o) {
  o = o || {}; var J = joints(P), fik = o.who === "fikri", sh = o.bare ? SKINB : o.coat ? COAT : (o.shirt || (fik ? FSHIRT : SHIRT)), pa = o.pants || (fik ? FPANTS : PANTS), skin = o.pale ? "#ead6c6" : SKINB, g = "";
  var shD = o.bare ? "#e6b896" : o.coat ? "#dcd8cc" : (o.shirtD || (fik ? "#357a75" : "#44698c")), paD = o.pantsD || (fik ? "#5a4b3a" : "#333e4e");
  // دراع ورجل بعيدين (لون أغمق شوية)
  g += limb2(J.S, J.E2, J.W2, 10, 8.5, 7, shD) + handR(J.W2, P.fa2, o.pale ? "#dcc6b6" : "#e6b896");
  g += limb2(J.H, J.K2, J.A2, 18, 13, 9, paD) + shoeR(J.A2, P.sh2 - 90);
  // الجسم: من الحوض للكتف، ضهر وصدر
  var ax = dir(P.tr), fw = dir(P.tr + 90), at = function (u, v) { return [J.H[0] + ax[0] * u + fw[0] * v, J.H[1] + ax[1] * u + fw[1] * v]; };
  var BK = [[0, -12], [12, -12], [24, -10], [40, -13], [52, -13], [60, -10]], FR = [[63, 9], [56, 13], [44, 14.5], [30, 12], [16, 11.5], [4, 12], [-3, 8]];
  var tp = BK.concat(FR).map(function (q) { return at(q[0], q[1]); }), d = smoothP(tp.concat([tp[0]])) + " Z";
  g += '<path d="' + d + '" fill="' + sh + '" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  g += '<path d="' + d + '" fill="url(#hatch)" opacity=".35"/>';
  // البنطلون عند الوسط
  var pd = smoothP([at(8, -12.5), at(0, -12.5), at(-6, -9), at(-6, 9), at(0, 12.5), at(8, 12)]);
  g += '<path d="' + pd + ' Z" fill="' + pa + '" stroke="' + INK + '" stroke-width="2"/>';
  if (o.belt !== 0) g += '<path d="M' + f(at(8, -12.6)[0]) + ' ' + f(at(8, -12.6)[1]) + ' L' + f(at(8, 12.2)[0]) + ' ' + f(at(8, 12.2)[1]) + '" stroke="#3a2a20" stroke-width="3.4"/>' + R(at(8, 9)[0] - 2.5, at(8, 9)[1] - 2.5, 5, 5, "#c9b27a", 1);
  else g += '<path d="M' + f(at(9, 4)[0]) + ' ' + f(at(9, 4)[1]) + ' l' + f(fw[0] * 10 + ax[0] * 6) + ' ' + f(fw[1] * 10 + ax[1] * 6) + '" stroke="#3a2a20" stroke-width="3" stroke-linecap="round"/>';
  // زراير وياقة
  if (!o.coat && !o.bare && !o.tee) for (var b = 0; b < 4; b++) g += circle(at(20 + b * 10, 11.5)[0], at(20 + b * 10, 11.5)[1], 1, INK, false, 0);
  var c1 = at(60, 8), c2 = at(54, 13), c3 = at(62, 2);
  g += o.bare ? '' : o.collar === 0 ? '<path d="M' + f(c1[0]) + ' ' + f(c1[1]) + ' L' + f(c2[0]) + ' ' + f(c2[1]) + '" stroke="' + INK + '" stroke-width="1.4" fill="none"/>' : '<path d="M' + f(c3[0]) + ' ' + f(c3[1]) + ' L' + f(c2[0]) + ' ' + f(c2[1]) + ' L' + f(c1[0]) + ' ' + f(c1[1]) + ' Z" fill="' + shD + '" stroke="' + INK + '" stroke-width="1.4"/>';
  if (o.coat) { var s1 = at(58, 4), s2 = at(40, 12), s3 = at(28, 13); g += '<path d="M' + f(s1[0]) + ' ' + f(s1[1]) + ' Q' + f(s2[0]) + ' ' + f(s2[1]) + ' ' + f(s3[0]) + ' ' + f(s3[1]) + '" stroke="#444" stroke-width="2.2" fill="none"/>' + circle(s3[0], s3[1], 3.4, "#999", false, 1.2) + R(at(42, 6)[0] - 4, at(42, 6)[1] - 2, 8, 6, "#5b7fa3", 1); }
  if (o.steth) { var q1 = at(60, -4), q2 = at(40, 6), q3 = at(28, 9), q4 = at(60, 7); g += '<path d="M' + f(q1[0]) + ' ' + f(q1[1]) + ' Q' + f(q2[0]) + ' ' + f(q2[1]) + ' ' + f(q3[0]) + ' ' + f(q3[1]) + ' M' + f(q4[0]) + ' ' + f(q4[1]) + ' Q' + f(at(46, 10)[0]) + ' ' + f(at(46, 10)[1]) + ' ' + f(q3[0]) + ' ' + f(q3[1]) + '" stroke="#2f3a40" stroke-width="1.8" fill="none"/>' + circle(q3[0], q3[1], 3, "#b9bcc0", false, 1.2); }
  // رقبة وراس
  var n0 = at(60, 1), n1 = add(J.N, P.tr, 2);
  g += '<path d="' + taperPath(n0, n1, 11, 9.5) + '" fill="' + skin + '" stroke="' + INK + '" stroke-width="1.6"/>';
  g += G(J.C[0], J.C[1], 1, headR(o, P.tr + 90 + P.hd));
  // رجل قريبة ودراع قريب
  g += limb2(J.H, J.K1, J.A1, 19, 13.5, 9.5, pa) + shoeR(J.A1, P.sh1 - 90);
  g += limb2(J.S, J.E1, J.W1, 10.5, 9, 7.2, sh) + handR(J.W1, P.fa1, skin);
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * (o.flip ? -1 : 1)) + ' ' + f(s) + ')">' + g + '</g>';
}
function jw(x, y, s, P, name, flip) { var p = joints(P)[name]; return [x + p[0] * s * (flip ? -1 : 1), y + p[1] * s]; }
// زراعة الشعر: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسمتين مشتركتين: قطاع فروة الراس scalpSec() (السطور 2–3 و9 و13–14 و17–18 و20) والراس من الجنب headSide() (1 و4–7 و19).
var EPI = "#efc3a5", DERM = "#f6dccb", FAT = "#f3e2a8", FATD = "#e3cc82", SHEATH = "#f7d9c2", BULB = "#e9b394", PAP = "#c9483e", HAIR = "#2e241e", VES = "#c9483e", VESL = "#e98a7f", DHTC = "#d0453c", SAL = "#cfe6ee", SALD = "#9cc6d6", SEPIAC = "#c9a877", SEPD = "#8a6a43", NOW = "#e6eef0", GREENG = "#7f9a46";

function reach(x, y, s, P, flip, tx, ty, arm) {
  P = lerpPose(P, P, 0); var J = joints(P), lx = (tx - x) / s * (flip ? -1 : 1), ly = (ty - y) / s, dx = lx - J.S[0], dy = ly - J.S[1], d = Math.min(Math.hypot(dx, dy), 57.5), a = Math.atan2(dy, dx);
  var al = Math.acos(clamp((30 * 30 + d * d - 28 * 28) / (2 * 30 * d))), ua = a + al, E_ = [J.S[0] + Math.cos(ua) * 30, J.S[1] + Math.sin(ua) * 30];
  P["ua" + (arm || 1)] = ua * 180 / Math.PI; P["fa" + (arm || 1)] = Math.atan2(ly - E_[1], lx - E_[0]) * 180 / Math.PI; return P;
}
function dhtDot(x, y, k, lab) { if (k <= 0) return ""; return op(k, circle(x, y, 9, DHTC, false, 1.6) + (lab ? T("DHT", x, y - 14, 15, DHTC, 900) : "")); }

// ══════════════ القطاع المشترك: فروة الراس من الجنب ══════════════
// السطح عند SY، بشرة، أدمة، دهون، عضمة الجمجمة. البصيلات مايلة (الشعر بيطلع مايل لليمين).
// o: t، fol(i) بترجع حالة كل بصيلة {m: انكماش 0..1، gone: مش موجودة، g: مزروعة (خضرا)، shed: الشعرة وقعت، grow: طول الشعرة 0..1، lift: البصيلة بتطلع لبره 0..1، ins: بتدخل في فتحة 0..1، sleep}
//    dht (هرمون في الدم)، bounce (الهرمون بيرتد)، punch {i, k: نزول الإبرة، spin}، slits [{x, k, a: زاوية}]، guide (خطوط الاتجاه)، wrong (فتحة واقفة غلط)
var SY = 430, FX = [30, 120, 210, 300, 390, 480, 570], FA = -66, HA = -58;
function fdir(a) { var r = a * Math.PI / 180; return [Math.cos(r), Math.sin(r)]; }
function follicle(x, st, o, i) {
  var t = o.t || 0, m = st.m || 0, d = fdir(FA), h = fdir(HA), Ld = 230 * (1 - 0.55 * m), lift = st.lift || 0, ins = st.ins == null ? 1 : st.ins;
  var off = lift * 300 + (1 - ins) * 260, ox = d[0] * off, oy = d[1] * off;   // الوحدة بتتحرك على محورها
  var sx = x + ox, sy = SY + oy, bx = sx - d[0] * Ld, by = sy - d[1] * Ld, w = 30 * (1 - 0.5 * m), col = st.g ? "#dfe9c6" : SHEATH, line_ = st.g ? OLIVE : INK, g = "";
  // الغلاف حوالين الجذر
  g += '<path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(bx) + ' ' + f(by) + '" stroke="' + line_ + '" stroke-width="' + f(w + 3) + '" stroke-linecap="round"/><path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(bx) + ' ' + f(by) + '" stroke="' + col + '" stroke-width="' + f(w) + '" stroke-linecap="round"/>';
  // البصيلة والحليمة
  var br = 26 * (1 - 0.6 * m);
  g += '<ellipse cx="' + f(bx) + '" cy="' + f(by) + '" rx="' + f(br * 0.8) + '" ry="' + f(br) + '" transform="rotate(' + f(FA + 90) + ' ' + f(bx) + ' ' + f(by) + ')" fill="' + (st.g ? "#cfe0a8" : BULB) + '" stroke="' + line_ + '" stroke-width="2.2"/>';
  g += circle(bx - d[0] * br * 0.35, by - d[1] * br * 0.35, br * 0.32, st.sleep ? "#b98b7a" : PAP, false, 1.2);
  if (st.sleep) g += op(0.35 + 0.25 * Math.sin(t * 2.4), '<ellipse cx="' + f(bx) + '" cy="' + f(by) + '" rx="' + f(br * 1.5) + '" ry="' + f(br * 1.7) + '" fill="url(#glowW)"/>');
  // الشعرة جوه الجذر وبره الجلد
  var hw = 7 * (1 - 0.65 * m), Lh = (st.shed ? 0 : 1) * 190 * (1 - 0.85 * m) * (st.grow == null ? 1 : st.grow);
  g += '<path d="M' + f(bx + d[0] * br * 0.5) + ' ' + f(by + d[1] * br * 0.5) + ' L' + f(sx) + ' ' + f(sy) + '" stroke="' + HAIR + '" stroke-width="' + f(hw) + '" stroke-linecap="round" opacity="' + (st.shed ? 0.25 : 1) + '"/>';
  if (Lh > 2) { var sway = Math.sin(t * 1.6 + i) * 6 * (Lh / 190), ex = sx + h[0] * Lh + sway, ey = sy + h[1] * Lh; g += '<path d="M' + f(sx) + ' ' + f(sy) + ' Q' + f(sx + h[0] * Lh * 0.55) + ' ' + f(sy + h[1] * Lh * 0.55) + ' ' + f(ex) + ' ' + f(ey) + '" stroke="' + HAIR + '" stroke-width="' + f(hw) + '" fill="none" stroke-linecap="round"/>'; }
  return g;
}
function scalpSec(o) {
  o = o || {}; var t = o.t || 0, g = paper();
  var top = SY, eB = SY + 34, dB = SY + 270, fB = SY + 380, bT = SY + 400, bB = SY + 490;
  // الطبقات
  g += R(-600, dB, 1840, fB - dB, FAT, 0) + '<rect x="-600" y="' + dB + '" width="1840" height="' + (fB - dB) + '" fill="url(#hatch)" opacity=".35"/>';
  for (var k = 0; k < 14; k++) g += E(-80 + k * 64 + (k % 2) * 20, dB + 40 + (k % 3) * 28, 26, 18, FATD, 1.2);
  g += R(-600, eB, 1840, dB - eB, DERM, 0);
  g += R(-600, bT, 1840, bB - bT, BONE, 0) + '<rect x="-600" y="' + bT + '" width="1840" height="' + (bB - bT) + '" fill="url(#hatch)" opacity=".7"/>' + line(-600, bT, 1240, bT, INK, 2.4) + line(-600, bB, 1240, bB, INK, 2.4);
  g += R(-600, fB, 1840, bT - fB, "#e7d7c6", 0);
  // وعاء دموي في الأدمة العميقة + فروع للبصيلات
  var vy = SY + 236;
  g += '<path d="M-600 ' + vy + ' L1240 ' + vy + '" stroke="' + INK + '" stroke-width="15"/><path d="M-600 ' + vy + ' L1240 ' + vy + '" stroke="' + VES + '" stroke-width="11"/>';
  // البصيلات
  FX.forEach(function (x, i) { var st = o.fol ? o.fol(i) : {}; if (!st || st.gone) { if (st && st.hole) g += hole(x, st.hole); return; } g += follicle(x, st, o, i); });
  // البشرة فوق كل حاجة (عشان الجذور تبان طالعة منها)
  var d = "M-600 " + top;
  for (var x = -600; x <= 1240; x += 20) d += " L" + x + " " + f(top + 2 * Math.sin(x / 9));
  d += " L1240 " + eB + " L-600 " + eB + " Z";
  g += '<path d="' + d + '" fill="' + EPI + '" opacity=".92" stroke="' + INK + '" stroke-width="2.2"/>';
  FX.forEach(function (x, i) { var st = o.fol ? o.fol(i) : {}; if (st && !st.gone && (st.lift || 0) < 0.05 && (st.ins == null || st.ins > 0.95)) { var w = 30 * (1 - 0.5 * (st.m || 0)); g += R(x - w / 2, top - 2, w, eB - top + 2, st.g ? "#dfe9c6" : SHEATH, 0) + follicleTop(x, st, o, i); } });
  // الهرمون
  if (o.dht > 0) {
    for (var j = 0; j < 9; j++) { var p = wrap(t * 70 + j * 90, -120, 760); g += dhtDot(p, vy, o.dht, j % 3 === 0); }
    FX.forEach(function (x, i) { var st = o.fol ? o.fol(i) : {}; if (!st || st.gone) return; var dd = fdir(FA), Ld = 230 * (1 - 0.55 * (st.m || 0)), bx = x - dd[0] * Ld, by = SY - dd[1] * Ld;
      var p = ((t * 0.6 + i * 0.27) % 1), yy = lerp(vy, by + 20, p);
      if (o.bounce && st.g) { var q = p < 0.6 ? p / 0.6 : 1 - (p - 0.6) / 0.4; yy = lerp(vy, by + 34, q); g += dhtDot(bx, yy, o.dht, false) + (p > 0.55 && p < 0.75 ? op(o.dht, T("✕", bx + 26, by + 40, 26, OLIVE, 900)) : ""); }
      else g += line(bx, vy, bx, by + 18, VESL, 3, ' opacity=".7"') + dhtDot(bx, yy, o.dht * (p < 0.92 ? 1 : 0), false);
    });
  }
  // فتحات في الجلد
  (o.slits || []).forEach(function (s) { if (s.k <= 0) return; var a = s.a == null ? FA : s.a, dd = fdir(a), L_ = 70 * ease(s.k); g += '<path d="M' + f(s.x) + ' ' + f(SY - 2) + ' L' + f(s.x - dd[0] * L_) + ' ' + f(SY - dd[1] * L_) + '" stroke="#7a2c26" stroke-width="7" stroke-linecap="round"/>' + op(s.k, circle(s.x, SY, 6, "#a3423a", false, 1.2)); });
  // الإبرة المجوفة
  if (o.punch) g += punchTool(o.punch, t);
  if (o.guide) g += guides(o.guide, t);
  return g;
}
function follicleTop(x, st, o, i) { var h = fdir(HA), hw = 7 * (1 - 0.65 * (st.m || 0)); return st.shed ? "" : line(x, SY + 36, x + h[0] * 4, SY - 4, HAIR, hw); }
function hole(x, k) { var d = fdir(FA), L_ = 220; return op(k, '<path d="M' + f(x) + ' ' + f(SY) + ' L' + f(x - d[0] * L_) + ' ' + f(SY - d[1] * L_) + '" stroke="#c98f7c" stroke-width="22" stroke-linecap="round" opacity=".55"/>'); }
// الإبرة: أنبوبة مجوفة على محور البصيلة i. k: قد إيه نزلت، spin: بتلف
function punchTool(p, t) {
  var x = FX[p.i], d = fdir(FA), dep = 250 * ease(p.k), sx = x - d[0] * (dep - 260), sy = SY - d[1] * (dep - 260), ex = x - d[0] * dep, ey = SY - d[1] * dep;
  var nx = -d[1], ny = d[0], r = 26, g = "";
  var c1 = [sx + nx * r, sy + ny * r], c2 = [ex + nx * r, ey + ny * r], c3 = [ex - nx * r, ey - ny * r], c4 = [sx - nx * r, sy - ny * r];
  g += '<path d="M' + f(c1[0]) + ' ' + f(c1[1]) + ' L' + f(c2[0]) + ' ' + f(c2[1]) + ' L' + f(c3[0]) + ' ' + f(c3[1]) + ' L' + f(c4[0]) + ' ' + f(c4[1]) + ' Z" fill="#d7dde0" opacity=".55" stroke="' + INK + '" stroke-width="2.4"/>';
  // خطوط اللف
  var sp = p.spin ? t * 3 : 0;
  for (var k = 0; k < 6; k++) { var q = ((k / 6 + sp) % 1), ax = lerp(sx, ex, q), ay = lerp(sy, ey, q); g += line(ax + nx * r, ay + ny * r, ax - nx * r * 0.3, ay - ny * r * 0.3 + 6, "#8b9499", 1.6, ' opacity=".7"'); }
  g += line(c2[0], c2[1], c3[0], c3[1], ORANGE, 3);
  // سنون في الطرف
  g += '<path d="M' + f(c2[0]) + ' ' + f(c2[1]) + ' l' + f(d[0] * 12) + ' ' + f(d[1] * 12 + 6) + ' M' + f(c3[0]) + ' ' + f(c3[1]) + ' l' + f(d[0] * 12) + ' ' + f(d[1] * 12 + 6) + '" stroke="' + INK + '" stroke-width="2"/>';
  // المقبض فوق
  g += '<path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(sx + d[0] * 160) + ' ' + f(sy + d[1] * 160) + '" stroke="' + INK + '" stroke-width="40" stroke-linecap="round"/><path d="M' + f(sx) + ' ' + f(sy) + ' L' + f(sx + d[0] * 160) + ' ' + f(sy + d[1] * 160) + '" stroke="#7d8a93" stroke-width="34" stroke-linecap="round"/>';
  return g;
}
function guides(k, t) { var g = "", h = fdir(HA); FX.forEach(function (x, i) { var p = clamp(k * 3 - i * 0.3); if (p <= 0) return; g += '<path d="M' + f(x) + ' ' + f(SY) + ' L' + f(x + h[0] * 200 * p) + ' ' + f(SY + h[1] * 200 * p) + '" stroke="' + BLUE + '" stroke-width="3" stroke-dasharray="10 8" fill="none"/>'; }); return g; }

// ══════════════ الراس من الجنب (الوش لليمين) ══════════════
// o: t، top (شعر فوق 0..1)، donor (المنطقة المانحة منوّرة)، dots (فتحات الاستخراج 0..1)، imp (الزرع قدام 0..1)، dht (هرمون نازل)، shield (درع على المنطقة اللي ورا)، eyes، smile، numb (البنج)
var HEADP = "M-150 -10 C-160 -120 -60 -195 20 -190 C110 -188 160 -120 162 -40 C163 -10 160 5 168 22 L194 72 L172 84 C174 94 178 100 173 108 C177 118 171 126 166 132 C170 150 158 168 130 172 C100 176 70 168 50 150 C0 150 -40 132 -80 112 C-130 92 -150 50 -150 -10 Z";
var FRINGE = "M58 -58 C30 -84 -60 -112 -132 -82 C-162 -44 -160 22 -142 62 C-122 92 -92 110 -72 112 C-82 70 -64 32 -30 6 C-12 -6 18 -4 34 8 L44 40 C52 20 56 -10 58 -58 Z";
var TOPH = "M150 -88 C128 -168 30 -200 -50 -184 C-112 -170 -146 -126 -148 -70 L-128 -86 C-70 -112 20 -86 58 -60 C90 -80 122 -84 150 -88 Z";
var DONOR = "M48 -46 C20 -70 -60 -96 -124 -70 C-150 -36 -148 18 -132 52 C-114 80 -92 96 -76 98 C-84 62 -66 28 -34 4 C-14 -8 16 -8 36 4 C42 -14 46 -30 48 -46 Z";
function hairStrokes(seed, pts, col) { var s = ""; pts.forEach(function (p, i) { s += '<path d="M' + f(p[0]) + ' ' + f(p[1]) + ' q' + f(6 + hash(seed + i) * 6) + ' -6 ' + f(12 + hash(seed + i) * 8) + ' -2" stroke="' + (col || "#5a4636") + '" stroke-width="1.6" fill="none"/>'; }); return s; }
function donorPts(n) { var P = []; for (var i = 0; i < n; i++) { var a = 0.15 + 0.7 * hash(i * 3.1), r = 0.25 + 0.6 * hash(i * 7.7 + 1); var ang = lerp(-2.25, -4.0, a); P.push([-40 + Math.cos(ang) * (60 + 60 * r) * 1.1, 0 + Math.sin(ang) * (60 + 60 * r) * 0.9]); } return P; }
function topPts(n) { var P = []; for (var i = 0; i < n; i++) { var a = hash(i * 5.3 + 2), r = hash(i * 2.9 + 4); P.push([lerp(140, -60, a) + r * 10, lerp(-120, -170, Math.sin(a * Math.PI)) + r * 28]); } return P; }
function headSide(x, y, s, o) {
  o = o || {}; var t = o.t || 0, g = "";
  g += shape("M-70 100 L-64 300 L104 300 L92 150 Z", SKINB, false, 2.4) + '<path d="M-70 100 L-64 300 L104 300 L92 150 Z" fill="url(#hatch)" opacity=".3"/>';
  g += shape(HEADP, SKINB, false, 2.8);
  g += '<path d="M-120 60 C-100 110 -40 140 40 148" stroke="#e3a98a" stroke-width="6" fill="none" opacity=".5"/>';
  // الوش
  var eo = o.eyes == null ? 1 : o.eyes;
  if (eo > 0.5) g += '<path d="M118 -6 q12 -9 26 0 q-13 8 -26 0 Z" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' + circle(134, -5, 5, "#3a2a20", false, 0);
  else g += '<path d="M118 -4 q13 8 26 -1" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
  g += '<path d="M114 -24 q18 -8 36 -2" stroke="#3a2e26" stroke-width="5" fill="none" stroke-linecap="round"/>';
  g += o.smile ? '<path d="M150 118 q12 8 22 -2" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>' : '<path d="M152 116 q10 2 20 -1" stroke="#9a5a4a" stroke-width="2.4" fill="none"/>';
  // الودن
  g += E(4, 22, 22, 34, SKINB, 2.4) + '<path d="M4 2 q12 6 8 24 q-4 12 -12 10" stroke="' + INK + '" stroke-width="1.8" fill="none"/>';
  // الشعر اللي ورا وعلى الجناب (ثابت)
  g += shape(FRINGE, "#3a2e26", false, 2.2) + hairStrokes(3, [[-120, -50], [-140, 0], [-120, 50], [-90, 80], [-60, -80], [-10, -70], [20, -40], [-100, -10]], "#6a5444");
  // الشعر اللي فوق
  var tp = o.top == null ? 0.15 : o.top;
  if (tp > 0) g += op(tp, shape(TOPH, "#3a2e26", false, 2.2) + hairStrokes(9, [[120, -120], [80, -160], [20, -176], [-40, -170], [-100, -140], [60, -110]], "#6a5444"));
  if (o.shine !== 0) g += op(1 - tp, '<path d="M40 -170 q50 0 80 40" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".6"/>');
  // المنطقة المانحة
  if (o.donor > 0) g += op(o.donor, '<path d="' + DONOR + '" fill="' + GREENG + '" opacity="' + f(0.35 + 0.15 * Math.sin(t * 3)) + '"/><path d="' + DONOR + '" fill="none" stroke="' + OLIVE + '" stroke-width="4" stroke-dasharray="12 8"/>');
  if (o.shield > 0) g += op(o.shield, '<path d="M-176 -60 C-196 0 -186 70 -150 120" stroke="' + OLIVE + '" stroke-width="10" fill="none" stroke-linecap="round"/>');
  // فتحات الاستخراج الصغيرة
  if (o.dots > 0) { var P = donorPts(60), n = Math.floor(P.length * clamp(o.dots)); for (var i = 0; i < n; i++) g += circle(P[i][0], P[i][1], 3.2, "#e9b9a0", false, 1); }
  // الزرع قدام
  if (o.imp > 0) { var Q = topPts(70), m = Math.floor(Q.length * clamp(o.imp)); for (var j = 0; j < m; j++) g += line(Q[j][0], Q[j][1], Q[j][0] + 7, Q[j][1] - 9, "#3a2e26", 2.6); }
  // الهرمون نازل على فوق وقدام
  if (o.dht > 0) for (var k = 0; k < 10; k++) { var p = (t * 0.45 + k / 10) % 1, xx = lerp(-180, 170, hash(k * 4.4)), y0 = -320, yy = lerp(y0, -150 - (xx > -60 ? 20 : 0), p);
    var back = xx < 30 && xx > -170, hit = p > 0.85;
    if (back && o.shield > 0) { var q = p < 0.7 ? p / 0.7 : 1 - (p - 0.7) / 0.3 * 0.6; yy = lerp(y0, -120, q); }
    g += dhtDot(xx, yy, o.dht * (hit && !back ? 1 - (p - 0.85) / 0.15 : 1), k % 4 === 0); }
  if (o.numb > 0) g += op(o.numb, sparkle(-70, 10, t, 1, 6, 70));
  return G(x, y, s, g);
}

// ══════════════ وحدة شعر (جذر + شعرات) لوحدها ══════════════
function graft(x, y, s, n, rot, green) {
  var g = shape("M-14 0 C-16 -40 -12 -80 -10 -110 L10 -110 C12 -80 16 -40 14 0 C14 14 8 22 0 22 C-8 22 -14 14 -14 0 Z", green ? "#dfe9c6" : SHEATH, false, 2.2);
  g += E(0, 8, 12, 14, green ? "#cfe0a8" : BULB, 2) + circle(0, 12, 5, PAP, false, 1);
  for (var i = 0; i < n; i++) { var dx = (i - (n - 1) / 2) * 7; g += '<path d="M' + f(dx * 0.4) + ' 0 L' + f(dx * 0.6) + ' -110 Q' + f(dx * 1.4 + 10) + ' -170 ' + f(dx * 2.2 + 26) + ' -220" stroke="' + HAIR + '" stroke-width="4" fill="none" stroke-linecap="round"/>'; }
  return G(x, y, s, g, rot || 0);
}
// الإبرة لوحدها كبيرة (منظر جانبي)
function punchBig(x, y, s, t) {
  var g = R(-26, -330, 52, 200, "#7d8a93", 2.6, 10) + '<rect x="-26" y="-330" width="52" height="200" fill="url(#hatch)" opacity=".5"/>';
  g += R(-12, -130, 24, 120, "#d7dde0", 2.4) + line(-4, -126, -4, -20, "#fff", 2, ' opacity=".8"');
  g += '<path d="M-12 -10 L-12 0 L-6 -6 L0 2 L6 -6 L12 0 L12 -10" fill="#d7dde0" stroke="' + INK + '" stroke-width="2"/>';
  for (var k = 0; k < 5; k++) { var q = (k / 5 + t * 0.8) % 1; g += line(-12, -128 + q * 110, 12, -120 + q * 110, "#8b9499", 1.5, ' opacity=".7"'); }
  return G(x, y, s, g);
}
// طبق المحلول
function dish(x, y, s, t, n, ice) {
  var g = E(0, 30, 200, 52, "#c9d3d6", 3) + E(0, 10, 190, 46, SAL, 2.4);
  g += '<path d="M-170 6 q40 -8 80 0 t80 0 t80 0 t80 0" stroke="#fff" stroke-width="2.4" fill="none" opacity="' + f(0.5 + 0.3 * Math.sin(t * 3)) + '"/>';
  for (var i = 0; i < n; i++) { var a = hash(i * 3.7), b = hash(i * 9.1 + 2); g += G(lerp(-140, 140, a), lerp(-4, 28, b), 0.3, graft(0, 0, 1, 1 + (i % 4), 80 + b * 30)); }
  g += '<ellipse cx="0" cy="10" rx="190" ry="46" fill="' + SAL + '" opacity=".5"/>';
  if (ice) for (var k = 0; k < 3; k++) g += T("❄", -120 + k * 120, -60 - 8 * Math.sin(t * 2 + k), 40, BLUE, 700);
  return G(x, y, s, g);
}
// الراس من قدام (لخط الشعر)
function headFront(x, y, s, o) {
  o = o || {}; var t = o.t || 0, g = "";
  g += shape("M-60 150 L-70 300 L70 300 L60 150 Z", SKINB, false, 2.4);
  g += E(-150, 20, 26, 44, SKINB, 2.4) + E(150, 20, 26, 44, SKINB, 2.4);
  g += shape("M0 -210 C100 -210 150 -130 150 -30 C150 70 110 170 0 190 C-110 170 -150 70 -150 -30 C-150 -130 -100 -210 0 -210 Z", SKINB, false, 2.8);
  // جناب
  g += shape("M-150 -40 C-158 -100 -140 -150 -110 -170 C-120 -120 -124 -80 -132 -10 Z", "#3a2e26", false, 2) + shape("M150 -40 C158 -100 140 -150 110 -170 C120 -120 124 -80 132 -10 Z", "#3a2e26", false, 2);
  // عيون وحواجب ومناخير وبق
  g += '<path d="M-78 10 q22 -14 44 0 q-22 12 -44 0 Z M34 10 q22 -14 44 0 q-22 12 -44 0 Z" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' + circle(-56, 10, 6, "#3a2a20", false, 0) + circle(56, 10, 6, "#3a2a20", false, 0);
  g += '<path d="M-84 -18 q28 -12 54 -2 M30 -20 q28 -10 54 2" stroke="#3a2e26" stroke-width="6" fill="none" stroke-linecap="round"/>';
  g += '<path d="M0 20 L-12 76 Q0 84 12 76" stroke="' + INK + '" stroke-width="2.2" fill="none"/><path d="M-34 120 q34 18 68 0" stroke="#9a5a4a" stroke-width="3" fill="none" stroke-linecap="round"/>';
  // خط الشعر: وحدات شعرة واحدة في الحرف، وورا وحدات أكتر
  var line1 = [], k1 = clamp(o.front || 0), k2 = clamp(o.back || 0);
  for (var i = 0; i < 22; i++) { var a = i / 21, xx = lerp(-118, 118, a), yy = -112 - 30 * Math.sin(a * Math.PI) + 6 * Math.cos(a * 12); line1.push([xx, yy]); }
  for (var r = 1; r < 3; r++) for (var j = 0; j < 16; j++) { var b = j / 15, p = ((r - 1) * 16 + j) / 32; if (p > k2) continue; var bx = lerp(-100, 100, b) + (r % 2) * 6, by = -112 - 30 * Math.sin(b * Math.PI) - r * 18; var n = r + 1; for (var q = 0; q < n; q++) g += line(bx + q * 4 - 4, by, bx + q * 4, by - 12, "#3a2e26", 2.2); }
  line1.forEach(function (p, i) { if (i / 22 >= k1) return; g += line(p[0], p[1], p[0] + 2, p[1] - 12, "#3a2e26", 2.2) + op(o.dotHL || 0, circle(p[0], p[1] + 2, 3, ORANGE, false, 0)); });
  return G(x, y, s, g);
}
function clockC(x, y, r, frac, t) { var a = frac * 6.283 - 1.5708, s = circle(x, y, r, "#f8f2e4", false, 3.4); for (var i = 0; i < 12; i++) { var b = i / 12 * 6.283; s += line(x + Math.cos(b) * r * 0.82, y + Math.sin(b) * r * 0.82, x + Math.cos(b) * r * 0.94, y + Math.sin(b) * r * 0.94, INK, 2.6); } s += line(x, y, x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, INK, 6) + line(x, y, x + Math.cos(a * 12) * r * 0.8, y + Math.sin(a * 12) * r * 0.8, ORANGE, 3.4) + circle(x, y, 6, INK, false, 0); return s; }
function mirror(x, y, w, h) { return R(x - w / 2 - 12, y - h / 2 - 12, w + 24, h + 24, "#8a6a43", 2.6, 10) + R(x - w / 2, y - h / 2, w, h, "#dfe9ee", 2.2, 6) + '<path d="M' + f(x - w / 2 + 20) + ' ' + f(y - h / 2 + 60) + ' l60 -50 M' + f(x - w / 2 + 20) + ' ' + f(y - h / 2 + 110) + ' l90 -80" stroke="#fff" stroke-width="6" opacity=".7"/>'; }
function chair(x, y, s) { return G(x, y, s, shape("M-120 0 L80 -10 L90 20 L-110 30 Z", "#5e7d8c", true, 2.4) + shape("M-120 0 L-170 -160 L-140 -170 L-96 4 Z", "#5e7d8c", true, 2.4) + R(-20, 24, 20, 120, "#9aa3a8", 2.2) + R(-80, 140, 140, 16, "#9aa3a8", 2.2, 6)); }
function syringe(x, y, s, rot, k) { return G(x, y, s, R(0, -12, 120, 24, "#e9f1f3", 2.2, 4) + R(120, -18, 14, 36, "#9aa3a8", 2) + R(134, -4, 60, 8, "#b9bcc0", 1.6) + R(6, -10, 80 * (1 - (k || 0)), 20, "#bfe0ea", 0) + line(-6, 0, -50, 0, INK, 2.4), rot); }
function sepiaCard() { return '<rect x="-600" y="-600" width="1840" height="2400" fill="#efe2c4"/><rect x="-600" y="-600" width="1840" height="2400" fill="url(#hatch)" opacity=".25"/>'; }
function skyline(x, y, s) { var g = "", B = [[-260, 140], [-210, 220], [-160, 170], [-110, 300], [-60, 200], [-10, 360], [40, 240], [90, 190], [140, 280], [190, 160], [240, 210]]; B.forEach(function (b, i) { g += R(b[0], -b[1], 46, b[1], i === 5 ? "#9aa3a8" : "#b8b0a0", 2.2) + '<rect x="' + b[0] + '" y="' + (-b[1]) + '" width="46" height="' + b[1] + '" fill="url(#hatch)" opacity=".4"/>'; for (var w = 0; w < b[1] / 40 - 1; w++) g += R(b[0] + 10, -b[1] + 20 + w * 40, 8, 12, "#f2d98a", 0) + R(b[0] + 28, -b[1] + 20 + w * 40, 8, 12, "#f2d98a", 0); }); g += '<path d="M-10 -360 L13 -420 L36 -360" fill="#9aa3a8" stroke="' + INK + '" stroke-width="2"/>'; return G(x, y, s, g); }
function blast(x, y, s, t, k) { if (k <= 0) return ""; var g = "", P = []; for (var i = 0; i < 16; i++) { var a = i / 16 * 6.283, r = i % 2 ? 50 : 100 + 10 * Math.sin(t * 9 + i); P.push([Math.cos(a) * r, Math.sin(a) * r]); } g += shape(poly(P) + " Z", "#e8a24a", false, 2.6) + circle(0, 0, 40, "#f2d98a", false, 2); return G(x, y, s * pop(k), g); }

// ══════════════ المشاهد ══════════════
var PT = { who: "bald", shirt: "#7a9a6a", shirtD: "#5e7d52", tee: 1, collar: 0 };   // المريض: صلعة من فوق، تيشيرت أخضر
var DOCO = { who: "fikri", shirt: "#6f9f94", shirtD: "#4f7d72", pants: "#4f7d72", pantsD: "#3e665c", tee: 1, collar: 0 };   // فكري الدكتور بلبس العمليات

// 0: المريض قدام المراية بيبص على مقدمة راسه
shot(0, camMove([330, 520, 1.0], [330, 470, 1.15]), function (u, d, t) {
  var g = paper() + R(-600, 860, 1840, 600, "#e6d6b6", 0) + line(-600, 860, 1240, 860, INK, 3);
  g += mirror(500, 560, 220, 460);
  var P = reach(250, 830, 3.4, POSE.STAND, false, 300, 530, 1);
  g += clipD("M390 330 H610 V790 H390 Z", person(560, 830, 3.4, POSE.STAND, Object.assign({ flip: 1 }, PT)));
  g += person(250, 830, 3.4, P, PT);
  g += ring(282, 512, 50, t, ease((u - 0.6) / 0.8)) + qMark(110, 380, (u - 1.4) / 0.6, t, 0.7);
  return g;
});
// 1: سهم من ورا لقدام + علامة طول العمر
shot(1, camPush(320, 500, 1.0, 1.08), function (u, d, t) {
  var g = paper() + headSide(300, 560, 1.25, { t: t, top: 0.1, donor: ease(u / 0.6) * 0.6 });
  var A = [[180, 540], [190, 300], [330, 250], [460, 330]], p = ease((u - 0.3) / 1.2);
  if (p > 0) { var pts = []; for (var i = 0; i <= 20; i++) pts.push(along(A, i / 20 * p)); g += '<path d="' + smooth(pts) + '" stroke="' + ORANGE + '" stroke-width="7" stroke-dasharray="16 10" fill="none" stroke-linecap="round"/>'; var e = along(A, p); g += circle(e[0], e[1], 12, ORANGE, false, 2); }
  g += tag("طول العمر؟", 320, 900, (u - 1.6) / 0.6, ORANGE, 34) + qMark(520, 170, (u - 1.2) / 0.6, t, 0.6);
  return g;
});
// 2: القطاع: هرمون DHT في الدم واصل للبصيلات
shot(2, camMove([320, 560, 1.15], [320, 600, 1.0]), function (u, d, t) {
  var g = scalpSec({ t: t, dht: ease((u - 0.4) / 0.8), fol: function (i) { return {}; } });
  g += label(300, 220, 470, 140, "شعرة", OLIVE, ease((u - 0.3) / 0.8)) + label(212, 640, 70, 760, "بصيلة", OLIVE, ease((u - 0.8) / 0.8)) + label(560, SY + 236, 470, 960, "الدم", VES, ease((u - 1.2) / 0.8));
  g += nb("DHT", 320, 120, (u - 1.6) / 0.6, 26);
  return g;
});
// 3: البصيلة بتنكمش والشعرة ترفع وتقصر لحد ما تختفي
shot(3, camMove([320, 600, 1.0], [330, 560, 1.25]), function (u, d, t) {
  var k = ease((u - 0.4) / (d - 1.2));
  var g = scalpSec({ t: t, dht: 0.9, fol: function (i) { var m = clamp(k * 1.6 - (6 - i) * 0.08); return m > 0.97 ? { gone: 1 } : { m: m }; } });
  g += tag("بتنكمش", 320, 150, (u - 0.8) / 0.6, ORANGE, 32);
  return g;
});
// 4: المنطقة اللي ورا بين الودنين: الهرمون مش بيأثر فيها
shot(4, camMove([320, 480, 1.0], [280, 520, 1.12]), function (u, d, t) {
  var g = paper() + headSide(330, 600, 1.25, { t: t, top: 0.1, dht: 1, shield: ease((u - 1.6) / 0.6), donor: ease((u - 1.8) / 0.6) });
  g += label(200, 620, 90, 900, "ورا بين الودنين", OLIVE, ease((u - 2.2) / 0.8));
  return g;
});
// 5: تلات رؤوس بدرجات صلع مختلفة، واللي ورا ثابت
shot(5, camPan(300, 340, 520, 1.0), function (u, d, t) {
  var g = paper(), tops = [0.75, 0.35, 0];
  tops.forEach(function (tp, i) { var k = pop((u - 0.2 - i * 0.5) / 0.6); if (k <= 0) return; g += G(130 + i * 190, 380 + (i % 2) * 300, k, headSide(0, 0, 0.7, { t: t + i, top: tp, donor: ease((u - 2.4) / 0.6) })); });
  g += tag("ورا وعلى الجناب ✓", 320, 950, (u - 3) / 0.6, OLIVE, 30);
  return g;
});
// 6: المنطقة المانحة
shot(6, camMove([320, 520, 1.0], [250, 560, 1.3]), function (u, d, t) {
  var g = paper() + headSide(330, 600, 1.25, { t: t, top: 0.1, donor: ease((u - 0.3) / 0.6) });
  g += tag("المنطقة المانحة", 300, 920, (u - 2.4) / 0.6, OLIVE, 34);
  return g;
});
// 7: البنج الموضعي والمريض صاحي
shot(7, camMove([320, 540, 1.0], [300, 520, 1.1]), function (u, d, t) {
  var k = ease((u - 0.4) / 1.2);
  var g = paper() + headSide(340, 580, 1.25, { t: t, top: 0.1, donor: 0.4, numb: ease((u - 1.6) / 0.6), smile: u > 3, eyes: 1 });
  g += syringe(lerp(40, 120, k), lerp(430, 560, k), 1.1, 30, ease((u - 1.6) / 1)) + tag("بنج موضعي", 320, 140, (u - 0.8) / 0.6, BLUE, 30);
  g += tag("صاحي 🙂", 470, 940, (u - 3.4) / 0.6, OLIVE, 30);
  return g;
});
// 8: الإبرة المجوفة أقل من مللي
shot(8, camPush(320, 520, 1.0, 1.12), function (u, d, t) {
  var g = paper() + punchBig(260, 700, 1.6, t);
  g += inset(470, 420, 120, G(0, 0, 1, circle(0, 0, 70, "#d7dde0", false, 6) + circle(0, 0, 54, PAPER, false, 3) + T("مجوفة", 0, 110, 24, INK, 800)), (u - 0.8) / 0.6);
  var k = ease((u - 1.6) / 0.6);
  g += op(k, line(220, 740, 300, 740, ORANGE, 4) + line(220, 726, 220, 754, ORANGE, 4) + line(300, 726, 300, 754, ORANGE, 4)) + nb("أقل من ١ مم", 260, 820, (u - 1.9) / 0.5, 22);
  return g;
});
// 9: الإبرة بتلف حوالين الوحدة وتطلعها بجذرها
shot(9, camMove([320, 520, 1.0], [300, 420, 1.0]), function (u, d, t) {
  var dn = ease((u - 0.2) / 1.2), up = ease((u - 2.0) / 1.4);
  var g = scalpSec({ t: t, fol: function (i) { if (i === 3) return { lift: up }; if (i === 1) return u > 3.4 ? { gone: 1, hole: 1 } : { lift: ease((u - 3.4) / 0.4) }; return {}; }, punch: up < 0.05 ? { i: 3, k: dn, spin: 1 } : null });
  g += tag("بجذرها كاملة", 320, 120, (u - 2.4) / 0.6, OLIVE, 30) + tag("واحدة واحدة", 320, 980, (u - 3.0) / 0.6, ORANGE, 28);
  return g;
});
// 10: وحدات فيها ١ و٢ و٣ و٤ شعرات + FUE
shot(10, camPush(320, 520, 1.0, 1.08), function (u, d, t) {
  var g = paper();
  for (var n = 1; n <= 4; n++) { var k = pop((u - 0.2 - (n - 1) * 0.4) / 0.5); if (k <= 0) continue; g += G(95 + (n - 1) * 150, 700, k, graft(0, 0, 1.7, n, 0)) + T(ar(n), 95 + (n - 1) * 150, 790, 44, ORANGE, 900); }
  g += nb("FUE", 320, 220, (u - 2.4) / 0.6, 30);
  return g;
});
// 11: المحلول الساقع
shot(11, camPush(320, 560, 1.0, 1.1), function (u, d, t) {
  var n = Math.floor(clamp(u / 2.2) * 12);
  var g = paper() + dish(320, 620, 1.4, t, n, u > 1.4);
  g += tag("محلول ساقع", 320, 260, (u - 1.2) / 0.6, BLUE, 32);
  return g;
});
// 12: عداد من صفر لأربع آلاف
shot(12, camPush(320, 560, 1.0, 1.06), function (u, d, t) {
  var c = counter(u, 0.3, d - 0.4, 0, 4000), g = paper();
  g += R(80, 560, 480, 260, "#d9dfe2", 3, 18) + R(96, 576, 448, 228, SAL, 2, 12);
  var n = Math.floor(clamp((u - 0.3) / (d - 0.7)) * 32);
  for (var i = 0; i < n; i++) g += G(130 + (i % 8) * 56, 620 + Math.floor(i / 8) * 50, 0.26, graft(0, 0, 1, 1 + (i % 4), 80));
  g += nb(ar(c.toLocaleString("en-US")), 320, 400, 1, 40) + T("وحدة", 320, 480, 30, INK, 800);
  return g;
});
// 13: فتحات صغيرة في الجلد الأصلع
shot(13, camMove([320, 520, 1.0], [320, 470, 1.15]), function (u, d, t) {
  var S = [60, 160, 250, 350, 440, 530].map(function (x, i) { return { x: x, k: (u - 0.8 - i * 0.35) / 0.4 }; });
  var g = scalpSec({ t: t, fol: function (i) { return { gone: 1 }; }, slits: S });
  g += tag("المنطقة الصلعا", 320, 150, (u - 0.3) / 0.6, ORANGE, 30);
  return g;
});
// 14: الزاوية والاتجاه: فتحة واقفة غلط، والصح مايلة
shot(14, camMove([320, 500, 1.0], [320, 460, 1.1]), function (u, d, t) {
  var S = [60, 160, 250, 350, 440, 530].map(function (x, i) { return { x: x, k: 1 }; });
  S.push({ x: 600, k: (u - 2.4) / 0.4, a: -90 });
  var g = scalpSec({ t: t, fol: function (i) { return { gone: 1 }; }, slits: S, guide: ease((u - 0.4) / 1.4) });
  g += crossMark(600, SY - 110, 0.8, (u - 2.8) / 0.4) + tag("زاوية واتجاه", 320, 150, (u - 0.6) / 0.6, BLUE, 30);
  return g;
});
// 15: خط الشعر من قدام: شعرة واحدة في الحرف
shot(15, camMove([320, 520, 1.0], [320, 380, 1.35]), function (u, d, t) {
  var g = paper() + headFront(320, 600, 1.4, { t: t, back: ease((u - 0.2) / 1.4), front: ease((u - 1.6) / 1.6), dotHL: ease((u - 2.6) / 0.6) });
  g += inset(470, 200, 100, G(-20, 60, 0.55, graft(0, 0, 1, 1, 0)) + T("١", 50, 40, 44, ORANGE, 900), (u - 2.4) / 0.6);
  return g;
});
// 16: ساعة بتلف بسرعة، وفكري شغال
shot(16, camPush(320, 540, 1.0, 1.06), function (u, d, t) {
  var g = paper() + R(-600, 880, 1840, 600, "#e6d6b6", 0) + line(-600, 880, 1240, 880, INK, 3);
  var PP = { tr: -160, th1: 10, sh1: 70, th2: 5, sh2: 75, ua1: 20, fa1: 10, ua2: 30, fa2: 20, hd: -20 }, hc = jw(400, 650, 2.2, PP, "C");
  g += chair(420, 700, 1.4) + person(400, 650, 2.2, PP, PT);
  var P = reach(130, 710, 2.2, POSE.STAND, false, hc[0] - 10, hc[1] - 24 + 6 * Math.sin(t * 6), 1);
  g += person(130, 710, 2.2, P, DOCO);
  g += clockC(470, 200, 100, u * 0.9, t) + nb("٦ – ٨ ساعات", 470, 360, (u - 0.6) / 0.5, 22);
  return g;
});
// 17: الشعر المزروع بيقع
shot(17, camMove([320, 520, 1.0], [320, 500, 1.1]), function (u, d, t) {
  var g = scalpSec({ t: t, fol: function (i) { var k = clamp((u - 0.8 - i * 0.15) / 0.5); return { g: 1, shed: k > 0.5 }; } });
  for (var i = 0; i < 7; i++) { var k = clamp((u - 0.8 - i * 0.15) / 1.4); if (k <= 0 || k >= 1) continue; var h = fdir(HA); g += op(1 - k, '<path d="M' + f(FX[i] + 20 * k) + ' ' + f(SY - 100 + 340 * k * k) + ' l' + f(h[0] * 150) + ' ' + f(h[1] * 150) + '" stroke="' + HAIR + '" stroke-width="6" stroke-linecap="round"/>'); }
  g += tag("بيقع!", 320, 130, (u - 1.6) / 0.5, ORANGE, 36) + nb("٢ – ٤ أسابيع", 320, 980, (u - 0.4) / 0.5, 22);
  return g;
});
// 18: البصيلة نايمة تحت الجلد
shot(18, camMove([320, 560, 1.0], [300, 640, 1.3]), function (u, d, t) {
  var g = scalpSec({ t: t, fol: function (i) { return { g: 1, shed: 1, sleep: 1 }; } });
  var dd = fdir(FA); FX.forEach(function (x, i) { if (i % 2) return; g += zzz(x - dd[0] * 230 + 20, SY - dd[1] * 230 - 30, t + i, ease((u - 0.8) / 0.6), BLUE); });
  g += tag("نايمة", 320, 1000, (u - 1.2) / 0.6, BLUE, 32);
  return g;
});
// 19: بعد تلت شهور شعر جديد، والنتيجة بعد سنة
shot(19, camPush(320, 500, 1.0, 1.06), function (u, d, t) {
  var k = ease((u - 0.3) / (d - 0.8));
  var g = paper() + headSide(320, 520, 1.15, { t: t, top: lerp(0.08, 1, ease((k - 0.25) / 0.75)), imp: k < 0.3 ? 1 : 0 });
  g += R(80, 860, 480, 40, "#ece2cc", 2.4, 20) + (k > 0.01 ? R(80, 860, 480 * k, 40, OLIVE, 2.4, 20) : "");
  g += T("٣ شهور", 80 + 480 * 0.25, 940, 24, INK, 800) + line(80 + 480 * 0.25, 852, 80 + 480 * 0.25, 908, INK, 2.4) + T("سنة", 540, 940, 26, ORANGE, 900);
  return g;
});
// 20: الشعر المزروع جايب مقاومته: الهرمون بيرتد
shot(20, camMove([320, 560, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var g = scalpSec({ t: t, dht: ease((u - 0.3) / 0.6), bounce: 1, fol: function (i) { return { g: 1 }; } });
  g += tag("مقاوم للهرمون", 320, 130, (u - 1.2) / 0.6, OLIVE, 30);
  return g;
});
// 21: أوكودا سنة ١٩٣٩
shot(21, camPush(320, 520, 1.0, 1.1), function (u, d, t) {
  var g = sepiaCard() + R(100, 260, 440, 520, "#e0cfa8", 3, 8) + R(120, 280, 400, 480, "#d6c39a", 2, 4);
  g += person(300, 700, 2.5, reach(300, 700, 2.5, POSE.STAND, false, 420, 470, 1), { who: "doc2", coat: 1, pants: "#5a4b3a", pantsD: "#4a3d30" });
  g += punchBig(432, 470, 0.4, t) + nb("١٩٣٩", 320, 860, (u - 0.6) / 0.5, 30) + tag("شوجي أوكودا", 320, 190, (u - 1.6) / 0.6, SEPD, 30);
  return g;
});
// 22: الحرب، وبعدين اتنست عشرين سنة، ونيويورك ١٩٥٩
shot(22, camPush(320, 520, 1.0, 1.06), function (u, d, t) {
  var w = clamp(u / 2.2), g = sepiaCard();
  if (u < 2.4) { g += blast(220, 520, 1, t, u / 0.4) + blast(440, 420, 0.8, t, (u - 0.5) / 0.4) + blast(360, 660, 0.7, t, (u - 1.0) / 0.4) + tag("الحرب العالمية التانية", 320, 180, (u - 0.2) / 0.6, ORANGE, 26); }
  else { var k = ease((u - 2.4) / 0.6); g += op(k, skyline(320, 820, 1.2)) + nb("نيويورك ١٩٥٩", 320, 200, (u - 2.8) / 0.5, 26) + numBox("بعد ٢٠ سنة", 320, 960, (u - 2.6) / 0.5, 22); }
  return g;
});
