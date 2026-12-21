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
  if (fik) g += '<path d="M-11 -2 C-13 -10 -8 -18 1 -18 C6 -19 11 -16 13 -11 L10 -12 L11 -9 L7 -11 L6 -8 L3 -12 L1 -8 L-2 -12 L-3 -7 L-6 -10 L-6 -4 L-9 -7 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/>' +
    '<circle cx="9.5" cy="-3" r="3.6" fill="none" stroke="' + INK + '" stroke-width="1.2"/><path d="M6 -3.3 L-2 -2" stroke="' + INK + '" stroke-width="1"/><path d="M-7 -9 L0 -3" stroke="' + ORANGE + '" stroke-width="2.2" stroke-linecap="round"/><path d="M-7 -9 l-1.4 -1.2" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/>';
  else if (o.who === "nw") {   // شعر كيرلي قصير ودقن خفيفة وشنب
    [[-10, -2], [-10.5, -7.5], [-7.5, -12.5], [-3, -16], [2, -17.5], [7, -16.5], [11, -13]].forEach(function (c) { g += circle(c[0], c[1], 4.4, HAIRC, false, 0.9); });
    g += '<path d="M-1.5 8.5 C2 12.5 8 13.6 12.6 9.6 L13.4 6.2 C11 9.6 6 10.6 2.2 8.4 C1 9 -0.4 8.8 -1.5 8.5 Z" fill="' + HAIRC + '" opacity=".9"/>' + '<path d="M10.6 5.3 q1.8 -1.1 3 0.2" stroke="' + HAIRC + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
  }
  else g += '<path d="M-11 0 C-13 -9 -7 -17 2 -17 C8 -17 12 -14 13 -9 C9 -11 4 -11 1 -8 C-2 -6 -4 -6 -5 -3 C-6 -1 -8 1 -11 0 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.2"/>' + '<path d="M13.4 2 C13 6 11 9 7.5 10" stroke="' + INK + '" stroke-width=".6" fill="none" opacity=".35"/>';
  return '<g transform="rotate(' + f(rot) + ')">' + g + '</g>';
}
function person(x, y, s, P, o) {
  o = o || {}; if (!o.who) o.who = "nw"; var nw = o.who === "nw"; if (nw) { o.belt = 0; o.collar = 0; }
  var J = joints(P), fik = o.who === "fikri", sh = o.coat ? COAT : (fik ? FSHIRT : nw ? "#a8434f" : SHIRT), pa = fik ? FPANTS : nw ? "#7d8590" : PANTS, skin = o.pale ? "#ead6c6" : SKINB, g = "";
  var shD = o.coat ? "#dcd8cc" : (fik ? "#357a75" : nw ? "#86333d" : "#44698c"), paD = fik ? "#5a4b3a" : nw ? "#636a74" : "#333e4e";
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
  if (!o.coat && !nw) for (var b = 0; b < 4; b++) g += circle(at(20 + b * 10, 11.5)[0], at(20 + b * 10, 11.5)[1], 1, INK, false, 0);
  var c1 = at(60, 8), c2 = at(54, 13), c3 = at(62, 2);
  g += o.collar === 0 ? '<path d="M' + f(c1[0]) + ' ' + f(c1[1]) + ' L' + f(c2[0]) + ' ' + f(c2[1]) + '" stroke="' + INK + '" stroke-width="1.4" fill="none"/>' : '<path d="M' + f(c3[0]) + ' ' + f(c3[1]) + ' L' + f(c2[0]) + ' ' + f(c2[1]) + ' L' + f(c1[0]) + ' ' + f(c1[1]) + ' Z" fill="' + shD + '" stroke="' + INK + '" stroke-width="1.4"/>';
  if (o.coat) { var s1 = at(58, 4), s2 = at(40, 12), s3 = at(28, 13); g += '<path d="M' + f(s1[0]) + ' ' + f(s1[1]) + ' Q' + f(s2[0]) + ' ' + f(s2[1]) + ' ' + f(s3[0]) + ' ' + f(s3[1]) + '" stroke="#444" stroke-width="2.2" fill="none"/>' + circle(s3[0], s3[1], 3.4, "#999", false, 1.2) + R(at(42, 6)[0] - 4, at(42, 6)[1] - 2, 8, 6, "#5b7fa3", 1); }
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
// reused kit (from videos/snake)
var SKINB = "#f2c7a6", HAIRC = "#2f2a26", PANTS = "#3d4a5c", BLOOD2 = "#c23b35", VEN = "#7b3f8f";
function mixC(a, b, k) { k = clamp(k); var pa = [1, 3, 5].map(function (i) { return parseInt(a.substr(i, 2), 16); }), pb = [1, 3, 5].map(function (i) { return parseInt(b.substr(i, 2), 16); });
  return "#" + pa.map(function (v, i) { var c = Math.round(lerp(v, pb[i], k)).toString(16); return c.length < 2 ? "0" + c : c; }).join(""); }
function stopwatch(x, y, s, t, k, txtv) {
  k = pop(k); if (k <= 0) return ""; var a = t * 360 / 3;
  var g = R(-14, -96, 28, 22, "#9aa3ab", 2, 4) + circle(0, 0, 80, "#fbfaf2", false, 4) + circle(0, 0, 66, "none", false, 1.4);
  for (var i = 0; i < 12; i++) { var aa = i / 12 * 6.283; g += line(Math.cos(aa) * 56, Math.sin(aa) * 56, Math.cos(aa) * 64, Math.sin(aa) * 64, INK, 2.4); }
  g += '<path d="M0 0 L' + f(Math.sin(a * Math.PI / 180) * 54) + ' ' + f(-Math.cos(a * Math.PI / 180) * 54) + '" stroke="' + ORANGE + '" stroke-width="5" stroke-linecap="round"/>' + circle(0, 0, 6, INK, false, 0);
  g += T(txtv || "60s", 0, 40, 28, ORANGE, 900);
  return G(x, y, k * s, g);
}
function ptr(px, py, lx, ly, text, col, k, sz) {
  k = clamp(k); if (k <= 0) return ""; var e = clamp(k * 1.8), ex = lerp(px, lx, e), ey = lerp(py, ly, e);
  return circle(px, py, 5, col || INK, false, 1.4) + line(px, py, ex, ey, INK, 2.2) + (k > 0.45 ? tag(text, lx, ly, (k - 0.45) / 0.4, col || INK, sz || 24) : "");
}
function qMark(x, y, k, t, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 1), circle(0, 0, 58, BONE, false, 3) + T("?", 0, 32, 90, ORANGE, 900), Math.sin((t || 0) * 3) * 8); }
function iconCard(x, y, k, inner, crossed, r) { k = pop(k); if (k <= 0) return ""; r = r || 90; var g = circle(0, 0, r, "#fbfaf2", false, 3.4) + inner; if (crossed) g += crossMark(0, 0, r / 45, crossed); return G(x, y, k, g); }
function phone(x, y, s, inner, rot) { return G(x, y, s, R(-70, -130, 140, 260, "#2b2a2a", 3, 20) + R(-60, -112, 120, 222, "#fbfaf2", 2, 8) + (inner || "") + R(-16, 116, 32, 6, "#666", 0, 3), rot || 0); }
function impactS(x, y, k) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 9; i++) { var a = i / 9 * 6.283, r0 = 16 + 26 * k, r1 = r0 + 26; s += line(x + Math.cos(a) * r0, y + Math.sin(a) * r0, x + Math.cos(a) * r1, y + Math.sin(a) * r1, ORANGE, 4); } return op(1 - k * 0.6, s); }
// ══════════════════════════════════════════════════════════════════
// "Swallowed their tongue" first aid — one scene per line (0..23), sketch style, English.
// World 640×1045, camera [x, y, zoom], centre (320, 522). Visuals are timed to the spoken words with wt(line, word).
// Shared drawing: airSec(), one side section of the head (tongue, jaw anchor, airway, tilt) for 2–6, 8, 11, 14.
// ══════════════════════════════════════════════════════════════════
var GY = 830, MS = 2.6, FL = "#ecbd9c", BRN = "#efc0b6", TONG = "#d7837b", AIRW = "#f7efe2", CARTC = "#f4cbc0", ESOC = "#d9998b", TRAC = "#f1ddd0", GREEN = "#5a9a5a", ICEB = "#4f8fb5";
var CH = {
  vic: { sh: "#e0a63c", shD: "#b98427", pa: "#4b5563", paD: "#39414d", skin: "#f3c9aa", hair: "#a4512a", shoe: "#e9e4d8" },
  res: { sh: "#3f8f8a", shD: "#2f6f6b", pa: "#8a7454", paD: "#6d5b41", skin: "#a06f4c", hair: "#211c19", shoe: "#2b2a2a" },
  hel: { sh: "#b7566b", shD: "#8f4052", pa: "#3f4f6e", paD: "#303d56", skin: "#efc3a0", hair: "#d8b45c", shoe: "#f3f0e6", long: 1 },
  eri: { sh: "#c23b35", shD: "#932b27", pa: "#f3f0e6", paD: "#d8d3c4", skin: "#f3cfb4", hair: "#d0a552", shoe: "#222", sock: "#c23b35" },
  tm:  { sh: "#4f7aa0", shD: "#3b5d7c", pa: "#f3f0e6", paD: "#d8d3c4", skin: "#8d5a3b", hair: "#1d1917", shoe: "#222", sock: "#4f7aa0" }
};
// seconds from the start of line i to the word (n-th occurrence)
function wt(i, word, n) { var W = LN[i].text.split(" "), c = 0; for (var k = 0; k < W.length; k++) if (W[k].toLowerCase().replace(/[^a-z\-']/g, "") === word && c++ === (n || 0)) return (LN[i].words ? LN[i].words[k][0] : lerp(LN[i].start, LN[i].end, k / W.length)) - LN[i].start; throw new Error("no word " + word + " in line " + i); }

// ══ people ══
function headR(o, rot) {
  var c = CH[o.who], sk = o.pale ? mixC(c.skin, "#c9c4d6", 0.45) : c.skin, eo = o.eyes == null ? 1 : o.eyes, g = "";
  if (c.long) g += '<path d="M-6 -13 C-18 -10 -19 6 -15 18 C-12 22 -5 20 -4 12 L-2 -4 Z" fill="' + c.hair + '" stroke="' + INK + '" stroke-width="1.2"/>';
  g += '<path d="M-10 -7 C-9 -14 -2 -17 4 -16 C10 -15 13 -10 13 -4 L13.5 -1 L16 3 L13.5 4 L13.5 6 C13 7 12.5 8 13 9 C12 11 10 13 6 13 C3 13 1 12 -1 10 C-4 10 -8 8 -10 4 C-12 0 -11 -4 -10 -7 Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/>';
  g += '<path d="M-3 -2 C-1 -4 2 -3 2 0 C2 3 0 5 -2 4 C-3 3 -4 1 -3 -2 Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.1"/>';
  g += eo > 0.5 ? '<path d="M6.5 -3.2 q2.6 -1.6 5 0 q-2.4 1.4 -5 0 Z" fill="#fff" stroke="' + INK + '" stroke-width=".9"/>' + circle(9.6, -3.1, 1.25, "#3a2a20", false, 0) : '<path d="M6.5 -2.8 q2.6 1.4 5 -0.2" stroke="' + INK + '" stroke-width="1.1" fill="none"/>';
  g += '<path d="M6 ' + (o.worry ? -7.3 : -6.5) + ' q3 ' + (o.worry ? -2.2 : -1.3) + ' 6.5 ' + (o.worry ? 0.6 : -0.3) + '" stroke="' + mixC(c.hair, "#000000", 0.25) + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
  g += o.mouth ? '<ellipse cx="11.6" cy="7.6" rx="1.7" ry="' + f(1.7 * o.mouth) + '" fill="#7a3a33" stroke="' + INK + '" stroke-width=".8"/>' : '<path d="M10.5 7.3 q1.6 0.5 3 -0.2" stroke="#7a4436" stroke-width="1.1" fill="none"/>';
  if (o.who === "vic") g += '<path d="M-11 1 C-14 -8 -9 -17 0 -18 C4 -20 9 -18 12 -15 C14 -13 14 -10 13 -8 C9 -11 5 -11 1 -9 C-2 -7 -5 -5 -6 -2 C-7 0 -9 1 -11 1 Z" fill="' + c.hair + '" stroke="' + INK + '" stroke-width="1.2"/>';
  else if (o.who === "res") { g += '<path d="M-11 0 C-13 -9 -7 -18 2 -18 C9 -18 13 -14 13 -9 L9 -10.5 C4 -11.5 0 -10 -2 -6 L-6 -3 L-8 1 Z" fill="' + c.hair + '" stroke="' + INK + '" stroke-width="1.2"/><path d="M-1 6 C1 11 5 13.4 9 12.6 L12.6 10.4 L12.4 9.4 C9 11 5 10 1 6 Z" fill="' + c.hair + '" opacity=".85"/>'; }
  else if (c.long) g += '<path d="M-11 0 C-13 -9 -7 -18 3 -17.5 C9 -17 13 -14 13 -9 C7 -13 2 -10 -1 -5 C-4 -2 -7 0 -11 0 Z" fill="' + c.hair + '" stroke="' + INK + '" stroke-width="1.2"/>';
  else g += '<path d="M-10 -1 C-13 -9 -7 -17 2 -17 C8 -17 12 -14 13 -10 C8 -12 3 -11 0 -8 C-3 -6 -6 -4 -7 -2 Z" fill="' + c.hair + '" stroke="' + INK + '" stroke-width="1.2"/>';
  return '<g transform="rotate(' + f(rot) + ')">' + g + '</g>';
}
function shin(a, b, col) { var m = [lerp(a[0], b[0], 0.12), lerp(a[1], b[1], 0.12)]; return '<path d="' + taperPath(m, b, 13, 9.5) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>'; }
function person(x, y, s, P, o) {
  o = o || {}; var c = CH[o.who], J = joints(P), sk = o.pale ? mixC(c.skin, "#c9c4d6", 0.3) : c.skin, g = "";
  g += limb2(J.S, J.E2, J.W2, 10, 8.5, 7, c.shD) + handR(J.W2, P.fa2, mixC(sk, "#000000", 0.08));
  g += limb2(J.H, J.K2, J.A2, 18, 13, 9, c.paD) + (c.sock ? shin(J.K2, J.A2, mixC(c.sock, "#000000", 0.12)) : "") + shoeR(J.A2, P.sh2 - (o.kneel ? 0 : 90), c.shoe);
  var ax = dir(P.tr), fw = dir(P.tr + 90), at = function (u, v) { return [J.H[0] + ax[0] * u + fw[0] * v, J.H[1] + ax[1] * u + fw[1] * v]; }, cu = (o.chest || 0) * 5;
  var tp = [[0, -12], [12, -12], [24, -10], [40, -13], [52, -13], [60, -10], [63, 9], [56, 13 + cu], [44, 14.5 + cu], [30, 12 + cu * 0.6], [16, 11.5], [4, 12], [-3, 8]].map(function (q) { return at(q[0], q[1]); }), d = smoothP(tp.concat([tp[0]])) + " Z";
  g += '<path d="' + d + '" fill="' + c.sh + '" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/><path d="' + d + '" fill="url(#hatch)" opacity=".35"/>';
  g += '<path d="' + smoothP([at(8, -12.5), at(0, -12.5), at(-6, -9), at(-6, 9), at(0, 12.5), at(8, 12)]) + ' Z" fill="' + c.pa + '" stroke="' + INK + '" stroke-width="2"/>';
  g += '<path d="' + taperPath(at(60, 1), add(J.N, P.tr, 2), 11, 9.5) + '" fill="' + sk + '" stroke="' + INK + '" stroke-width="1.6"/>' + G(J.C[0], J.C[1], 1, headR(o, P.tr + 90 + P.hd));
  g += limb2(J.H, J.K1, J.A1, 19, 13.5, 9.5, c.pa) + (c.sock ? shin(J.K1, J.A1, c.sock) : "") + shoeR(J.A1, P.sh1 - (o.kneel ? 0 : 90), c.shoe) + limb2(J.S, J.E1, J.W1, 10.5, 9, 7.2, c.sh) + handR(J.W1, P.fa1, sk);
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * (o.flip ? -1 : 1)) + ' ' + f(s) + ')">' + g + '</g>';
}
// near/far hand to a point given in the person's own units
function ikArm(P, T, far) { var J = joints(P), S = J.S, dx = T[0] - S[0], dy = T[1] - S[1], dd = Math.max(6, Math.min(Math.hypot(dx, dy), LEN.ua + LEN.fa - 0.6)), a0 = Math.atan2(dy, dx) * 180 / Math.PI;
  var al = Math.acos(Math.max(-1, Math.min(1, (LEN.ua * LEN.ua + dd * dd - LEN.fa * LEN.fa) / (2 * LEN.ua * dd)))) * 180 / Math.PI, ua = a0 + al, E1 = add(S, ua, LEN.ua), fa = Math.atan2(T[1] - E1[1], T[0] - E1[0]) * 180 / Math.PI, o = {}; for (var k in P) o[k] = P[k]; if (far) { o.ua2 = ua; o.fa2 = fa; } else { o.ua1 = ua; o.fa1 = fa; } return o; }
function toW(x, y, s, flip, T) { return [(T[0] - x) / s * (flip ? -1 : 1), (T[1] - y) / s]; }
POSE.RUN1 = { tr: -78, th1: 40, sh1: 100, th2: 120, sh2: 170, ua1: 140, fa1: 50, ua2: 40, fa2: -40, hd: 0 };
POSE.RUN2 = { tr: -78, th1: 120, sh1: 170, th2: 40, sh2: 100, ua1: 40, fa1: -40, ua2: 140, fa2: 50, hd: 0 };
POSE.KN = { tr: -62, th1: 60, sh1: 175, th2: 72, sh2: 180, ua1: 60, fa1: 30, ua2: 70, fa2: 40, hd: 20 };
POSE.EAR = { tr: 8, th1: 72, sh1: 178, th2: 84, sh2: 182, ua1: 70, fa1: 60, ua2: 60, fa2: 60, hd: 34 };
POSE.CP = { tr: -40, th1: 72, sh1: 178, th2: 84, sh2: 182, ua1: 80, fa1: 80, ua2: 76, fa2: 76, hd: 28 };
function runP(t, sp) { return lerpPose(POSE.RUN1, POSE.RUN2, 0.5 + 0.5 * Math.sin(t * (sp || 9))); }
var VX = 410, VY = GY - 34, STH = 90 * MS + 12;   // the victim lying: hip point; standing hip height
function lying(t, o) { o = o || {}; o.who = o.who || "vic"; if (o.eyes == null) o.eyes = 0; return person(o.x || VX, VY, MS, o.P || POSE.LIE, o); }
var MOU = [VX - (60 + 7 + 12) * MS + 7 * MS, VY - 13 * MS], CHE = [VX - 38 * MS, VY - 15 * MS];

// ══ places ══
function park(t, o) {
  o = o || {}; var s = paper();
  for (var c = 0; c < 2; c++) { var cx = wrap(60 + c * 400 + t * 12, -200, 840); s += shape("M" + f(cx) + " 250 c10 -26 44 -26 54 -6 c18 -10 40 4 34 22 h-96 c-12 0 -12 -16 8 -16 Z", "#fbfaf2", false, 1.8); }
  s += shape("M-600 " + (GY - 110) + " C-200 " + (GY - 190) + " 60 " + (GY - 130) + " 240 " + (GY - 170) + " C420 " + (GY - 210) + " 700 " + (GY - 130) + " 1240 " + (GY - 170) + " V" + GY + " H-600 Z", "#c9d2a4", true, 2);
  [[40, 1.1], [600, 1.25], [-190, 1], [850, 1.1]].forEach(function (q, i) { var sw = Math.sin(t * 1.4 + i) * 4; s += G(q[0], GY - 70, q[1], R(-12, -120, 24, 130, "#9a6a3e", 2.4, 4) + shape("M" + f(-80 + sw) + " -130 C" + f(-110 + sw) + " -190 -70 -240 " + f(-30 + sw) + " -236 C-10 -280 60 -270 " + f(66 + sw) + " -226 C110 -210 110 -140 " + f(70 + sw) + " -124 C30 -104 -50 -104 " + f(-80 + sw) + " -130 Z", "#8fa65a", true, 2.4)); });
  s += R(-600, GY - 70, 1840, 800, "#b9c48a", 2.4, 0) + R(-600, GY - 30, 1840, 90, "#dccfae", 2.2, 0) + '<rect x="-600" y="' + (GY - 30) + '" width="1840" height="90" fill="url(#soilDots)" opacity=".6"/>';
  for (var j = 0; j < 8; j++) { var x = -60 + j * 105 + hash(j) * 40, w = Math.sin(t * 2 + j) * 4; s += '<path d="M' + f(x) + ' ' + (GY + 120) + ' q' + f(-6 + w) + ' -22 ' + f(-10 + w) + ' -30 M' + f(x) + ' ' + (GY + 120) + ' q' + f(w) + ' -26 ' + f(2 + w) + ' -36 M' + f(x) + ' ' + (GY + 120) + ' q' + f(6 + w) + ' -20 ' + f(12 + w) + ' -26" stroke="' + OLIVE + '" stroke-width="3" fill="none" stroke-linecap="round"/>'; }
  return s;
}
function stadium(t) {
  var s = R(-600, -600, 1840, 2400, "#33415a", 0, 0);
  s += shape("M-600 380 Q320 300 1240 380 V640 H-600 Z", "#5b6680", false, 2.6);
  for (var r = 0; r < 6; r++) for (var i = 0; i < 26; i++) { var x = -30 + i * 28 + (r % 2) * 14, y = 392 + r * 38 + Math.sin(t * 5 + i * 1.7 + r) * 3; s += circle(x, y, 9, ["#c23b35", "#f3f0e6", "#d9a57f", "#e0a63c", "#4f7aa0"][Math.floor(hash(i * 7 + r) * 5)], false, 1.2); }
  [90, 550].forEach(function (x, k) { s += line(x, 330, x, 200, INK, 8) + R(x - 56, 150, 112, 60, "#2b2f38", 2.6, 6); for (var i = 0; i < 6; i++) s += circle(x - 36 + (i % 3) * 36, 168 + Math.floor(i / 3) * 24, 9, Math.sin(t * 9 + i * 2 + k) > -0.7 ? "#fff3c8" : "#c9b98a", false, 1.2); s += circle(x, 180, 110, "url(#glowW)", false, 0); });
  s += R(-600, 620, 1840, 40, "#e9e4d6", 2.4, 0) + R(-600, GY - 170, 1840, 1200, "#7f9e55", 2.4, 0);
  for (var b = 0; b < 8; b++) if (b % 2) s += R(-600 + b * 230, GY - 170, 230, 1200, "#8fae62", 0, 0);
  return s + '<path d="M-600 ' + (GY - 100) + ' H1240" stroke="#f3f0e6" stroke-width="5"/><ellipse cx="320" cy="' + (GY + 60) + '" rx="330" ry="80" fill="none" stroke="#f3f0e6" stroke-width="5"/>';
}

// ══ the shared side section of the head (face to the right, upright). Local units ≈ 500 tall.
// o: {x, y, s, rot, flip, b (tongue back 0..1, <0 = forward), tilt (deg, head only), wob, air (0..1), block, floor/jaw glow, skin, reveal, mouth, vomit, lift}
var HO = "M-62 328 C-74 296 -150 260 -190 170 C-250 60 -230 -150 -100 -230 C0 -285 130 -240 160 -150 C172 -115 178 -85 170 -62 C190 -20 230 15 252 42 C258 52 250 66 232 68 C220 70 210 66 200 72 C208 84 214 96 212 106 C206 114 200 118 198 124 C206 132 210 142 204 152 C196 164 200 186 186 208 C160 230 110 232 80 240 C62 260 58 300 58 328";
var PIV = [-10, 320];
function rot2(p, a) { a = a * Math.PI / 180; return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)]; }
function secPt(o, p, neck) { if (!neck && o.tilt) { var q = rot2([p[0] - PIV[0], p[1] - PIV[1]], -o.tilt); p = [q[0] + PIV[0], q[1] + PIV[1]]; } var z = rot2([p[0] * (o.flip ? -1 : 1), p[1]], o.rot || 0); return [o.x + z[0] * o.s, o.y + z[1] * o.s]; }
function tongueD(b, w) { var F = Math.max(0, b); return "M" + f(192 - 34 * b) + " " + f(131 + 3 * w) + " C" + f(170 - 30 * b) + " " + f(116 + 4 * F + 5 * w) + " " + f(100 - 30 * b) + " " + f(105 + 8 * F - 5 * w) + " " + f(40 - 36 * b) + " " + f(112 + 6 * F + 4 * w) + " C" + f(2 - 40 * b) + " " + f(120 + 4 * F) + " " + f(-12 - 42 * b) + " 150 " + f(-14 - 43 * b) + " 188 C" + f(-14 - 40 * b) + " 210 " + f(-6 - 26 * b) + " 222 0 226 L60 238 C110 222 160 172 " + f(192 - 34 * b) + " 143 Z"; }
var AIRP = [[242, 66], [200, 58], [130, 52], [40, 50], [-20, 62], [-36, 110], [-37, 180], [-34, 226], [-6, 254], [14, 290], [22, 330], [30, 420], [36, 620], [36, 900]];
function airSec(o, t) {
  var b = o.b || 0, w = o.wob ? Math.sin(t * 7) * o.wob : 0, X = "", N = "";
  // neck (does not tilt)
  var nk = "M-62 300 L-66 900 L64 900 L58 300 Z", y;
  N += '<path d="' + nk + '" fill="' + FL + '"/><path d="' + nk + '" fill="url(#hatch)" opacity=".15"/><path d="M-62 330 L-66 900 M58 330 L64 900" stroke="' + INK + '" stroke-width="2.6"/>';
  if (!o.skin && !(o.reveal < 0.55)) { for (y = 334; y < 900; y += 42) N += R(-52 - 4, y, 34, 34, BONE, 2, 6) + R(-53, y + 34, 28, 8, "#e9c9a0", 1.2, 3); N += R(-16, 326, 16, 580, ESOC, 1.8, 0) + shape("M4 326 L42 326 L50 900 L12 900 Z", TRAC, false, 2); for (y = 344; y < 900; y += 24) N += line(6 + (y - 326) * 0.014, y, 42 + (y - 326) * 0.014, y, "#c9b08a", 3); }
  // hair + outside
  var hair = "M168 -140 C150 -262 0 -308 -112 -248 C-232 -184 -262 -20 -206 120 C-196 60 -190 20 -160 -20 C-120 -90 -40 -190 60 -196 C110 -200 150 -176 168 -140 Z";
  var out = '<path d="' + HO + '" fill="' + FL + '"/><path d="' + HO + '" fill="url(#hatch)" opacity=".14"/><path d="' + HO + '" stroke="' + INK + '" stroke-width="2.8" fill="none" stroke-linejoin="round"/>';
  var S = '<path d="' + hair + '" fill="' + CH.vic.hair + '" stroke="' + INK + '" stroke-width="2.4"/>' + out;
  X += S;
  var br = "M150 -80 C160 -170 90 -245 -40 -238 C-160 -230 -215 -120 -200 10 C-192 60 -150 84 -110 62 C-60 32 -20 -30 40 -52 C90 -68 130 -60 150 -80 Z";
  X += '<path d="' + br + '" fill="none" stroke="' + INK + '" stroke-width="20"/><path d="' + br + '" fill="' + BONE + '" stroke="' + BONE + '" stroke-width="16"/>' + shape(br, BRN, false, 2);
  [[-150, -120, 60], [-80, -190, 70], [10, -200, 60], [80, -160, 50], [-160, -40, 50], [-90, -90, 70], [0, -120, 60], [70, -100, 40], [-120, 10, 40]].forEach(function (q) { X += '<path d="M' + (q[0] - q[2] / 2) + ' ' + q[1] + ' q' + q[2] / 4 + ' -14 ' + q[2] / 2 + ' 0 q' + q[2] / 4 + ' 14 ' + q[2] / 2 + ' 0" stroke="#b9786c" stroke-width="2.2" fill="none" opacity=".75"/>'; });
  // airway cavity: nose, mouth, throat
  X += shape("M-30 -10 C40 -34 130 -30 178 -34 C200 0 226 24 240 50 L230 68 L206 72 L200 122 L196 146 L60 236 L10 240 L30 330 L-20 330 L-60 250 L-58 60 C-54 20 -44 0 -30 -10 Z", AIRW, false, 1.6);
  X += '<path d="M150 -14 C120 -20 90 -8 60 -8 M168 14 C130 6 90 18 50 14 M196 38 C150 32 100 42 46 36" stroke="#e0a194" stroke-width="9" fill="none" stroke-linecap="round"/>';
  X += '<path d="M-62 40 L-92 40 L-84 330 L-56 330 L-60 250 Z" fill="#e8bfae" stroke="' + INK + '" stroke-width="1.6"/>';
  for (y = 40; y < 330; y += 42) X += R(-132 + (y - 40) * 0.24, y, 40, 34, BONE, 2, 6);
  // epiglottis, windpipe top, food pipe top
  X += shape("M4 246 L40 236 L42 332 L4 332 Z", TRAC, false, 2) + line(6, 268, 40, 262, "#c9b08a", 3) + line(6, 292, 41, 288, "#c9b08a", 3) + line(5, 316, 42, 314, "#c9b08a", 3) + shape("M-34 262 L-10 256 L0 332 L-20 332 Z", ESOC, false, 1.8);
  X += shape("M8 240 C" + f(-10 - 20 * Math.max(0, b)) + " 226 " + f(-16 - 24 * Math.max(0, b)) + " 212 " + f(-10 - 24 * Math.max(0, b)) + " 200 C-6 212 0 226 10 236 Z", CARTC, false, 1.8);
  // palate, uvula
  X += shape("M202 72 C150 78 60 80 20 74 L20 86 C60 91 150 90 198 88 Z", BONE, true, 2) + shape("M20 74 C0 76 -14 88 -20 106 C-19 116 -10 114 -6 106 C0 96 8 88 20 86 Z", "#e4a59a", false, 1.8);
  // tongue + the fan of muscle that anchors it to the jaw
  X += shape(tongueD(b, w), TONG, true, 2.4);
  for (var i = 0; i < 7; i++) { var a = i / 6, ex = lerp(20 - 40 * b, 165 - 34 * b, a), ey = lerp(186, 140, a) - 26 * Math.sin(a * Math.PI) + 4 * w; X += '<path d="M168 196 Q' + f(lerp(90, 168, a)) + ' ' + f(lerp(214, 170, a)) + ' ' + f(ex) + ' ' + f(ey) + '" stroke="#a94f48" stroke-width="2.4" fill="none" opacity=".75"/>'; }
  X += shape("M60 238 C100 236 150 226 176 212 L168 198 C140 214 100 224 60 224 Z", "#c96f64", true, 1.6);   // floor of the mouth
  X += shape("M182 148 C194 176 190 206 172 214 C160 214 156 204 162 194 C170 182 172 166 170 150 Z", BONE, true, 2);   // jaw bone in section
  X += R(186, 88, 10, 28, "#fbfaf2", 1.6, 3) + R(178, 124, 10, 26, "#fbfaf2", 1.6, 3);
  if (o.floor) X += op(o.floor * (0.7 + 0.3 * Math.sin(t * 7)), '<path d="M60 236 C100 234 150 224 174 208" stroke="' + ORANGE + '" stroke-width="13" fill="none" stroke-linecap="round"/>');
  if (o.jaw) X += op(o.jaw * (0.7 + 0.3 * Math.sin(t * 7)), '<path d="M182 154 C190 178 186 200 170 206" stroke="' + BLUE + '" stroke-width="13" fill="none" stroke-linecap="round"/>');
  if (o.block) X += op(o.block, circle(-40, 188, 40 + 5 * Math.sin(t * 7), "none", false, 0) + '<circle cx="-42" cy="190" r="' + f(42 + 4 * Math.sin(t * 7)) + '" fill="none" stroke="' + BLOOD2 + '" stroke-width="6"/>');
  // from outside
  if (o.skin || o.reveal != null) {
    S += E(-46, -8, 26, 40, FL, 2.2) + '<path d="M-40 -30 C-58 -24 -60 10 -44 18" stroke="' + INK + '" stroke-width="2" fill="none"/>' + '<path d="M126 -84 Q146 -70 168 -86" stroke="' + INK + '" stroke-width="3" fill="none"/><path d="M130 -78 l-4 8 M144 -74 l-1 9 M158 -77 l4 8" stroke="' + INK + '" stroke-width="2"/>' + '<path d="M122 -112 Q148 -124 176 -112" stroke="' + mixC(CH.vic.hair, "#000000", 0.2) + '" stroke-width="8" fill="none" stroke-linecap="round"/>';
    S += '<path d="M214 58 C222 64 232 62 236 56" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' + (o.mouth ? shape("M200 " + f(116 - 4 * o.mouth) + " C182 " + f(118 - 4 * o.mouth) + " 172 122 166 126 C176 " + f(130 + 6 * o.mouth) + " 190 " + f(132 + 8 * o.mouth) + " 202 " + f(130 + 6 * o.mouth) + " Z", "#7a3a33", false, 2) : '<path d="M176 122 Q188 127 199 123" stroke="#8a4a3a" stroke-width="3" fill="none"/>');
    if (o.reveal != null) { var rr = o.reveal * 620; var id = "rv" + (++CLIPN); X = S + '<clipPath id="' + id + '"><circle cx="60" cy="150" r="' + f(Math.max(0.1, rr)) + '"/></clipPath><g clip-path="url(#' + id + ')">' + X + '</g>' + (rr > 1 && rr < 560 ? '<circle cx="60" cy="150" r="' + f(rr) + '" fill="none" stroke="' + INK + '" stroke-width="4"/>' : ""); } else X = S;
  }
  // air
  if (o.air) { var P = AIRP.map(function (p, i) { if (i < 9 || !o.tilt) return p; return p; }), mx = o.block > 0.5 ? 0.24 : 1; if (!o.tilt) X += flow(P, t, o.block > 0.5 ? 5 : 15, "#9fd0e6", 0.32, 6, mx, "#3f7a9a"); else X += flow(P.slice(0, 11), t, 8, "#9fd0e6", 0.55, 6, 1, "#3f7a9a"); }
  if (o.vomit) X += flow([[-26, 320], [-32, 250], [-30, 160], [20, 98], [110, 100], [200, 120]], t, 9, "#b9b04a", 0.7, 8, clamp(o.vomit * 1.4), "#7d7628");
  var g = N + '<g transform="rotate(' + f(-(o.tilt || 0)) + ' ' + PIV[0] + ' ' + PIV[1] + ')">' + X + '</g>';
  if (o.air && o.tilt) g += flow(AIRP.slice(10), t, 8, "#9fd0e6", 0.5, 6, 1, "#3f7a9a");
  return '<g transform="translate(' + f(o.x) + ' ' + f(o.y) + ') rotate(' + f(o.rot || 0) + ') scale(' + f(o.s * (o.flip ? -1 : 1)) + ' ' + f(o.s) + ')">' + g + '</g>';
}
// the section lying on the back: head on the left, face up
function secLie(o, t) { var q = { x: 210, y: 540, s: 0.98, rot: -90 }; for (var k in o) q[k] = o[k]; return q; }
function floorS(y) { return R(-600, y, 1840, 900, "#dccfae", 2.6, 0) + '<rect x="-600" y="' + y + '" width="1840" height="900" fill="url(#soilDots)" opacity=".7"/>'; }
// a big arm: comes from (x0, y0) to the fingertip (x1, y1). n fingers extended
function bigArm(x0, y0, x1, y1, col, sk, n, wide) {
  var a = Math.atan2(y1 - y0, x1 - x0), L_ = Math.hypot(x1 - x0, y1 - y0), g = "";
  g += R(-20, -36, L_ - 190, 72, sk, 2.8, 20) + R(-60, -46, L_ - 260, 92, col, 2.8, 14) + '<rect x="-60" y="-46" width="' + f(L_ - 260) + '" height="92" rx="14" fill="url(#hatch)" opacity=".5"/>';
  for (var i = 0; i < 4; i++) { var ext = i < n, len = ext ? 100 - i * 4 : 46, yy = -33 + i * (wide ? 22 : 20); g += R(L_ - 104 - (ext ? 0 : 0), yy, len, 21, sk, 2.6, 10) + (ext ? R(L_ - 104 + len - 20, yy + 5, 16, 11, "#f3dcc8", 1.2, 5) : ""); }
  g += shape("M" + f(L_ - 215) + " -38 C" + f(L_ - 170) + " -48 " + f(L_ - 110) + " -44 " + f(L_ - 92) + " -34 L" + f(L_ - 92) + " 46 C" + f(L_ - 120) + " 54 " + f(L_ - 180) + " 50 " + f(L_ - 215) + " 38 Z", sk, false, 2.6) + R(L_ - 178, 32, 80, 24, sk, 2.4, 12);
  return '<g transform="translate(' + f(x0) + ' ' + f(y0) + ') rotate(' + f(a * 180 / Math.PI) + ')">' + g + '</g>';
}
function stopSign(x, y, s, k) { k = pop(k); if (k <= 0) return ""; var P = []; for (var i = 0; i < 8; i++) { var a = (i + 0.5) * Math.PI / 4; P.push([Math.cos(a) * 100, Math.sin(a) * 100]); } return G(x, y, k * s, shape(poly(P) + " Z", BLOOD2, false, 4) + '<g transform="scale(.88)"><path d="' + poly(P) + ' Z" fill="none" stroke="#fff" stroke-width="6"/></g>' + T("STOP", 0, 22, 62, "#fff", 900)); }
function ecg(x, y, w, h, t, alive, col) { var s = R(x, y, w, h, SCREEN, 3, 12), P = [], n = 90; for (var i = 0; i <= n; i++) { var p = i / n, ph = ((p * 3 - t * 0.9) % 1 + 1) % 1, v = ph < 0.08 ? -0.15 : ph < 0.13 ? 0.9 : ph < 0.18 ? -0.45 : ph > 0.34 && ph < 0.44 ? 0.2 : 0; P.push([x + 14 + p * (w - 28), y + h / 2 - v * h * 0.42 * alive]); } return s + '<path d="' + poly(P) + '" stroke="' + (col || (alive > 0.3 ? ECG : "#ff8a7a")) + '" stroke-width="4" fill="none" stroke-linejoin="round"/>'; }
function aed(x, y, s, t, o) { o = o || {}; var g = R(-130, -96, 260, 200, "#e7b93a", 3.4, 22) + R(-112, -78, 224, 164, "#f6e2a0", 2.2, 14) + R(-96, -62, 104, 76, SCREEN, 2.4, 6) + (o.scr || '<path d="M-88 -24 h22 l8 -22 l12 40 l10 -26 l6 8 h22" stroke="' + ECG + '" stroke-width="4" fill="none"/>');
  var on = Math.sin(t * 8) > 0; g += circle(58, -24, 34, on ? "#ff6a3a" : ORANGE, false, 3) + '<path d="M62 -48 L44 -20 H58 L52 2 L74 -30 H60 Z" fill="#fff" stroke="' + INK + '" stroke-width="1.6"/>' + T("AED", -44, 66, 40, INK, 900) + '<path d="M26 40 h16 l16 -12 v44 l-16 -12 h-16 Z" fill="' + INK + '"/>'; for (var i = 0; i < 3; i++) g += '<path d="M' + (66 + i * 11) + ' ' + (38 - i * 6) + ' q' + (8 + i * 2) + ' ' + (12 + i * 6) + ' 0 ' + (24 + i * 12) + '" stroke="' + INK + '" stroke-width="3" fill="none" opacity="' + f(clamp(0.3 + Math.sin(t * 9 - i))) + '"/>';
  g += R(-46, -124, 92, 30, "#e7b93a", 3, 12); return G(x, y, s, g); }
function boltS(x, y, s, k, t) { return k <= 0 ? "" : op(k, G(x, y, s * (1 + 0.08 * Math.sin(t * 30)), shape("M20 -90 L-46 12 H-6 L-26 92 L50 -20 H8 Z", "#f2c14e", false, 3.4))); }
function vicFall(u, a, b) { var k1 = ease((u - a) / 0.35), k2 = ease((u - a - 0.3) / (b || 0.45)); return { P: k2 > 0 ? lerpPose(POSE.FALL1, POSE.LIE, k2) : lerpPose(POSE.STAND, POSE.FALL1, k1), y: lerp(lerp(GY - STH, GY - STH + 60, k1), VY, k2), k: k2 }; }
function tapMarks(x, y, k) { var s = ""; for (var i = 0; i < 4; i++) { var a = -2.6 + i * 0.7; s += line(x + Math.cos(a) * 16, y + Math.sin(a) * 16, x + Math.cos(a) * 34, y + Math.sin(a) * 34, ORANGE, 4); } return op(k, s); }
function tongueI() { return shape("M-52 -34 C-20 -50 20 -50 52 -34 C46 -14 -46 -14 -52 -34 Z", "#7a3a33", false, 3) + shape("M-30 -30 C-30 30 -20 56 0 56 C20 56 30 30 30 -30 C14 -38 -14 -38 -30 -30 Z", TONG, true, 3) + '<path d="M0 -26 V30" stroke="#a94f48" stroke-width="3"/>'; }
function spoonI() { return G(0, 0, 1, E(0, -44, 22, 32, "#cfd5da", 3) + R(-6, -14, 12, 90, "#cfd5da", 2.6, 6) + '<path d="M-8 -58 q-4 14 2 26" stroke="#fff" stroke-width="4" fill="none"/>', 28); }
function walletI() { return R(-58, -36, 116, 78, "#7a4e2c", 3, 8) + R(-50, -48, 90, 22, "#8fb07a", 2.2, 2) + R(-58, -30, 116, 72, "#8a5a34", 3, 8) + R(22, -8, 40, 26, "#6b4426", 2.4, 8) + circle(36, 5, 5, "#e0b23c", false, 1.6) + '<path d="M-50 -22 H50" stroke="#e8d9b0" stroke-width="2" stroke-dasharray="6 5"/>'; }
function fingersI() { return G(0, 14, 0.9, R(-34, 0, 68, 56, "#c99470", 3, 14) + R(-32, -78, 24, 92, "#c99470", 3, 12) + R(-4, -84, 24, 98, "#c99470", 3, 12) + R(22, -10, 20, 40, "#c99470", 2.6, 10) + R(-28, -72, 16, 16, "#f3dcc8", 1.4, 6) + R(0, -78, 16, 16, "#f3dcc8", 1.4, 6), 16); }

// ══════════════ scenes ══════════════
// 0: a man in the park collapses, a stranger runs over
shot(0, camMove([360, 600, 1.02], [320, 640, 1.12]), function (u, d, t) {
  var F = vicFall(u, wt(0, "collapses") - 0.1), px = lerp(-120, 95, ease((u - 0.7) / 1.3)), arr = ease((u - 2.0) / 0.4), s = park(t);
  var R0 = lerpPose(runP(t), POSE.KN, arr), ry = lerp(GY - STH, GY - 116, arr);
  s += person(px, ry, MS, R0, { who: "res", worry: 1, mouth: 1, kneel: arr > 0.6 }) + person(VX, F.y, MS, F.P, { who: "vic", eyes: F.k > 0.3 ? 0 : 1, mouth: 1, pale: F.k > 0.5 });
  s += op(u > 0.95 ? 1 : 0, impactS(MOU[0] - 20, VY + 10, clamp((u - 0.95) / 0.4)));
  s += tag("“swallowed tongue”", 370, 290, u - wt(0, "swallows"), ORANGE, 30) + qMark(330, 540, u - wt(0, "what"), t, 1);
  return s;
});
// 1: fingers go for the mouth → STOP
shot(1, camMove([300, 500, 1.0], [320, 500, 1.06]), function (u, d, t) {
  var st = wt(1, "stop"), k = u < st ? ease(u / 1.0) : 1 - 0.55 * ease((u - st) / 0.35), sh = u > st && u < st + 0.4 ? Math.sin(u * 60) * 5 : 0, q = secLie({ y: 640, skin: 1, mouth: 1 });
  var m = secPt(q, [196, 122]), s = paper() + floorS(850) + airSec(q, t);
  s += bigArm(620, 60, lerp(560, m[0] + 6, k) + sh, lerp(180, m[1] + 14, k), CH.res.sh, CH.res.skin, 2);
  s += stopSign(170, 300, 1.05, u - st) + tag("COULD COST THEIR LIFE", 320, 930, u - wt(1, "cost"), BLOOD2, 28);
  return s;
});
// 2: the tongue tries to go down and keeps springing back
shot(2, camMove([320, 540, 0.98], [320, 560, 1.1]), function (u, d, t) {
  var n = wt(2, "nobody"), v = u < n ? 0 : Math.abs(Math.sin((u - n) * 4.2)), b = 0.42 * v * v, q = { x: 300, y: 540, s: 0.98, b: b, wob: 0.6 }, s = paper() + airSec(q, t);
  var tp = secPt(q, [-20 - 42 * b, 180]); s += op(u > n ? 1 : 0, arrow(tp[0] + 60, tp[1] - 30, tp[0] + 10, tp[1] + 44, INK, 5));
  s += tag("THE TRUTH", 320, 205, u - wt(2, "truth"), BLUE, 30);
  s += tag("NOBODY CAN SWALLOW IT", 320, 930, u - wt(2, "actually"), ORANGE, 30);
  return s;
});
// 3: anchored to the floor of the mouth and to the jaw bone
shot(3, camMove([350, 600, 1.05], [395, 655, 1.4]), function (u, d, t) {
  var fk = ease((u - wt(3, "floor") + 0.1) / 0.3), jk = ease((u - wt(3, "jaw") + 0.1) / 0.3), q = { x: 300, y: 540, s: 0.98, wob: 0.5, floor: fk, jaw: jk }, s = paper() + airSec(q, t);
  var a = secPt(q, [110, 230]), b = secPt(q, [184, 180]);
  s += ptr(a[0], a[1], 350, 860, "floor of the mouth", ORANGE, (u - wt(3, "floor")) / 0.6, 22) + ptr(b[0], b[1], 545, 600, "jaw bone", BLUE, (u - wt(3, "jaw") + 0.25) / 0.5, 22);
  return s;
});
// 4: from outside to inside
shot(4, camPush(320, 540, 1, 1.06), function (u, d, t) {
  var q = secLie({ y: 620, reveal: ease((u - 0.45) / 0.9), b: 0.15 }), s = paper() + floorS(830) + airSec(q, t);
  return s + qMark(490, 250, u - 0.15, t, 1.1);
});
// 5: he passes out → the arm drops, the tongue goes soft
shot(5, camMove([340, 620, 1.04], [340, 590, 1.08]), function (u, d, t) {
  var lo = wt(5, "loose"), dr = ease((u - lo + 0.1) / 0.3), P = {}; for (var k in POSE.LIE) P[k] = POSE.LIE[k];
  P.ua1 = lerp(-70, 6, dr); P.fa1 = lerp(-88 + 3 * Math.sin(t * 9), 2, dr); P.th1 = lerp(-46, 0, dr); P.sh1 = lerp(80, 0, dr);
  var s = park(t) + lying(t, { P: P, mouth: dr, eyes: u < wt(5, "out") ? 1 : 0, pale: 1 });
  s += op(clamp((u - lo) * 6) * (1 - clamp((u - lo - 0.6) * 3)), impactS(VX - 10, GY - 20, clamp((u - lo) / 0.5)));
  s += tag("MUSCLES GO LOOSE", 320, 960, u - lo, ORANGE, 30);
  var tk = u - wt(5, "includes"); s += inset(330, 380, 190, airSec({ x: -90, y: 66, s: 0.62, rot: -90, wob: 1.6, b: 0.2 * ease(tk) }, t), tk) + tag("TONGUE TOO", 330, 600, u - wt(5, "tongue"), BLOOD2, 26);
  return s;
});
// 6: flat on the back: the tongue slides back and blocks the airway
shot(6, camMove([300, 540, 0.98], [330, 560, 1.16]), function (u, d, t) {
  var b = ease((u - wt(6, "slide")) / 1.0), bl = ease((u - wt(6, "block") + 0.1) / 0.3), q = secLie({ y: 580, b: b, air: 1, block: bl, wob: 0.4 }), s = paper() + floorS(800) + airSec(q, t), p = secPt(q, [-42, 190]), r = secPt(q, [90, 160]);
  s += op(b * (1 - bl), arrow(r[0], r[1], r[0] + 30, r[1] + 110, INK, 6)) + tag("AIR", 505, 250, u - 0.2, ICEB, 28) + crossMark(505, 330, 0.9, u - wt(6, "block")) + tag("AIRWAY BLOCKED", 330, 905, u - wt(6, "airway"), BLOOD2, 32) + ptr(r[0], r[1], 150, 300, "tongue", ORANGE, (u - 0.7) / 0.6, 24);
  return s;
});
// 7: no fingers, no spoon, no wallet
shot(7, camPush(320, 560, 1, 1.05), function (u, d, t) {
  var s = paper(), a = wt(7, "fingers"), b = wt(7, "spoon"), c = wt(7, "wallet");
  s += tag("NOTHING IN THE MOUTH", 320, 235, u - wt(7, "don't"), BLOOD2, 30);
  s += iconCard(320, 430, u - a + 0.35, G(0, 4 + Math.sin(t * 4) * 4, 1, fingersI()), u - a - 0.35, 115) + tag("FINGERS", 320, 590, u - a, ORANGE, 26);
  s += iconCard(170, 745, u - b + 0.25, G(0, Math.sin(t * 4 + 1) * 4, 1, spoonI()), u - b - 0.2, 105) + tag("SPOON", 170, 895, u - b, ORANGE, 26);
  s += iconCard(470, 745, u - c + 0.25, G(0, Math.sin(t * 4 + 2) * 4, 1, walletI()), u - c - 0.12, 105) + tag("WALLET", 470, 895, u - c, ORANGE, 26);
  return s;
});
function teethRow(y, up, brk) { var s = ""; for (var i = 0; i < 7; i++) { var x = -96 + i * 28, h = i === 3 ? 44 : 38; if (brk && i === 3) { s += '<path d="M' + x + ' ' + (up ? y : y) + ' h26 v' + (up ? 16 : -16) + ' l-9 7 l-7 -9 l-10 8 Z" fill="#fbfaf2" stroke="' + INK + '" stroke-width="2.4"/>'; continue; } s += R(x, up ? y : y - h, 26, h, "#fbfaf2", 2.4, 6); } return s; }
function jawsI(o, inner) { var g = o.gap; return shape("M-120 " + f(-60 - g) + " C-60 " + f(-100 - g) + " 60 " + f(-100 - g) + " 120 " + f(-60 - g) + " L112 " + f(60 + g) + " C60 " + f(100 + g) + " -60 " + f(100 + g) + " -112 " + f(60 + g) + " Z", "#7a3a33", false, 3) + (inner || "") + R(-112, -78 - g, 224, 34, "#d7837b", 2.4, 14) + R(-112, 44 + g, 224, 34, "#d7837b", 2.4, 14) + teethRow(-48 - g, true, o.brk) + teethRow(48 + g, false); }
// 8: bitten, broken teeth, pushed deeper
shot(8, camPush(320, 560, 1, 1.05), function (u, d, t) {
  var s = paper(), a = wt(8, "bitten"), b = wt(8, "teeth"), c = wt(8, "deeper"), bite = 0.5 + 0.5 * Math.sin(u * 9);
  s += iconCard(170, 390, u - a + 0.3, G(0, 0, 0.82, jawsI({ gap: 16 * bite }, "") + R(-16, -20, 170, 34, "#a06f4c", 3, 16) + R(-10, -13, 26, 18, "#f3dcc8", 1.6, 8)), 0, 130) + op(1 - bite, impactS(150, 385, 0.3)) + tag("BITTEN", 170, 560, u - a, BLOOD2, 28);
  var fl = clamp((u - b) / 0.5); s += iconCard(470, 390, u - b + 0.45, G(0, 0, 0.82, jawsI({ gap: 6, brk: u > b }, "") + (u > b ? G(-2 + 46 * fl, -10 + 70 * fl * fl, 1, '<path d="M-12 14 V-6 l10 -8 l7 9 l9 -7 V14 Z" fill="#fbfaf2" stroke="' + INK + '" stroke-width="2.4"/>', 160 * fl) : "")), 0, 130) + tag("BROKEN TEETH", 465, 560, u - b, ORANGE, 24);
  var pk = ease((u - wt(8, "push")) / 0.9), q = { x: -20, y: -58, s: 0.56 }, fx = lerp(150, 10, pk), p1 = secPt(q, [fx, 100 + 60 * pk]);
  s += inset(320, 780, 150, airSec(q, t) + circle(p1[0], p1[1], 13, "#e0b23c", false, 3) + arrow(p1[0] + 84, p1[1] - 14, p1[0] + 20, p1[1] - 4, BLOOD2, 7), u - wt(8, "push") + 0.2) + tag("PUSHED DEEPER", 320, 960, u - c, VEN, 28);
  return s;
});
var RX = 345, RY = GY - 122;   // the rescuer kneeling behind the victim, facing left
function rescuer(P, o) { o = o || {}; o.who = "res"; o.flip = 1; o.kneel = 1; return person(o.x || RX, o.y || RY, MS, P, o); }
function both(P, x, T1, T2) { return ikArm(ikArm(P, toW(x, RY, MS, 1, T1)), toW(x, RY, MS, 1, T2 || T1), 1); }
// 9: tap the shoulders and shout
shot(9, camMove([330, 610, 1.0], [280, 640, 1.2]), function (u, d, t) {
  var tp = u > wt(9, "tap") - 0.1 ? Math.abs(Math.sin((u - wt(9, "tap")) * 8)) : 0, sh = [VX - 56 * MS, VY - 13 * MS - 16 * tp], P = both(POSE.KN, RX, sh, [sh[0] + 26, sh[1]]), s = park(t);
  s += rescuer(P, { worry: 1, mouth: u > wt(9, "shout") - 0.1 ? 1 + 0.6 * Math.sin(t * 14) : 0.5 }) + lying(t, { mouth: 0.8, pale: 1 });
  s += tapMarks(sh[0] - 20, VY - 13 * MS, tp < 0.4 && u > wt(9, "tap") ? 1 : 0);
  s += tag("TAP", 90, 660, u - wt(9, "tap"), ORANGE, 30) + bubble("HEY! ARE YOU OK?", 260, 380, u - wt(9, "shout") + 0.15, 28, 30);
  return s;
});
// 10: call emergency services, speaker on
shot(10, camMove([320, 560, 1.0], [320, 580, 1.06]), function (u, d, t) {
  var c = wt(10, "call"), sp = u > wt(10, "speaker") - 0.05, s = paper() + floorS(900);
  s += tag("NO RESPONSE?", 320, 215, u - 0.05, BLOOD2, 28);
  var scr = T("CALLING", 0, -62, 18, GREY, 800) + T("911 / 112", 0, -28, 25, INK, 900) + G(0, 34, 1, circle(0, 0, 30, sp ? ORANGE : "#cfd5da", false, 2.4) + '<path d="M-14 -6 h8 l10 -9 v30 l-10 -9 h-8 Z" fill="' + (sp ? "#fff" : INK) + '"/><path d="M9 -8 q7 8 0 16" stroke="' + (sp ? "#fff" : INK) + '" stroke-width="3" fill="none"/>') + T("SPEAKER", 0, 82, 13, sp ? ORANGE : GREY, 900);
  s += phone(320 + (u > c && !sp ? Math.sin(t * 34) * 4 : 0), 580, 1.75 * pop(u - c + 0.45), scr);
  if (sp) for (var i = 0; i < 3; i++) { var p = (t * 0.9 + i / 3) % 1; [1, -1].forEach(function (m) { s += op(1 - p, '<path d="M' + f(320 + m * (150 + p * 90)) + ' ' + f(580 - 40 - p * 60) + ' q' + f(m * (30 + 30 * p)) + ' ' + f(40 + p * 60) + ' 0 ' + f(80 + p * 120) + '" stroke="' + ORANGE + '" stroke-width="6" fill="none" stroke-linecap="round"/>'); }); }
  s += tag("YOUR HANDS STAY FREE", 320, 945, u - wt(10, "speaker") - 0.1, OLIVE, 26);
  return s;
});
// 11: tilt the head, lift the chin: the tongue moves out of the way
shot(11, camMove([310, 540, 0.96], [340, 560, 1.08]), function (u, d, t) {
  var tk = ease((u - wt(11, "tilt") - 0.1) / 1.2), lk = ease((u - wt(11, "lift")) / 0.8), mv = ease((u - wt(11, "tongue") + 0.3) / 0.9), b = 1 - 0.25 * lk - 0.9 * mv, q = secLie({ x: 215, y: 590, b: b, tilt: 14 * tk + 10 * lk, block: 1 - mv, air: 1 });
  var s = paper() + floorS(860) + airSec(q, t), fo = secPt(q, [165, -120]), ch = secPt(q, [196, 206]);
  s += bigArm(-150, 90, fo[0] + 26, fo[1] - 8, CH.res.sh, CH.res.skin, 4, 1);
  s += op(lk > 0 ? 1 : 0, bigArm(760, lerp(330, 210, lk), ch[0] + 10, ch[1] + 4, CH.res.sh, CH.res.skin, 2));
  s += tag("1  TILT", 480, 215, u - wt(11, "tilt"), ORANGE, 30) + tag("2  LIFT", 480, 880, u - wt(11, "chin") + 0.2, BLUE, 30) + tag("AIRWAY OPEN", 250, 960, u - wt(11, "moves"), GREEN, 32);
  return s;
});
// 12: look, listen, feel, ten seconds
shot(12, camMove([300, 600, 1.0], [270, 620, 1.14]), function (u, d, t) {
  var br = 0.5 + 0.5 * Math.sin(t * 3), s = park(t), P = both(POSE.EAR, 335, [VX - 48 * MS, GY - 30], [VX - 38 * MS, GY - 30]), LP = {}; for (var k in POSE.LIE) LP[k] = POSE.LIE[k]; LP.hd = -14;
  s += rescuer(P, { x: 335, y: RY - 34, worry: 1 }) + lying(t, { P: LP, mouth: 1, chest: br * 1.3 }) + op(br, arrow(CHE[0] + 40, CHE[1] - 10, CHE[0] + 40, CHE[1] - 60, ORANGE, 6));
  s += arrows(t, MOU[0] - 6, MOU[1] - 10, MOU[0] - 30, MOU[1] - 80, 3, ICEB, 26);
  s += tag("LOOK", 130, 300, u - 0.05, ORANGE, 30) + tag("LISTEN", 130, 385, u - wt(12, "listen"), BLUE, 30) + tag("FEEL", 130, 470, u - wt(12, "feel"), OLIVE, 30);
  s += stopwatch(440, 370, 1.05, t, u - wt(12, "ten") + 0.4, Math.min(10, 1 + Math.floor(Math.max(0, u - wt(12, "ten") + 0.4) * 8)) + "s") + tag("MAX 10 SECONDS", 330, 960, u - wt(12, "ten"), ORANGE, 28);
  return s;
});
// recovery position seen from the front, head on the left. k 0..1 legs/arms settle into place
function recov(x, y, s, k, t, br) {
  var c = CH.vic, sk = c.skin, g = "", kn = [lerp(150, 118, k), lerp(6, 74, k)], an = [lerp(262, 206, k), lerp(4, 96, k)];
  g += limb2([-128, 12], [lerp(-60, -160, k), lerp(26, 62, k)], [lerp(0, -232, k), lerp(28, 58, k)], 26, 22, 17, c.shD) + G(lerp(6, -244, k), lerp(28, 57, k), 1, E(0, 0, 17, 11, sk, 2.2), k * 170);   // lower arm stretched out
  g += limb2([30, 10], [140, 22], [262, 26], 46, 34, 23, c.paD) + G(268, 26, 1, shape("M-8 -12 C6 -16 16 -10 18 4 C18 18 12 28 4 28 C-6 28 -8 10 -8 -12 Z", c.shoe, false, 2.2));
  g += shape("M-152 -34 C-120 -46 -60 -40 -10 -38 C20 -40 44 -38 52 -22 C58 0 54 26 40 36 C0 " + f(40 + 3 * br) + " -80 " + f(40 + 4 * br) + " -138 36 C-156 28 -160 -22 -152 -34 Z", c.sh, true, 2.8);
  g += limb2([32, -4], kn, an, 48, 36, 24, c.pa) + G(an[0] + 6, an[1] + 4, 1, shape("M-8 -12 C6 -16 16 -10 18 4 C18 18 12 28 4 28 C-6 28 -8 10 -8 -12 Z", c.shoe, false, 2.2), 14 * k);
  // head, front view, lying on its side and tilted back
  var h = R(-16, 26, 32, 40, sk, 2.4, 6) + shape("M-46 -14 C-50 -58 50 -58 46 -14 C46 18 28 46 0 48 C-28 46 -46 18 -46 -14 Z", sk, false, 2.8) + shape("M-49 -8 C-60 -64 -20 -78 6 -72 C44 -74 58 -40 49 -8 C42 -26 30 -38 8 -36 C-14 -38 -38 -30 -49 -8 Z", c.hair, false, 2.4) + '<path d="M-28 -2 q9 6 18 0 M10 -2 q9 6 18 0" stroke="' + INK + '" stroke-width="3" fill="none"/><path d="M0 2 q-6 12 2 14" stroke="' + INK + '" stroke-width="2" fill="none"/>' + E(2, 30, 9, 4, "#7a3a33", 2);
  g += G(-206, 4, 1, h, -90 - 16 * k);
  g += limb2([-126, -16], [lerp(-70, -112, k), lerp(-14, 56, k)], [lerp(-10, -184, k), lerp(-10, 44, k)], 27, 23, 17, c.sh) + E(lerp(0, -196, k), lerp(-10, 42, k), 17, 11, sk, 2.2);   // top hand under the cheek
  return G(x, y, s, g);
}
// 13: roll them onto their side, head tilted back
shot(13, camMove([320, 600, 1.0], [310, 610, 1.08]), function (u, d, t) {
  var r = wt(13, "roll"), k = clamp((u - r) / 0.55), s = park(t);
  if (k < 0.5) s += '<g transform="translate(0 ' + f(VY) + ') scale(1 ' + f(1 - 1.2 * k) + ') translate(0 ' + f(-VY) + ')">' + lying(t, { chest: 0.5 + 0.5 * Math.sin(t * 3), x: 400 }) + '</g>';
  else s += '<g transform="translate(0 ' + f(VY) + ') scale(1 ' + f(0.4 + 1.2 * (k - 0.5)) + ') translate(0 ' + f(-VY) + ')">' + recov(330, VY - 18, 1.02, ease((u - r - 0.3) / 0.7), t, Math.sin(t * 3)) + '</g>';
  s += check(110, 330, u - wt(13, "normally")) + tag("BREATHING", 330, 330, u - 0.1, GREEN, 32);
  s += op(clamp((u - r + 0.1) * 5) * (1 - clamp((u - r - 1.1) * 4)), '<path d="M210 700 Q320 570 440 690" stroke="' + ORANGE + '" stroke-width="8" fill="none" stroke-linecap="round"/>' + arrow(425, 672, 444, 700, ORANGE, 8));
  s += tag("ONTO THEIR SIDE", 330, 960, u - wt(13, "side"), ORANGE, 30) + ptr(130, VY - 40, 180, 600, "head tilted back", BLUE, (u - wt(13, "head") + 0.1) / 0.6, 24);
  return s;
});
// 14: on the side the tongue falls forward and fluids drain
shot(14, camMove([320, 540, 0.98], [320, 560, 1.03]), function (u, d, t) {
  var v = ease((u - wt(14, "vomit") + 0.1) / 0.7), q = { x: 220, y: 420, s: 0.95, rot: -78, flip: 1, b: lerp(0.5, -0.28, ease((u - 0.2) / 0.7)), air: v < 0.1 ? 1 : 0, vomit: v }, s = paper() + floorS(800) + airSec(q, t), m = secPt(q, [204, 122]);
  if (v > 0.5) { for (var i = 0; i < 5; i++) { var p = (t * 1.1 + i / 5) % 1; s += circle(m[0] + Math.sin(i * 9) * 6, lerp(m[1], 806, p * p), 9 - 2 * p, "#b9b04a", false, 1.8); } s += E(m[0], 812, 74 * v + 6 * Math.sin(t * 3), 15, "#b9b04a", 2.2); }
  var a = secPt(q, [70, 160]); s += ptr(a[0], a[1], 440, 700, "tongue falls forward", ORANGE, (u - wt(14, "tongue")) / 0.6, 22) + tag("STAYS OPEN", 480, 215, u - wt(14, "back"), GREEN, 28) + tag("FLUIDS DRAIN OUT", 320, 930, u - wt(14, "drain"), OLIVE, 30);
  return s;
});
// 15: not breathing / gasping → the heart
shot(15, camMove([320, 600, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var hs = wt(15, "heart"), g = Math.max(0, Math.sin(t * 2.4)), al = 1 - ease((u - wt(15, "stopped") + 0.5) / 0.6), s = park(t) + lying(t, { mouth: 0.6 + 1.5 * g, pale: 1 });
  s += ring(MOU[0] - 14, MOU[1] + 10, 66, t, ease((u - 0.2) / 0.6)) + tag("NOT BREATHING", 320, 960, u - 0.3, BLOOD2, 28) + op(1 - clamp((u - hs + 0.5) * 4), bubble("*gasp*", 200, 620, u - wt(15, "gasping"), 24, -20));
  s += op(1 - clamp((u - hs + 0.4) * 4), iconCard(450, 400, u - wt(15, "that's"), tongueI(), u - wt(15, "tongue"), 110));
  if (u > hs - 0.4) s += G(320, 400, 1.25 * pop(u - hs + 0.4), R(-190, -170, 380, 330, "#f8f2e4", 3.4, 18)) + heart(320, 360, 3 * (1 + 0.1 * al * Math.max(0, Math.sin(t * 8))) * pop(u - hs + 0.35), mixC("#8d8791", BLOOD2, al)) + op(pop(u - hs + 0.2), ecg(130, 480, 380, 90, t, al));
  return s;
});
// 16: CPR
shot(16, camMove([320, 610, 1.0], [310, 620, 1.12]), function (u, d, t) {
  var on = clamp((u - wt(16, "push") + 0.3) * 3), c = on * Math.pow(Math.abs(Math.sin(Math.PI * u * 1.9)), 2), T0 = [CHE[0], CHE[1] + 4 + 15 * c], P = {}; for (var k in POSE.CP) P[k] = POSE.CP[k]; P.tr = -40 + 7 * c;
  var x = 400, s = park(t); P = ikArm(ikArm(P, toW(x, RY - 6, MS, 1, T0)), toW(x, RY - 6, MS, 1, [T0[0] + 4, T0[1]]), 1);
  s += rescuer(P, { x: x, y: RY - 6, worry: 1 }) + lying(t, { mouth: 1, pale: 1, chest: -1.1 * c });
  s += op(on, arrow(CHE[0] - 60, CHE[1] - 90 + 34 * c, CHE[0] - 60, CHE[1] - 22 + 34 * c, ORANGE, 8));
  s += tag("START CPR", 320, 215, u - wt(16, "cpr"), BLOOD2, 34) + tag("HARD + FAST", 320, 960, u - wt(16, "hard"), ORANGE, 32);
  var ck = u - wt(16, "center") + 0.15, ch = shape("M-120 130 C-124 20 -120 -50 -96 -70 C-60 -86 -34 -90 -26 -110 H26 C34 -90 60 -86 96 -70 C120 -50 124 20 120 130 Z", CH.vic.skin, true, 3) + '<path d="M0 -50 V62" stroke="' + INK + '" stroke-width="2" opacity=".5"/>' + circle(-52, 20, 6, "#c98a72", false, 1.4) + circle(52, 20, 6, "#c98a72", false, 1.4);
  s += inset(160, 415, 118, ch + G(0, 14 + 6 * c, 1 - 0.08 * c, R(-34, -22, 68, 48, CH.res.skin, 3, 16) + '<path d="M-16 -22 V10 M0 -22 V10 M16 -22 V10" stroke="' + INK + '" stroke-width="2"/>') + ring(0, 14, 58, t, 1), ck);
  s += tag("2 PUSHES / SEC", 460, 350, u - wt(16, "two"), BLUE, 24);
  return s;
});
// 17: send someone for a defibrillator; it talks
shot(17, camPush(320, 560, 1, 1.05), function (u, d, t) {
  var it = wt(17, "it"), s;
  if (u < it - 0.1) { s = park(t); var x = lerp(-60, 640, clamp(u / 2.0)), hy = GY - STH + Math.abs(Math.sin(t * 9)) * -10; s += person(x, hy, MS, runP(t, 10), { who: "hel", worry: 1 }) + tag("GO GET AN AED!", 320, 240, u - 0.3, ORANGE, 34); for (var i = 0; i < 4; i++) s += line(x - 90 - i * 14, hy - 120 + i * 50, x - 150 - i * 14, hy - 120 + i * 50, INK, 3); s += R(520, 420, 110, 150, "#f8f2e4", 3, 10) + heart(575, 480, 1.3, BLOOD2) + T("AED", 575, 552, 30, INK, 900); return s; }
  s = paper() + floorS(860) + aed(320, 690, 1.45 * pop(u - it + 0.1), t);
  s += bubble("Attach the pads.", 320, 260, u - wt(17, "tell"), 30, 40) + bubble("Stand clear!", 320, 390, u - wt(17, "what"), 32, 40) + tag("IT TALKS YOU THROUGH IT", 320, 955, u - wt(17, "exactly"), BLUE, 26);
  return s;
});
// 18: a seizure: don't hold, cushion, time
function jacket(x, y) { return shape("M" + (x - 66) + " " + (y + 14) + " C" + (x - 76) + " " + (y - 22) + " " + (x - 30) + " " + (y - 28) + " " + x + " " + (y - 20) + " C" + (x + 40) + " " + (y - 28) + " " + (x + 74) + " " + (y - 18) + " " + (x + 64) + " " + (y + 14) + " Z", "#6f86a8", true, 2.8) + '<path d="M' + (x - 50) + ' ' + y + ' q50 -14 100 0" stroke="' + INK + '" stroke-width="2" fill="none"/>'; }
function seizing(t, k, lift) { var P = {}; for (var q in POSE.LIE) P[q] = POSE.LIE[q]; var a = Math.sin(t * 26) * k, b = Math.cos(t * 23) * k; P.ua1 = lerp(6, -40, k) + 14 * a; P.fa1 = lerp(2, -120, k) + 16 * b; P.ua2 = lerp(4, -30, k) + 12 * b; P.fa2 = lerp(0, -110, k) + 14 * a; P.th1 = lerp(0, -16, k) + 7 * b; P.sh1 = lerp(0, 14, k) + 7 * a; P.th2 = -4 - 8 * k * a; P.hd = 5 * a - 6 * (lift || 0); return P; }
shot(18, camMove([320, 600, 1.0], [290, 620, 1.08]), function (u, d, t) {
  var c = ease((u - wt(18, "cushion") + 0.1) / 0.5), hx = VX - 79 * MS, s = park(t) + op(c, jacket(lerp(-60, hx, c), GY - 12)) + '<g transform="translate(' + f(Math.sin(t * 40) * 2) + ' ' + f(-8 * c) + ')">' + lying(t, { P: seizing(t, 1, c), pale: 1 }) + '</g>';
  [[90, 700], [560, 690], [330, 650]].forEach(function (q, i) { s += op(0.5 + 0.5 * Math.sin(t * 20 + i), '<path d="M' + q[0] + ' ' + q[1] + ' q8 -12 16 0 t16 0 t16 0" stroke="' + ORANGE + '" stroke-width="4" fill="none"/>'); });
  s += tag("SEIZURE?", 320, 215, u - wt(18, "seizure") + 0.3, VEN, 32);
  s += iconCard(170, 400, u - wt(18, "don't") + 0.1, G(0, 0, 0.8, R(-86, 14, 172, 36, CH.vic.sh, 3, 16) + G(-36, -4, 0.8, handTopI()) + G(36, -4, 0.8, handTopI())), u - wt(18, "hold"), 110) + tag("DON'T HOLD DOWN", 180, 555, u - wt(18, "down"), BLOOD2, 20);
  s += stopwatch(475, 400, 1.2, t, u - wt(18, "time") + 0.15, "TIME") + tag("CUSHION THE HEAD", 320, 960, u - wt(18, "cushion"), ORANGE, 28);
  return s;
});
function handTopI() { return R(-28, -70, 56, 56, CH.res.sh, 3, 6) + R(-26, -22, 52, 44, CH.res.skin, 3, 14) + [-24, -11, 2, 15].map(function (x) { return R(x, 12, 11, 34, CH.res.skin, 2.2, 5); }).join(""); }
// 19: after the shaking: check breathing; > 5 minutes = call
shot(19, camMove([300, 610, 1.04], [320, 590, 1.04]), function (u, d, t) {
  var st = 1 - ease((u - wt(19, "stops") + 0.3) / 0.5), hx = VX - 79 * MS, chk = ease((u - wt(19, "check") + 0.2) / 0.5), s = park(t), P = both(lerpPose(POSE.KN, POSE.EAR, chk), 335, [VX - 48 * MS, GY - 30], [VX - 38 * MS, GY - 30]);
  s += jacket(hx, GY - 12) + op(clamp((u - wt(19, "check") + 0.4) * 5), rescuer(P, { x: 335, y: RY - 40, worry: 1 })) + G(0, -8, 1, lying(t, { P: seizing(t, st, 1), mouth: 1, chest: (1 - st) * (0.5 + 0.5 * Math.sin(t * 3)) }));
  s += tag("BREATHING?", 150, 330, u - wt(19, "breathing") + 0.2, ICEB, 26);
  var cn = clamp((u - wt(19, "lasts")) / 0.75), sec_ = Math.round(cn * 300), v = Math.floor(sec_ / 60) + ":" + ("0" + sec_ % 60).slice(-2);
  s += stopwatch(480, 330, 1.25, t * 2, u - wt(19, "if"), v) + tag("OVER 5 MIN = CALL 911 / 112", 320, 960, u - wt(19, "five"), BLOOD2, 26) + op(cn, ring(480, 330, 122, t, cn));
  return s;
});
// 20: the researchers' wall of videos
function clipV(i, t, u) {   // one little screen: an athlete who collapses
  var cols = ["eri", "tm", "hel", "vic", "res", "tm", "eri", "vic", "hel"], ph = (u * 0.55 + i * 0.17) % 1, k = ease((ph - 0.35) / 0.25), g = R(-90, -66, 180, 132, i % 2 ? "#8fae62" : i % 3 ? "#c98a5a" : "#7fa0b5", 0, 0) + R(-90, 30, 180, 40, "#e9e0c8", 1.6, 0);
  g += person(lerp(-30, 24, Math.min(ph, 0.4) / 0.4), lerp(-8, 36, k), 0.44, k > 0 ? lerpPose(runP(0), POSE.LIE, k) : runP(t + i, 10), { who: cols[i], eyes: 1 - k });
  return clipD("M-88 -64 H88 V64 H-88 Z", g) + R(-90, -66, 180, 132, "none", 3.4, 8) + circle(-72, -48, 6, Math.sin(t * 5 + i) > 0 ? BLOOD2 : "#fff", false, 1);
}
shot(20, camMove([320, 560, 1.06], [320, 560, 0.98]), function (u, d, t) {
  var s = R(-600, -600, 1840, 2400, "#3d4654", 0, 0) + '<rect x="-600" y="-600" width="1840" height="2400" fill="url(#hatchW)" opacity=".3"/>';
  for (var i = 0; i < 9; i++) { var k = pop(u - 0.05 - i * 0.09); if (k > 0) s += G(120 + (i % 3) * 200, 350 + Math.floor(i / 3) * 155, k, clipV(i, t, u)); }
  s += tag("RESEARCHERS WATCHED VIDEOS", 320, 205, u - 0.4, BLUE, 24) + G(320, 1000, 2.1, E(-60, -20, 24, 28, "#2f2a26", 2) + E(-85, -14, 5, 8, "#8d5a3b", 1.4) + E(-35, -14, 5, 8, "#8d5a3b", 1.4) + E(60, -20, 24, 28, "#a4512a", 2) + E(35, -14, 5, 8, "#f3c9aa", 1.4) + E(85, -14, 5, 8, "#f3c9aa", 1.4) + shape("M-104 60 C-104 14 -16 14 -16 60 Z", "#f6f3ea", true, 2) + shape("M16 60 C16 14 104 14 104 60 Z", "#f6f3ea", true, 2));
  s += tag("ATHLETES WHO COLLAPSED", 320, 830, u - wt(20, "collapsed"), ORANGE, 26);
  return s;
});
// 21: 84% went for the tongue first
shot(21, camPush(320, 540, 1, 1.05), function (u, d, t) {
  var a = wt(21, "eighty-four"), p = 0.84 * ease((u - a + 0.1) / 1.1), r = 150, C = 2 * Math.PI * r, s = paper();
  s += tag("WHEN THE FIRST MOVE WAS VISIBLE", 320, 210, u - 0.2, BLUE, 21);
  s += '<circle cx="320" cy="450" r="150" fill="none" stroke="' + INK + '" stroke-width="66"/><circle cx="320" cy="450" r="150" fill="none" stroke="#e4dcc6" stroke-width="60"/><circle cx="320" cy="450" r="150" fill="none" stroke="' + ORANGE + '" stroke-width="60" stroke-dasharray="' + f(C * p) + ' ' + f(C) + '" transform="rotate(-90 320 450)"/>' + T(Math.round(p * 100) + "%", 320, 482, 92, INK, 900);
  var q = wt(21, "tongue"), c = wt(21, "cpr");
  s += iconCard(170, 780, u - q + 0.3, G(0, 0, 0.95, tongueI()), 0, 95) + tag("1st: TONGUE", 170, 925, u - q, BLOOD2, 26);
  s += op(ease((u - wt(21, "before")) / 0.3), arrow(280, 780, 360, 780, INK, 7));
  s += iconCard(470, 780, u - c + 0.5, heart(0, 8, 2, BLOOD2) + G(0, Math.abs(Math.sin(t * 6)) * 8 - 14, 0.62, handTopI()), 0, 95) + tag("2nd: CPR", 470, 925, u - c, GREEN, 26);
  return s;
});
// 22: Eriksen, 2021
shot(22, camMove([330, 600, 1.0], [310, 640, 1.12]), function (u, d, t) {
  var fall = wt(22, "stopped"), s = stadium(t), F = vicFall(u, fall), x = lerp(150, VX, clamp(u / fall)), up = u < fall ? runP(t, 9) : null;
  s += circle(u < fall ? x + 70 : VX + 80 + 60 * ease((u - fall) / 1.2), GY + 8, 20, "#f8f6ee", false, 2.6);
  s += up ? person(x, GY - STH, MS, up, { who: "eri" }) : person(VX, F.y, MS, F.P, { who: "eri", eyes: F.k > 0.3 ? 0 : 1, pale: F.k > 0.5 });
  if (u > fall + 0.6) { var k = ease((u - fall - 0.6) / 0.7); s += person(lerp(-140, 70, k), GY - STH + 20, MS, k < 1 ? runP(t, 10) : POSE.STAND, { who: "tm", worry: 1, mouth: 1 }); }
  s += tag("2021", 130, 235, u - 0.15, ORANGE, 34) + tag("CHRISTIAN ERIKSEN", 400, 235, u - wt(22, "christian"), BLUE, 28) + op(pop(u - fall - 0.35), ecg(150, 320, 340, 90, t, 1 - ease((u - fall - 0.4) / 0.6)));
  return s;
});
// 23: CPR + one shock → back on the pitch
shot(23, camMove([320, 590, 1.06], [330, 600, 1.0]), function (u, d, t) {
  var m = wt(23, "months"), sh = wt(23, "shock"), s = stadium(t), bk = ease((u - wt(23, "brought")) / 0.5);
  if (u < m - 0.1) {
    var fl = u > sh && u < sh + 0.5 ? 1 - (u - sh) / 0.5 : 0, c = u < sh - 0.1 ? Math.pow(Math.sin(Math.PI * u * 2), 2) : 0, x = 400, P = {}; for (var k in POSE.CP) P[k] = POSE.CP[k];
    var back = ease((u - sh + 0.3) / 0.25), T0 = [lerp(CHE[0], CHE[0] + 90, back), lerp(CHE[1] + 4 + 14 * c, CHE[1] - 60, back)]; P = both(P, x, T0);
    s += rescuer(P, { x: x, worry: 1 }) + G(0, -12 * fl, 1, lying(t, { who: "eri", chest: bk * (0.5 + 0.5 * Math.sin(t * 4)) - c, eyes: bk > 0.8 ? 1 : 0, pale: bk < 0.5 })) + aed(560, GY + 40, 0.5, t) + '<path d="M500 ' + (GY + 30) + ' C420 ' + (GY + 50) + ' 340 ' + (GY + 20) + ' ' + f(CHE[0] + 20) + ' ' + f(CHE[1] + 30) + '" stroke="' + INK + '" stroke-width="4" fill="none"/>';
    s += boltS(CHE[0], CHE[1] - 150, 1.2, clamp((u - sh + 0.05) * 9) * (1 - bk), t) + op(fl * 0.6, R(-600, -600, 1840, 2400, "#fff8d8", 0, 0));
    s += op(1, ecg(120, 210, 400, 110, t, bk)) + tag("CPR", 170, 400, u - 0.05, BLOOD2, 32) + tag("+ 1 SHOCK", 400, 400, u - sh, ORANGE, 32);
    return s;
  }
  var v = u - m, px = lerp(60, 420, clamp(v / (d - m))), hop = Math.abs(Math.sin(t * 9)) * 10;
  s += circle(px + 92 + Math.sin(t * 9) * 16, GY + 6 - hop * 0.6, 21, "#f8f6ee", false, 2.6) + G(px + 92 + Math.sin(t * 9) * 16, GY + 6 - hop * 0.6, 1, shape("M0 -9 L9 -3 L5 8 L-5 8 L-9 -3 Z", INK, false, 0), t * 300) + person(px, GY - STH - hop, MS, runP(t, 9), { who: "eri" });
  s += ecg(120, 210, 400, 110, t, 1) + tag("BACK ON THE PITCH", 320, 965, u - wt(23, "playing"), GREEN, 32) + sparkle(px, GY - STH - 120, t, ease((v - 0.8) / 0.4), 6, 130);
  return s;
});
