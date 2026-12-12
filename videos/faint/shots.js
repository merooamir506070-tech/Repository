function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function E(cx, cy, rx, ry, fill, sw) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"/>'; }
function card(x, y, w, h, fill) { return R(x + 5, y + 6, w, h, INK, 0, 14) + R(x, y, w, h, fill || "#f8f2e4", 2.6, 14); }
function pbub(x, y, k, inner) { k = pop(k); return k <= 0 ? "" : G(x, y, k, inner); }
function tag(text, x, y, k, col, sz, fill) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.62 + 40; return G(x, y, k, card(-w / 2, -sz * 0.9, w, sz * 1.8, fill) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
function nb(text, x, y, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = (sz || 22) * 1.45; var w = text.length * sz * 0.56 + 28; return G(x, y, k, '<rect x="' + f(-w / 2) + '" y="' + f(-sz * 0.95) + '" width="' + f(w) + '" height="' + f(sz * 1.6) + '" rx="5" fill="' + INK + '"/>' + T(text, 0, sz * 0.32, sz, "#fff", 800)); }
function check(x, y, k, s) { return pbub(x, y, k, G(0, 0, s || 1, circle(0, 0, 46, OLIVE, false, 3) + '<path d="M-20 2 L-6 16 L22 -14" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')); }
function qMark(x, y, k, t, s) { return pbub(x, y, k, G(0, 0, s || 1, circle(0, 0, 58, BONE, false, 3) + T("؟", 0, 32, 96, ORANGE, 900), Math.sin((t || 0) * 3) * 8)); }
function counter(u, d0, d1, a, b) { return Math.round(lerp(a, b, ease((u - d0) / (d1 - d0)))); }
function smoke(x, y, t, k, n) { var s = ""; if (k <= 0) return s; n = n || 6; for (var i = 0; i < n; i++) { var p = (t * 0.35 + i / n) % 1; s += '<circle cx="' + f(x + Math.sin(t * 1.3 + i * 2) * 26 * p + (hash(i) - 0.5) * 40) + '" cy="' + f(y - p * 220) + '" r="' + f(16 + p * 36) + '" fill="' + SMOKE + '" opacity="' + f((1 - p) * 0.45 * k) + '"/>'; } return s; }
function sparks(x, y, t, k, r) { var s = ""; if (k <= 0) return s; r = r || 30; for (var i = 0; i < 9; i++) { var a = i / 9 * 6.283 + hash(i + Math.floor(t * 12)) * 0.8, r0 = r * 0.3, r1 = r * (0.8 + 0.7 * hash(i * 3 + Math.floor(t * 15))); s += line(x + Math.cos(a) * r0, y + Math.sin(a) * r0, x + Math.cos(a) * r1, y + Math.sin(a) * r1, FIREY, 3.4) + line(x + Math.cos(a) * r0, y + Math.sin(a) * r0, x + Math.cos(a) * r1 * 0.7, y + Math.sin(a) * r1 * 0.7, "#fff", 1.6); } return op(k, '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * 1.6) + '" fill="url(#glowW)"/>' + s); }
// موجات حرارة طالعة لفوق
function heatWaves(x, y, w, t, k, n, col) { var s = ""; if (k <= 0) return s; n = n || 3; for (var i = 0; i < n; i++) { var xx = x - w / 2 + w * (i + 0.5) / n, p = (t * 0.6 + i * 0.33) % 1, d = ""; for (var j = 0; j <= 10; j++) d += (j ? " L" : "M") + f(xx + Math.sin(j * 0.9 - t * 6 + i) * 7) + " " + f(y - p * 40 - j * 7); s += '<path d="' + d + '" stroke="' + (col || ORANGE) + '" stroke-width="3.4" fill="none" stroke-linecap="round" opacity="' + f((1 - p * 0.6) * k) + '"/>'; } return s; }
function poly(P) { return P.map(function (q, i) { return (i ? "L" : "M") + f(q[0]) + " " + f(q[1]); }).join(" "); }
function smoothP(P) { var d = "M" + f(P[0][0]) + " " + f(P[0][1]); for (var i = 0; i < P.length - 1; i++) { var p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)]; d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6) + " " + f(p1[1] + (p2[1] - p0[1]) / 6) + " " + f(p2[0] - (p3[0] - p1[0]) / 6) + " " + f(p2[1] - (p3[1] - p1[1]) / 6) + " " + f(p2[0]) + " " + f(p2[1]); } return d; }
function along(P, p) { var Ls = [0], i; for (i = 1; i < P.length; i++) Ls.push(Ls[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); var tg = clamp(p) * Ls[Ls.length - 1]; for (i = 1; i < P.length; i++) if (Ls[i] >= tg) { var k = (tg - Ls[i - 1]) / ((Ls[i] - Ls[i - 1]) || 1); return [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]; } return P[P.length - 1]; }
function cableD(P, col) { var d = smoothP(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="10" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + (col || BONE) + '" stroke-width="6" fill="none" stroke-linecap="round"/>'; }
function flowDots(P, t, n, col, sp) { var s = ""; for (var i = 0; i < n; i++) { var q = along(P, (t * (sp || 0.4) + i / n) % 1); s += circle(q[0], q[1], 4.5, col || FIREY, false, 1.2); } return s; }
function noSign(x, y, k, t, inner) { return pbub(x, y, k, (inner || "") + '<circle r="' + f(120 + 4 * Math.sin(t * 6)) + '" fill="none" stroke="#d23a2a" stroke-width="18"/><path d="M-84 -84 L84 84" stroke="#d23a2a" stroke-width="18"/>'); }
function drop(x, y, s, col) { return G(x, y, s || 1, '<path d="M0 -14 C6 -4 10 2 10 7 C10 13 5 17 0 17 C-5 17 -10 13 -10 7 C-10 2 -6 -4 0 -14 Z" fill="' + (col || WATER) + '" stroke="' + INK + '" stroke-width="1.6"/><path d="M-4 6 q0 -4 3 -6" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>'); }
// نقط عرق بتنزل على سطح (من x0 لـx1، ومن y0 لـy1)
function sweat(t, x0, x1, y0, y1, n, k, sz) { var s = ""; if (k <= 0) return s; for (var i = 0; i < n; i++) { var p = (t * 0.18 * (0.5 + hash(i + 2)) + hash(i + 9)) % 1, xx = lerp(x0, x1, hash(i)), yy = lerp(y0, y1, p); s += op(k * Math.min(1, (1 - p) * 4), drop(xx, yy, (sz || 0.7) * (0.6 + 0.6 * hash(i + 4)))); } return s; }
function clockS(x, y, s, t, sp, txt) { var a = t * (sp || 60), g = circle(0, 0, 80, BONE, false, 3); for (var i = 0; i < 12; i++) g += '<g transform="rotate(' + i * 30 + ')">' + line(0, -66, 0, -74, INK, 3) + '</g>'; g += '<g transform="rotate(' + f(a) + ')">' + line(0, 0, 0, -60, ORANGE, 5) + '</g><g transform="rotate(' + f(a / 12) + ')">' + line(0, 0, 0, -40, INK, 6) + '</g>' + circle(0, 0, 7, INK, false, 0); if (txt) g += T(txt, 0, 128, 32, INK, 900); return G(x, y, s, g); }
function bolt(x, y, s, col) { return G(x, y, s || 1, '<path d="M4 -22 L-12 4 H0 L-4 22 L12 -4 H0 Z" fill="' + (col || FIREY) + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>'); }
// لو حد أغمى عليه تعمل إيه: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// السطور 2–7 و9 على رسمة واحدة: جسم من الجنب بيبان من جوه (person مع o.xray) على ورق.
// مشاهد الإسعاف (0 و1 و8 و10–19) على شارع واحد (street): زيزو بيقع، وفكري بيسعفه.
var STILL = {};
var SHIRT = "#4f7aa0", PANTS = "#3d4a5c", HAIRC = "#2f2a26", SKINB = "#f2c7a6", FSHIRT = "#3f8f8a", FPANTS = "#6b5a45", COAT = "#f6f3ea",
    BLOOD = "#c8382c", VEIN = "#4a6fa8", NERVE = "#e8b923", BRAINC = "#e9a3a0", WATER = "#7fb3d5", FIREY = "#ffd23a", SMOKE = "#8c867b",
    ROAD = "#9a948a", WALLS = "#e2d5bb", GROUND = 780;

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
function person(x, y, s, P, o) {
  o = o || {}; var J = joints(P), fik = o.who === "fikri", sh = fik ? FSHIRT : SHIRT, pa = fik ? FPANTS : PANTS, xr = o.xray, ob = xr ? 0.6 : 1, g = "";
  if (o.coat) sh = COAT;
  var skin = o.pale ? "#e6d3c4" : SKINB;
  // دراع ورجل بعيدين
  g += limb(J.S, J.E2, J.W2, 13, xr ? "#dfe8ec" : sh, ob) + (xr ? "" : circle(J.W2[0], J.W2[1], 5, skin, false, 1.4));
  g += limb(J.H, J.K2, J.A2, 18, xr ? "#dfe8ec" : pa, ob) + (xr ? "" : shoe(J.A2, P.sh2 - 90));
  // الجسم
  var tw = '<path d="M' + f(J.H[0]) + ' ' + f(J.H[1]) + ' L' + f(J.S[0]) + ' ' + f(J.S[1]) + '" stroke-linecap="round" fill="none" ';
  g += '<g opacity="' + f(ob) + '">' + tw + 'stroke="' + INK + '" stroke-width="37"/>' + tw + 'stroke="' + (xr ? "#e8f0f2" : sh) + '" stroke-width="33"/></g>';
  if (!xr) {
    var bd = dir(P.tr + 90), b0 = add(J.H, P.tr, 6);
    g += '<path d="M' + f(b0[0] - bd[0] * 16) + ' ' + f(b0[1] - bd[1] * 16) + ' L' + f(b0[0] + bd[0] * 16) + ' ' + f(b0[1] + bd[1] * 16) + '" stroke="' + INK + '" stroke-width="' + f(o.belt === 0 ? 0 : 4) + '"/>';
    var c0 = add(J.S, P.tr, -2);
    if (o.collar !== 0) g += '<path d="M' + f(c0[0] + bd[0] * 4) + ' ' + f(c0[1] + bd[1] * 4) + ' l' + f(bd[0] * 8 - dir(P.tr)[0] * 6) + ' ' + f(bd[1] * 8 - dir(P.tr)[1] * 6) + '" stroke="' + INK + '" stroke-width="2.2"/>';
    if (fik && !o.coat) g += '<path d="M' + f(J.S[0] + bd[0] * 6) + ' ' + f(J.S[1] + bd[1] * 6) + ' L' + f(J.H[0] + bd[0] * 8) + ' ' + f(J.H[1] + bd[1] * 8) + '" stroke="' + INK + '" stroke-width="1" opacity=".5"/>';
    if (o.coat) g += '<path d="M' + f(J.S[0] + bd[0] * 10) + ' ' + f(J.S[1] + bd[1] * 10) + ' q' + f(bd[0] * 8 + dir(P.tr)[0] * -16) + ' ' + f(bd[1] * 8 + dir(P.tr)[1] * -16) + ' ' + f(bd[0] * 2 + dir(P.tr)[0] * -30) + ' ' + f(bd[1] * 2 + dir(P.tr)[1] * -30) + '" stroke="#555" stroke-width="2.4" fill="none"/>' + circle(J.S[0] + bd[0] * 8 + dir(P.tr)[0] * -30, J.S[1] + bd[1] * 8 + dir(P.tr)[1] * -30, 4, "#888", false, 1.2);
  }
  // رجل ودراع قريبين
  g += limb(J.H, J.K1, J.A1, 18, xr ? "#e8f0f2" : pa, ob) + (xr ? "" : shoe(J.A1, P.sh1 - 90));
  var o2 = {}; for (var k in o) o2[k] = o[k];
  if (xr) o2.brainCol = o.brain == null ? BRAINC : (o.brain > 0.5 ? BRAINC : (o.brain > 0.2 ? "#d9c3bf" : "#c9c4bd"));
  g += '<g opacity="' + (xr ? 1 : 1) + '">' + G(J.C[0], J.C[1], 1, headG(o2, P.tr + 90 + P.hd)) + '</g>';
  g += limb(J.S, J.E1, J.W1, 13, xr ? "#e8f0f2" : sh, ob) + (xr ? "" : circle(J.W1[0], J.W1[1], 5.2, skin, false, 1.4));
  // من جوه: قلب، عروق، أعصاب
  if (xr) {
    var fw = dir(P.tr + 90), heart = [lerp(J.H[0], J.S[0], 0.72) + fw[0] * 5, lerp(J.H[1], J.S[1], 0.72) + fw[1] * 5];
    var hip = [J.H[0] + fw[0] * 3, J.H[1] + fw[1] * 3], up = [J.N[0], J.N[1]], br = J.C;
    var ART = [heart, [lerp(heart[0], up[0], 0.5) + fw[0] * 2, lerp(heart[1], up[1], 0.5) + fw[1] * 2], up, br];
    var LEG = [heart, hip, J.K1, J.A1], wv = o.wide || 0, pool = o.pool || 0, t = o.t || 0;
    g += '<path d="' + smoothP(ART) + '" stroke="' + BLOOD + '" stroke-width="3.2" fill="none" stroke-linecap="round"/>';
    g += '<path d="' + poly(LEG) + '" stroke="' + BLOOD + '" stroke-width="' + f(2.8 + wv * 3) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    var LEGV = LEG.map(function (p, i) { return [p[0] - fw[0] * 4, p[1] - fw[1] * 4]; });
    g += '<path d="' + poly(LEGV) + '" stroke="' + VEIN + '" stroke-width="' + f(2.6 + wv * 4 + pool * 3) + '" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>';
    g += '<path d="' + poly([J.S, J.E1, J.W1]) + '" stroke="' + BLOOD + '" stroke-width="2" fill="none" opacity=".8"/>';
    if (pool > 0) g += '<path d="' + poly([J.K1, J.A1]) + '" stroke="' + VEIN + '" stroke-width="' + f(10 + pool * 10) + '" fill="none" stroke-linecap="round" opacity="' + f(0.35 * pool) + '"/>' + '<path d="' + poly([hip, J.K1]) + '" stroke="' + VEIN + '" stroke-width="' + f(8 + pool * 8) + '" fill="none" stroke-linecap="round" opacity="' + f(0.25 * pool) + '"/>';
    if (o.flow !== 0) {
      var fl = o.flow == null ? 1 : o.flow;
      if (fl > 0) g += fdots(ART, t, Math.round(4 + 5 * fl), BLOOD, 0.5 * fl);
      if (o.down) g += fdots(LEGV, t, 9, VEIN, 0.35);
      else if (o.back) g += fdots(LEGV.slice().reverse(), t, 10, VEIN, 0.6);
    }
    if (o.nerve) g += '<path d="' + smoothP([[br[0] - fw[0] * 2, br[1] - fw[1] * 2], J.N, [heart[0] - fw[0] * 4, heart[1] - fw[1] * 4]]) + '" stroke="' + NERVE + '" stroke-width="' + f(2 + 2 * o.nerve) + '" fill="none" stroke-dasharray="6 4" stroke-dashoffset="' + f(-t * 40) + '"/>';
    var hb = 1 + 0.14 * Math.max(0, Math.sin(t * (o.bpm || 7)));
    g += G(heart[0], heart[1], 0.55 * hb, '<path d="M0 10 C-14 0 -14 -12 -6 -12 C-2 -12 0 -8 0 -6 C0 -8 2 -12 6 -12 C14 -12 14 0 0 10 Z" fill="' + BLOOD + '" stroke="' + INK + '" stroke-width="2"/>', P.tr + 90);
    if (o.brain != null) g += '<circle cx="' + f(br[0]) + '" cy="' + f(br[1]) + '" r="' + f(18 + 2 * Math.sin(t * 4)) + '" fill="url(#glowO)" opacity="' + f(0.6 * o.brain) + '"/>';
  }
  var out = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * (o.flip ? -1 : 1)) + ' ' + f(s) + ')">' + g + '</g>';
  return out;
}
function fdots(P, t, n, col, sp) { var s = ""; for (var i = 0; i < n; i++) { var q = along(P, (t * (sp || 0.4) + i / n) % 1); s += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="2.2" fill="' + col + '" stroke="' + INK + '" stroke-width=".6"/>'; } return s; }
// مكان الحاجة دي في العالم: نقطة من joints بعد التكبير
function jw(x, y, s, P, name, flip) { var p = joints(P)[name]; return [x + p[0] * s * (flip ? -1 : 1), y + p[1] * s]; }
// زيزو نايم على الأرض: الحوض على (x, GROUND - 26)
function lieY(s) { return GROUND - 14 * s; }
function standY(s) { return GROUND - (LEN.th + LEN.sh + 4) * s; }

// ══ خلفيات ══
function car(x, y, s, col) { return G(x, y, s, shape("M-90 0 L-86 -30 L-50 -34 L-30 -60 L40 -60 L62 -34 L90 -28 L92 0 Z", col || "#c8623f", true, 2.4) + R(-24, -54, 28, 20, "#bcd3e0", 1.6, 3) + R(10, -54, 26, 20, "#bcd3e0", 1.6, 3) + circle(-54, 2, 15, "#3b3f46", false, 2) + circle(56, 2, 15, "#3b3f46", false, 2) + circle(-54, 2, 5, "#aaa", false, 1.2) + circle(56, 2, 5, "#aaa", false, 1.2)); }
function street(t, o) {
  o = o || {}; var s = paper();
  // مباني ورا
  [[-200, 300], [-40, 360], [130, 280], [300, 340], [470, 300], [640, 360]].forEach(function (b, i) {
    s += R(b[0], GROUND - 180 - b[1], 150, b[1], i % 2 ? WALLS : "#d9cbb0", 2) + '<rect x="' + f(b[0]) + '" y="' + f(GROUND - 180 - b[1]) + '" width="150" height="' + b[1] + '" fill="url(#hatch)" opacity=".5"/>';
    for (var r = 0; r < 4; r++) for (var c = 0; c < 3; c++) s += R(b[0] + 18 + c * 42, GROUND - 160 - b[1] + r * 62, 26, 34, "#c7d3d8", 1.4, 2);
  });
  // شارع وعربيات
  s += R(-600, GROUND - 180, 1840, 70, ROAD, 2) + '<path d="M-600 ' + (GROUND - 145) + ' H1240" stroke="#fff" stroke-width="3" stroke-dasharray="26 22" opacity=".8"/>';
  var cx = ((t * 120) % 1400) - 400; s += car(cx, GROUND - 120, 0.75, "#c8623f");
  var cx2 = 1000 - ((t * 90 + 500) % 1400); s += G(cx2, 0, 1, '<g transform="scale(-1 1)">' + car(0, GROUND - 150, 0.6, "#5b7fa3") + '</g>');
  // رصيف
  s += R(-600, GROUND - 110, 1840, 600, "#e3d6bb", 2) + '<rect x="-600" y="' + (GROUND - 110) + '" width="1840" height="600" fill="url(#soilDots)" opacity=".5"/>';
  for (var i = -10; i < 20; i++) s += '<path d="M' + f(i * 70) + ' ' + (GROUND - 110) + ' l-30 600" stroke="#cdbf9f" stroke-width="1.4"/>';
  // ناس واقفين حوالين
  if (o.crowd) { var sp = o.crowd; [[60, 0.9], [560, 0.95], [-20, 0.85], [650, 0.8]].forEach(function (c, i) { var dx = (i % 2 ? 1 : -1) * 80 * (o.away || 0); s += op(sp, figure(c[0] + dx, GROUND - 40 + i * 6, c[1], t + i, i % 2 ? "#b9a88a" : "#a8b3a0")); }); }
  return s;
}
// ══ أدوات الشرح ══
function pie(x, y, r, p, col, txt, tsz) { p = clamp(p); var a = -Math.PI / 2 + p * 2 * Math.PI, big = p > 0.5 ? 1 : 0, d = p >= 0.999 ? "" : "M0 0 L0 " + f(-r) + " A" + r + " " + r + " 0 " + big + " 1 " + f(Math.cos(a) * r) + " " + f(Math.sin(a) * r) + " Z"; return G(x, y, 1, circle(0, 0, r + 8, BONE, false, 3) + (p >= 0.999 ? circle(0, 0, r, col || ORANGE, false, 0) : '<path d="' + d + '" fill="' + (col || ORANGE) + '" opacity=".85"/>') + (txt ? T(txt, 0, (tsz || 40) * 0.36, tsz || 40, INK, 900) : "")); }
function gauge(x, y, s, v, txt) {
  var g = '<path d="M-90 0 A90 90 0 0 1 90 0" fill="' + BONE + '" stroke="' + INK + '" stroke-width="3"/>';
  [["#c4532c", 180, 240], ["#e0b84a", 240, 300], ["#6b7d3c", 300, 360]].forEach(function (c) { var a0 = c[1] * Math.PI / 180, a1 = c[2] * Math.PI / 180; g += '<path d="M' + f(Math.cos(a0) * 78) + ' ' + f(Math.sin(a0) * 78) + ' A78 78 0 0 1 ' + f(Math.cos(a1) * 78) + ' ' + f(Math.sin(a1) * 78) + '" stroke="' + c[0] + '" stroke-width="14" fill="none"/>'; });
  var a = (180 + 180 * clamp(v)) * Math.PI / 180;
  g += '<path d="M0 0 L' + f(Math.cos(a) * 66) + ' ' + f(Math.sin(a) * 66) + '" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' + circle(0, 0, 8, INK, false, 0) + R(-96, 0, 192, 8, INK, 0);
  if (txt) g += T(txt, 0, 46, 30, INK, 900);
  return G(x, y, s, g);
}
function ecg(x, y, w, h, t, rate, col) {   // رسم قلب بيجري: rate نبضات في الثانية
  var d = "", n = 120;
  for (var i = 0; i <= n; i++) { var xx = i / n * w, ph = ((xx / w) * 3 * rate + t * rate) % 1, v = 0; if (ph > 0.42 && ph < 0.46) v = -0.2; else if (ph >= 0.46 && ph < 0.5) v = 1; else if (ph >= 0.5 && ph < 0.54) v = -0.45; else if (ph > 0.62 && ph < 0.72) v = 0.2 * Math.sin((ph - 0.62) / 0.1 * Math.PI); d += (i ? " L" : "M") + f(x + xx) + " " + f(y - v * h); }
  return R(x - 14, y - h - 24, w + 28, h * 2 + 30, "#1d2a24", 2.4, 10) + '<rect x="' + f(x - 14) + '" y="' + f(y - h - 24) + '" width="' + f(w + 28) + '" height="' + f(h * 2 + 30) + '" rx="10" fill="url(#grid)" opacity=".18"/><path d="' + d + '" stroke="' + (col || "#7ee08a") + '" stroke-width="3.6" fill="none" stroke-linejoin="round"/>';
}
function heartIcon(x, y, s, t, bpm) { var hb = 1 + 0.12 * Math.max(0, Math.sin(t * (bpm || 7))); return G(x, y, s * hb, '<path d="M0 34 C-50 0 -50 -40 -22 -40 C-8 -40 0 -28 0 -22 C0 -28 8 -40 22 -40 C50 -40 50 0 0 34 Z" fill="' + BLOOD + '" stroke="' + INK + '" stroke-width="3"/><path d="M-26 -22 q6 -10 16 -8" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>'); }
function iconCard(x, y, k, inner, txt, col) { return pbub(x, y, k, card(-95, -110, 190, 220, "#f8f2e4") + G(0, -20, 1, inner) + T(txt, 0, 84, 30, col || INK, 900)); }
function phone123(x, y, s, t, k) { var n = Math.floor(clamp(k) * 3.99), num = ["", "١", "١٢", "١٢٣"][n]; var g = R(-70, -140, 140, 280, "#2c2f36", 3, 22) + R(-60, -122, 120, 230, "#e9f1ee", 1.6, 10) + T("الإسعاف", 0, -82, 22, GREY, 800) + '<text x="0" y="-26" text-anchor="middle" style="font:900 52px Noto Sans Arabic;fill:' + INK + ';direction:ltr">' + num + '</text>'; for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) g += circle(-34 + c * 34, 14 + r * 30, 11, "#d5ddd9", false, 1.2); g += circle(0, 120, 0, INK, false, 0); if (n >= 3) g += circle(0, 92 + 0, 16, "#4caf50", false, 2) + '<path d="M-7 88 q7 10 14 0" stroke="#fff" stroke-width="3" fill="none"/>' + '<circle cx="0" cy="-40" r="' + f(60 + 10 * Math.sin(t * 8)) + '" fill="none" stroke="#4caf50" stroke-width="3" opacity=".5"/>'; return G(x, y, s, g, Math.sin(t * 9) * (n >= 3 ? 2 : 0)); }
function bucket(t) { var tilt = -30 + 8 * Math.sin(t * 3); return '<g transform="rotate(' + f(tilt) + ')">' + shape("M-40 -40 L40 -40 L30 40 L-30 40 Z", "#7a96b0", true, 2.6) + '<path d="M-40 -40 Q0 -90 40 -40" stroke="' + INK + '" stroke-width="3" fill="none"/></g>' + drop(-46, 10 + ((t * 80) % 50), 0.8, WATER) + drop(-60, 30 + ((t * 80 + 25) % 50), 0.7, WATER); }
function slapHand(t) { var a = Math.sin(t * 7) * 18; return '<g transform="rotate(' + f(a) + ')">' + shape("M-26 40 L-30 -10 C-32 -26 -24 -30 -20 -16 L-20 -36 C-20 -48 -10 -48 -10 -36 L-10 -44 C-10 -56 0 -56 0 -44 L0 -40 C0 -52 10 -52 10 -40 L10 -32 C10 -44 20 -44 20 -32 L22 10 C22 30 14 40 4 40 Z", SKINB, false, 2.4) + '</g>' + '<path d="M36 -30 l16 -10 M40 -8 l20 0 M36 14 l16 10" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round"/>'; }
function onion(t) { return shape("M0 -56 C6 -40 46 -20 46 14 C46 40 24 52 0 52 C-24 52 -46 40 -46 14 C-46 -20 -6 -40 0 -56 Z", "#c99ab8", true, 2.6) + '<path d="M0 -50 C-10 -10 -14 20 -6 50 M0 -50 C10 -10 14 20 6 50 M0 -50 V52" stroke="' + INK + '" stroke-width="1.4" fill="none" opacity=".6"/><path d="M-8 52 l-4 10 M0 52 v12 M8 52 l4 10" stroke="' + INK + '" stroke-width="1.6"/>'; }
function cup(x, y, s, col) { return G(x, y, s, shape("M-26 -34 L26 -34 L20 34 L-20 34 Z", "#dfe9ee", false, 2.4) + '<path d="M-24 -14 L24 -14 L20 32 L-20 32 Z" fill="' + (col || WATER) + '" opacity=".75"/>' + '<path d="M26 -20 c18 0 18 30 0 30" stroke="' + INK + '" stroke-width="3" fill="none"/>'); }
function sugar(x, y, s) { return G(x, y, s, R(-14, -14, 28, 28, "#fff", 2, 3) + '<rect x="-14" y="-14" width="28" height="28" fill="url(#hatch)"/>' + R(10, 4, 24, 24, "#fff", 2, 3)); }
function backpack(x, y, s) { return G(x, y, s, R(-34, -30, 68, 56, "#c8623f", 2.4, 12) + '<rect x="-34" y="-30" width="68" height="56" rx="12" fill="url(#hatch)"/>' + R(-20, -12, 40, 20, "#a64e30", 1.6, 5)); }
function stars(x, y, t, k) { var s = ""; if (k <= 0) return s; for (var i = 0; i < 4; i++) { var a = t * 3 + i * Math.PI / 2, px = x + Math.cos(a) * 46, py = y + Math.sin(a) * 14; s += G(px, py, 0.9, '<path d="M0 -10 L3 -3 L10 0 L3 3 L0 10 L-3 3 L-10 0 L-3 -3 Z" fill="' + FIREY + '" stroke="' + INK + '" stroke-width="1.4"/>'); } return op(k, s + '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="46" ry="14" fill="none" stroke="' + INK + '" stroke-width="1.4" stroke-dasharray="4 5" opacity=".6"/>'); }
function swirl(x, y, t, k) { if (k <= 0) return ""; var d = ""; for (var i = 0; i <= 40; i++) { var a = i / 40 * Math.PI * 4 + t * 4, r = i * 0.7; d += (i ? " L" : "M") + f(x + Math.cos(a) * r) + " " + f(y + Math.sin(a) * r * 0.6); } return op(k, '<path d="' + d + '" stroke="' + GREY + '" stroke-width="2.4" fill="none"/>'); }
function lampOff(x, y, s, t, k) { var on = k < 0.5, fl = k > 0.3 && k < 0.5 ? (Math.sin(t * 60) > 0) : on; return lamp(x, y, t, fl, s); }
function ruler(x1, y1, x2, y2, txt, k) { k = clamp(k); if (k <= 0) return ""; var xe = lerp(x1, x2, k), ye = lerp(y1, y2, k); return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(xe) + ' ' + f(ye) + '" stroke="' + ORANGE + '" stroke-width="3.4"/><path d="M' + f(x1 - 12) + ' ' + f(y1) + ' h24 M' + f(xe - 12) + ' ' + f(ye) + ' h24" stroke="' + ORANGE + '" stroke-width="3.4"/>' + (k > 0.8 ? nb(txt, x1 + 70, (y1 + y2) / 2, (k - 0.8) / 0.2, 18) : ""); }
// قطاع الرقبة من الجنب (حوالين 0,0): side = 0 نايم على ضهره (اللسان قافل)، 1 على جنبه (مفتوح)
function neckSec(side, t) {
  var g = shape("M-80 -90 C-40 -120 40 -110 70 -70 C88 -40 86 -10 70 10 L60 30 C50 50 40 80 40 120 L-60 120 C-62 60 -76 20 -80 -20 Z", "#f0d2bd", false, 2.4);
  g += '<path d="M10 120 C10 70 6 40 0 20" stroke="#b9c9d6" stroke-width="22" fill="none"/>';   // مجرى الهوا
  var tongueY = side ? -6 : 18;
  g += shape("M-30 " + f(tongueY - 6) + " C0 " + f(tongueY - 30) + " 50 " + f(tongueY - 26) + " 60 " + f(tongueY - 2) + " C40 " + f(tongueY + 6) + " " + (side ? "10 4" : "6 30") + " " + (side ? "-10 8" : "-6 36") + " Z", "#d97c7c", false, 2);
  if (side) g += arrows(t, 30, -40, -10, 100, 3, BLUE, 30); else g += crossMark(4, 50, 0.5, 1);
  return G(0, 0, 1, g);
}

// ══ المشاهد ═════════════════════════════════════════════════════════
var ZS = 2.3, ZX = 310;   // مقاس زيزو في الشارع ومكان حوضه وهو نايم
var ZL = lieY(ZS), ZST = standY(ZS);
var FX = 470, FS = 2.25;    // فكري
function kneelY(s) { return GROUND - (LEN.th + 4) * s; }
function zLie(t, o) { var q = { eyes: 0 }; for (var k in (o || {})) q[k] = o[k]; return person(ZX, ZL, ZS, q.P || POSE.LIE, q); }
function fikri(x, P, t, o) { var q = { who: "fikri", flip: true }; for (var k in (o || {})) q[k] = o[k]; var y = P === POSE.STAND || P === POSE.PHONE ? standY(FS) : kneelY(FS); return person(x, q.y || y, FS, P, q); }

// 0: زيزو ماشي في الشارع، بيدوخ ويقع، وفكري بيبص
shot(0, camMove([330, 560, 1.0], [320, 600, 1.1]), function (u, d, t) {
  var k1 = ease((u - 0.6) / 0.6), k2 = ease((u - 1.2) / 0.7), P, x, y;
  var walk = lerpPose(POSE.WALK, POSE.STAND, 0.5 + 0.5 * Math.sin(t * 6));
  if (k2 <= 0) { P = lerpPose(lerp(0, 1, 1) ? walk : walk, POSE.DIZZY, k1); x = lerp(260, 330, ease(u / 1.2)); y = ZST; }
  else { P = k2 < 0.5 ? lerpPose(POSE.DIZZY, POSE.FALL1, k2 * 2) : lerpPose(POSE.FALL1, POSE.LIE, (k2 - 0.5) * 2); x = lerp(330, ZX + 40, k2); y = lerp(ZST, ZL, ease(k2)); }
  return street(t, { crowd: 1 }) + person(x, y, ZS, P, { eyes: k2 > 0.4 ? 0 : 1 }) + swirl(jw(x, y, ZS, P, "C")[0], jw(x, y, ZS, P, "C")[1] - 40, t, k1 * (1 - k2)) +
    fikri(520, POSE.STAND, t, {}) + tag("أغمى عليه!", 320, 300, (u - 1.9) / 0.4, ORANGE, 34);
});
// 1: زيزو نايم… ليه الجسم بيطفي؟
shot(1, camMove([260, 640, 1.25], [230, 660, 1.4]), function (u, d, t) {
  return street(t, { crowd: 1 }) + person(ZX + 40, ZL, ZS, POSE.LIE, { eyes: 0 }) + qMark(200, 470, (u - 0.2) / 0.5, t, 0.9) + G(330, 480, 0.9, lampOff(0, 0, 1, t, ease((u - 0.6) / 0.8)));
});
// ── الجسم من جوه (رسمة واحدة للسطور 2–7) ──
var BS = 3.4, BX = 320, BY = 840 - (LEN.th + LEN.sh + 4) * BS;
function bodyBg(t) { return paper() + '<path d="M-200 840 H840" stroke="' + INK + '" stroke-width="3"/>'; }
// 2: المخ ٢٪ من الوزن بس ياخد ١٥٪ من الدم
shot(2, camMove([320, 560, 1.1], [320, 520, 1.2]), function (u, d, t) {
  var br = jw(BX, BY, BS, POSE.STAND, "C");
  return bodyBg(t) + person(BX, BY, BS, POSE.STAND, { xray: 1, t: t, brain: ease((u - 3) / 1), flow: 0.4 + 0.6 * ease((u - 3) / 1) }) +
    label(br[0] - 4, br[1] - 8, 150, 210, "المخ", OLIVE, ease((u - 0.2) / 0.6)) + nb("٢٪ من الوزن", 470, 300, (u - 1.0) / 0.4, 18) + nb("١٥٪ من الدم", 470, 400, (u - 3.0) / 0.4, 18) +
    op(ease((u - 3.2) / 0.5), arrow(470, 440, br[0] + 30, br[1] + 10, BLOOD, 4, ease((u - 3.2) / 0.6)));
});
// 3: لو الدم قل عشر ثواني… المخ بيفصل
shot(3, camMove([320, 520, 1.1], [320, 500, 1.18]), function (u, d, t) {
  var k = clamp((u - 0.4) / 2.2), br = jw(BX, BY, BS, POSE.STAND, "C");
  return bodyBg(t) + person(BX, BY, BS, POSE.STAND, { xray: 1, t: t, brain: 1 - k, flow: 1 - k }) + pie(500, 330, 50, k, ORANGE, ar(Math.max(0, Math.ceil(10 - k * 10))), 40) +
    T("ثواني", 500, 420, 26, INK, 800) + op(ease((u - 2.6) / 0.4), lampOff(160, 300, 1, t, 1) + tag("المخ بيفصل", 220, 220, (u - 2.6) / 0.4, ORANGE, 28));
});
// 4: الأسباب: خوف، حر، وقفة طويلة، منظر دم
shot(4, camMove([320, 520, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var fear = circle(0, 0, 52, "#f0d9a0", false, 3) + T("!", 0, 26, 80, ORANGE, 900) + '<circle r="' + f(60 + 4 * Math.sin(t * 8)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" opacity=".5"/>';
  return paper() + tag("أشهر الأسباب", 320, 200, (u - 0.1) / 0.4, INK, 32) +
    iconCard(190, 400, (u - 1.0) / 0.4, fear, "خوف", ORANGE) + iconCard(450, 400, (u - 1.9) / 0.4, sunS(0, 0, 36, t), "حر", ORANGE) +
    iconCard(190, 680, (u - 2.8) / 0.4, clockS(0, 0, 0.6, t, 300), "وقفة طويلة", INK) + iconCard(450, 680, (u - 3.8) / 0.4, drop(0, 0, 3.2 + 0.2 * Math.sin(t * 5), BLOOD), "منظر دم", BLOOD);
});
// 5: العصب الحائر: القلب يهدى والعروق توسع
shot(5, camMove([320, 560, 1.12], [320, 560, 1.18]), function (u, d, t) {
  var J = function (n) { return jw(BX, BY, BS, POSE.STAND, n); }, br = J("C"), kn = J("K1"), nv = ease((u - 0.8) / 0.6), slow = ease((u - 2.6) / 0.8), wide = ease((u - 4.2) / 0.8);
  var heart = [lerp(J("H")[0], J("S")[0], 0.72) + 13, lerp(J("H")[1], J("S")[1], 0.72)];
  return bodyBg(t) + person(BX, BY, BS, POSE.STAND, { xray: 1, t: t, nerve: nv, bpm: lerp(7, 3.5, slow), wide: wide, brain: 1 - 0.3 * wide }) +
    label(J("N")[0] - 6, J("N")[1] + 10, 120, 300, "العصب الحائر", NERVE === "" ? OLIVE : "#a8820f", nv) + (nv > 0.9 ? sparks(J("N")[0], J("N")[1] + 20, t, 0.6 * (1 - slow), 16) : "") +
    label(heart[0], heart[1], 520, 330, "القلب يهدى", BLOOD, slow) + nb(ar(Math.round(lerp(75, 45, slow))) + " نبضة", 500, 410, (u - 2.8) / 0.4, 16) +
    label(kn[0] + 6, kn[1], 470, 720, "العروق توسع", VEIN, wide);
});
// 6: الدم يتجمع تحت، الضغط يقع، المخ ما ياخدش نصيبه
shot(6, camMove([320, 560, 1.1], [320, 580, 1.16]), function (u, d, t) {
  var pool = ease((u - 0.2) / 1.6), pr = ease((u - 1.8) / 1.2), br = jw(BX, BY, BS, POSE.STAND, "C");
  return bodyBg(t) + person(BX, BY, BS, POSE.STAND, { xray: 1, t: t, wide: 1, pool: pool, down: 1, bpm: 3.5, brain: 1 - ease((u - 3.0) / 1.2), flow: 1 - 0.8 * ease((u - 3.0) / 1.2), pale: 1 }) +
    arrows(t, 170, 560, 170, 760, 3, VEIN, 40) + label(jw(BX, BY, BS, POSE.STAND, "A1")[0], 760, 520, 760, "الدم يتجمع", VEIN, pool) +
    gauge(510, 340, 0.8, 0.85 - 0.7 * pr, "الضغط") + op(ease((u - 3.2) / 0.4), circle(br[0], br[1], 34, "none", false, 0) + ring(br[0], br[1], 36, t, ease((u - 3.2) / 0.6)) + T("؟", br[0] - 60, br[1] - 30, 46, ORANGE, 900));
});
// 7: الوقعة هي الحل: الجسم يتمد والدم يوصل للمخ بالساوي
shot(7, camMove([320, 600, 0.95], [320, 660, 0.92]), function (u, d, t) {
  var k = ease((u - 0.3) / 1.4), P = k < 0.5 ? lerpPose(POSE.STAND, POSE.FALL1, k * 2) : lerpPose(POSE.FALL1, POSE.LIE, (k - 0.5) * 2), y = lerp(BY, 840 - 14 * BS, k), x = lerp(BX, BX - 20, k);
  var br = jw(x, y, BS, P, "C"), hr = jw(x, y, BS, P, "S");
  return bodyBg(t) + person(x, y, BS, P, { xray: 1, t: t, wide: 1, pool: 1 - ease((u - 1.8) / 1.6), back: k > 0.9 ? 1 : 0, down: k < 0.9 ? 1 : 0, brain: ease((u - 2.4) / 1.2), flow: 0.3 + 0.7 * k, bpm: 5 }) +
    op(ease((u - 2.0) / 0.5), arrow(hr[0] + 40, br[1] - 50, br[0] + 10, br[1] - 50, BLOOD, 5, ease((u - 2.0) / 0.6)) + T("مفيش طلوع", (hr[0] + br[0]) / 2 + 20, br[1] - 76, 26, BLOOD, 800)) + check(470, 420, (u - 3.4) / 0.5, 1.1) + tag("الحل", 470, 320, (u - 3.2) / 0.4, OLIVE, 32);
});
// 8: فرده على ضهره، وارفع رجليه ٣٠ سم
shot(8, camMove([340, 600, 1.0], [350, 610, 1.05]), function (u, d, t) {
  var up = ease((u - 1.8) / 1.0), P = lerpPose(POSE.LIE, POSE.LEGSUP, up), fP = lerpPose(POSE.KNEEL, POSE.LIFT, ease((u - 1.4) / 0.6)), ank = jw(ZX, ZL, ZS, P, "A1");
  return street(t, { crowd: 0.6 }) + fikri(ank[0] + 125, fP, t, {}) + zLie(t, { P: P }) + (up > 0.95 ? backpack(ank[0] - 6, GROUND - 22, 1.1) : "") +
    label(jw(ZX, ZL, ZS, P, "S")[0] + 30, ZL - 20, 200, 470, "على ضهره", OLIVE, ease((u - 0.4) / 0.6)) + ruler(ank[0] + 30, GROUND - 6, ank[0] + 30, ank[1] + 4, "٣٠ سم", (u - 2.8) / 0.6);
});
// 9: الدم يرجع من الرجلين للقلب والمخ
shot(9, camMove([320, 620, 0.92], [320, 620, 0.96]), function (u, d, t) {
  var y = 840 - 14 * BS, br = jw(BX + 10, y, BS, POSE.LEGSUP, "C");
  return bodyBg(t) + backpack(jw(BX + 10, y, BS, POSE.LEGSUP, "A1")[0], 818, 1.3) + person(BX + 10, y, BS, POSE.LEGSUP, { xray: 1, t: t, back: 1, wide: 0.6, brain: ease((u - 0.8) / 1.2), flow: 1, bpm: 6 }) +
    arrows(t, 520, 560, 330, 690, 3, VEIN, 40) + label(br[0], br[1] - 10, 150, 460, "المخ", OLIVE, ease((u - 1.2) / 0.6)) + tag("بسرعة", 470, 380, (u - 1.6) / 0.4, ORANGE, 30);
});
// 10: فك الياقة والحزام، والناس توسع
shot(10, camMove([300, 620, 1.15], [320, 620, 1.0]), function (u, d, t) {
  var col = u < 1.0 ? 1 : 0, belt = u < 1.9 ? 1 : 0, away = ease((u - 2.4) / 1.0), S_ = jw(ZX, ZL, ZS, POSE.LIE, "S"), H_ = jw(ZX, ZL, ZS, POSE.LIE, "H"), hx = u < 1.4 ? S_[0] + 10 : H_[0];
  return street(t, { crowd: 1, away: away }) + fikri(hx + 110, POSE.CPR, t, {}) + zLie(t, { collar: col, belt: belt }) +
    label(S_[0] + 4, S_[1] - 20, 170, 470, "الياقة", OLIVE, ease((u - 0.3) / 0.5)) + label(H_[0], H_[1] - 26, 470, 470, "الحزام", OLIVE, ease((u - 1.3) / 0.5)) +
    op(away, arrows(t, 200, 620, 60, 620, 3, GREY, 60) + arrows(t, 440, 620, 600, 620, 3, GREY, 60)) + tag("سيبوله هوا", 320, 330, (u - 2.8) / 0.4, BLUE, 30);
});
// 11: بص على صدره عشر ثواني
shot(11, camMove([300, 640, 1.1], [290, 650, 1.18]), function (u, d, t) {
  var br = Math.sin(t * 2.4) * 0.5 + 0.5, P = lerpPose(POSE.LIE, POSE.LIE, 0), ch = jw(ZX, ZL, ZS, P, "S");
  return street(t, {}) + fikri(ch[0] + 150, POSE.KNEEL, t, {}) + G(0, -br * 3, 1, zLie(t, {})) + arrow(ch[0] + 40, ch[1] - 60, ch[0] + 40, ch[1] - 90 - br * 10, BLUE, 3, 1) +
    pie(140, 470, 34, clamp((u - 0.4) / 2.6), BLUE, ar(Math.max(0, Math.ceil(10 - clamp((u - 0.4) / 2.6) * 10))), 30) + tag("بيتنفس؟", 300, 440, (u - 0.8) / 0.4, BLUE, 26);
});
// 12: مش بيتنفس: اطلب ١٢٣ واضغط على نص صدره
shot(12, camMove([320, 600, 1.05], [320, 610, 1.1]), function (u, d, t) {
  var cpr = u > 2.0, chm = (function () { var a = jw(ZX, ZL, ZS, POSE.LIE, "S"), b = jw(ZX, ZL, ZS, POSE.LIE, "H"); return [lerp(b[0], a[0], 0.75), lerp(b[1], a[1], 0.75)]; })(), pump = cpr ? 0.5 + 0.5 * Math.sin(t * 2 * Math.PI * 1.8) : 0, P = lerpPose(POSE.CPR, { tr: -55, th1: 92, sh1: 180, th2: 88, sh2: 180, ua1: 88, fa1: 88, ua2: 84, fa2: 84, hd: 30 }, pump), ch = jw(ZX, ZL, ZS, POSE.LIE, "S");
  return street(t, { crowd: 0.6 }) + fikri(chm[0] + 165, cpr ? P : POSE.KNEEL, t, {}) + zLie(t, {}) + phone123(510, 380, 0.85, t, (u - 0.6) / 1.2) +
    (cpr ? label(chm[0], chm[1] + 20, 230, 900, "نص الصدر", ORANGE, ease((u - 2.3) / 0.6)) + T("اضغط", chm[0], chm[1] - 190, 30, ORANGE, 900) + arrow(chm[0] - 40, chm[1] - 170, chm[0] - 40, chm[1] - 120, ORANGE, 4, 1) : "");
});
// 13: بيتنفس بس ما فاقش في دقيقة: على جنبه
shot(13, camMove([320, 620, 1.1], [320, 620, 1.15]), function (u, d, t) {
  var k = ease((u - 1.4) / 1.2), P = lerpPose(POSE.LIE, POSE.SIDE, k);
  return street(t, {}) + fikri(560, POSE.KNEEL, t, {}) + zLie(t, { P: P }) + pie(150, 440, 38, clamp(u / 1.4), OLIVE, "", 0) + T("دقيقة", 150, 520, 26, INK, 800) +
    tag("على جنبه", 330, 380, (u - 2.4) / 0.4, OLIVE, 30);
});
// 14: كده اللسان ما يسدش النفس، واطلب الإسعاف
shot(14, camMove([320, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  return street(t, {}) + zLie(t, { P: POSE.SIDE }) + inset(180, 350, 120, G(0, 10, 0.95, neckSec(0, t)), (u - 0.2) / 0.5) + T("على ضهره", 180, 500, 26, ORANGE, 900) +
    inset(460, 350, 120, G(0, 10, 0.95, neckSec(1, t)), (u - 1.0) / 0.5) + T("على جنبه", 460, 500, 26, OLIVE, 900) + check(540, 250, (u - 1.6) / 0.4, 0.6) + phone123(540, 640, 0.0001 + 0.5 * pop((u - 2.2) / 0.4), t, 1);
});
// 15: إوعى: مية، ضرب على الوش، بصل
shot(15, camMove([320, 520, 1.0], [320, 520, 1.05]), function (u, d, t) {
  return paper() + tag("إوعى", 320, 200, (u - 0.05) / 0.3, ORANGE, 40) +
    iconCard(320, 360, (u - 0.5) / 0.4, bucket(t), "مية", INK) + crossMark(320, 340, 1.2, (u - 1.0) / 0.3) +
    iconCard(180, 640, (u - 1.4) / 0.4, slapHand(t), "ضرب", INK) + crossMark(180, 620, 1.2, (u - 1.9) / 0.3) +
    iconCard(460, 640, (u - 2.4) / 0.4, onion(t), "بصل", INK) + crossMark(460, 620, 1.2, (u - 2.9) / 0.3);
});
// 16: ما تحطش في بقه أي حاجة وهو مش فايق
shot(16, camMove([220, 640, 1.5], [220, 640, 1.6]), function (u, d, t) {
  var hd = jw(ZX, ZL, ZS, POSE.LIE, "C"), k = ease((u - 0.2) / 0.9);
  return street(t, {}) + zLie(t, {}) + cup(lerp(60, hd[0] - 10, k), lerp(480, hd[1] - 70, k), 0.8) + sugar(lerp(380, hd[0] + 40, k), lerp(470, hd[1] - 60, k), 0.8) +
    crossMark(hd[0] + 14, hd[1] - 70, 1.1, (u - 1.3) / 0.3) + tag("مش فايق", 230, 440, (u - 2.2) / 0.4, ORANGE, 26);
});
// 17: أغلب الناس بتفوق في أقل من دقيقة
shot(17, camMove([260, 620, 1.3], [250, 630, 1.4]), function (u, d, t) {
  var eo = u > 1.2 ? 1 : (u > 0.9 ? (Math.sin(t * 30) > 0 ? 1 : 0) : 0), hd = jw(ZX, ZL, ZS, POSE.LIE, "C");
  return street(t, {}) + zLie(t, { eyes: eo, P: lerpPose(POSE.LIE, { tr: -180, th1: 0, sh1: 0, th2: -3, sh2: 2, ua1: 6, fa1: 2, ua2: 4, fa2: 0, hd: -20 }, eo) }) + pie(420, 470, 40, clamp(u / 1.6) * 0.8, OLIVE, "", 0) + T("أقل من دقيقة", 420, 555, 24, INK, 800) +
    check(hd[0] + 20, hd[1] - 90, (u - 1.4) / 0.4, 0.6);
});
// 18: يفضل نايم ربع ساعة وما يقومش مرة واحدة
shot(18, camMove([320, 600, 1.05], [320, 610, 1.1]), function (u, d, t) {
  return street(t, {}) + fikri(545, POSE.KNEEL, t, {}) + zLie(t, { eyes: 1 }) + G(160, 430, 0.8, clockS(0, 0, 1, t, 200)) + T("ربع ساعة", 160, 540, 28, BLUE, 900) +
    op(ease((u - 1.8) / 0.4), arrow(470, 520, 470, 380, ORANGE, 6, ease((u - 1.8) / 0.4)) + crossMark(470, 450, 0.9, (u - 2.2) / 0.3)) + tag("مرة واحدة", 470, 320, (u - 2.2) / 0.4, ORANGE, 24);
});
// 19: يقعد، وبعدين يقف بالراحة، ويشرب
shot(19, camMove([320, 580, 1.0], [320, 560, 1.02]), function (u, d, t) {
  var k1 = ease((u - 0.2) / 0.9), k2 = ease((u - 1.4) / 1.2), P, y, x;
  if (k2 <= 0) { P = lerpPose(POSE.LIE, POSE.SIT, k1); y = lerp(ZL, GROUND - 6 * ZS, k1); x = lerp(ZX, ZX - 40, k1); }
  else { P = lerpPose(POSE.SIT, POSE.PHONE, k2); y = lerp(GROUND - 6 * ZS, ZST, k2); x = ZX - 40; }
  var hand = jw(x, y, ZS, P, "W1");
  return street(t, {}) + person(x, y, ZS, P, { eyes: 1 }) + (u > 2.6 ? cup(hand[0] + 10, hand[1] - 14, 0.6, "#f0a64a") : "") +
    tag("١ يقعد", 140, 330, (u - 0.2) / 0.4, INK, 26) + tag("٢ يقف بالراحة", 330, 250, (u - 1.4) / 0.4, OLIVE, 26) + tag("٣ يشرب", 510, 330, (u - 2.6) / 0.4, BLUE, 26);
});
// 20: إمتى لازم دكتور
shot(20, camMove([320, 520, 1.0], [320, 520, 1.04]), function (u, d, t) {
  var I = [
    [170, 300, heartIcon(0, 0, 0.8, t, 8) + G(26, -24, 1.2, bolt(0, 0, 1, FIREY)), "ألم في صدره", 0.2],
    [470, 300, circle(0, 0, 40, SKINB, false, 2.6) + '<path d="M-40 -6 C-40 -30 -20 -42 6 -40 C26 -38 40 -24 40 -4 C20 -14 -10 -16 -40 -6 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.6"/>' + circle(18, -26, 10, "#e88a7a", false, 1.6) + stars(0, -40, t, 1), "اتخبط في راسه", 1.4],
    [170, 560, '<path d="M-10 -60 C10 -60 14 -40 10 -24 C40 -10 44 30 20 50 L-20 50 C-26 20 -24 -10 -20 -24 C-30 -40 -26 -60 -10 -60 Z" fill="#c99ab8" stroke="' + INK + '" stroke-width="2.4"/>' + circle(-6, -72, 13, SKINB, false, 2), "حامل", 2.4],
    [470, 560, R(-30, -50, 60, 90, "#dfe5e8", 2.6, 10) + R(-20, -38, 40, 28, "#2a3a3a", 1.6, 4) + '<text x="0" y="-18" text-anchor="middle" style="font:800 18px Noto Sans Arabic;fill:#7ee08a;direction:ltr">mg</text>' + drop(0, 22, 0.8, BLOOD), "عنده سكر", 3.4],
    [320, 820, circle(0, 0, 40, BONE, false, 2.6) + T("؟", 0, 24, 64, ORANGE, 900), "أول مرة", 4.6]];
  var s = paper(), dk0 = 1 - ease((u - 5.4) / 0.5);
  I.forEach(function (c) { if (dk0 > 0) s += op(dk0, pbub(c[0], c[1], (u - c[4]) / 0.4, card(-100, -95, 200, 190, "#f8f2e4") + G(0, -18, 0.9, c[2]) + T(c[3], 0, 72, 26, INK, 900))); });
  var dk = ease((u - 5.6) / 0.6);
  if (dk > 0) s += op(dk, '<rect x="-600" y="-600" width="1840" height="2200" fill="' + PAPER + '" opacity=".75"/>') + person(320, 840 - 94 * 2.6, 2.6, POSE.STAND, { who: "fikri", coat: 1, flip: true }) + tag("لازم دكتور", 320, 330, (u - 5.8) / 0.4, ORANGE, 34);
  return s;
});
// 21: لو إنت حاسس إنك هتدوخ: اقعد فوراً
shot(21, camMove([320, 560, 1.0], [320, 600, 1.08]), function (u, d, t) {
  var sway = Math.sin(t * 3) * 6 * (1 - ease((u - 1.6) / 0.5)), k = ease((u - 1.6) / 1.0), P = k > 0 ? lerpPose(POSE.DIZZY, POSE.SIT, k) : lerpPose(POSE.STAND, POSE.DIZZY, ease((u - 0.2) / 0.6)), y = lerp(ZST, GROUND - 6 * ZS, k);
  var P2 = {}; for (var key in P) P2[key] = P[key]; P2.tr += sway;
  var hd = jw(320, y, ZS, P2, "C");
  return paper() + '<path d="M-200 ' + GROUND + ' H840" stroke="' + INK + '" stroke-width="3"/>' + person(320, y, ZS, P2, { eyes: 1 }) + stars(hd[0], hd[1] - 36, t, 1 - k) +
    tag("اقعد فوراً", 320, 300, (u - 1.8) / 0.4, OLIVE, 34) + check(500, 460, (u - 2.8) / 0.4, 0.8);
});
// 22: اللي بيغمى عليهم من منظر الدم: القلب يسرع وبعدين يهدى فجأة
shot(22, camMove([320, 520, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var fast = ease((u - 1.2) / 0.8), slow = ease((u - 3.2) / 0.5), rate = lerp(lerp(1.2, 2.2, fast), 0.7, slow), bpm = Math.round(lerp(lerp(75, 120, fast), 45, slow));
  return paper() + G(140, 300, 1, drop(0, 0, 3.6 + 0.2 * Math.sin(t * 5), BLOOD)) + heartIcon(470, 300, 1.4, t, rate * 6) + nb(ar(bpm) + " نبضة", 470, 430, (u - 0.6) / 0.4, 18) +
    ecg(60, 640, 520, 80, t, rate) + op(ease((u - 1.4) / 0.4), arrow(200, 520, 300, 520, ORANGE, 4, 1) + T("يسرع", 250, 500, 26, ORANGE, 900)) + op(slow, arrow(340, 520, 440, 560, BLUE, 4, 1) + T("يهدى فجأة", 420, 500, 26, BLUE, 900));
});
// 23: شد عضلات رجليك ودراعاتك، فالضغط يعلى
shot(23, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var k = ease((u - 1.4) / 0.6), sq = k * (0.5 + 0.5 * Math.sin(t * 6)), P = lerpPose(POSE.STAND, POSE.TENSE, k);
  var J = function (n) { return jw(230, ZST, ZS, P, n); }, glow = function (p) { return '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(26 + 8 * sq) + '" fill="url(#glowO)" opacity="' + f(0.8 * k) + '"/>'; };
  var mid = function (a, b) { return [(J(a)[0] + J(b)[0]) / 2, (J(a)[1] + J(b)[1]) / 2]; };
  return paper() + '<path d="M-200 ' + GROUND + ' H840" stroke="' + INK + '" stroke-width="3"/>' + person(230, ZST + sq * 2, ZS, P, { eyes: 1 }) + op(0.7, glow(mid("H", "K1")) + glow(mid("K1", "A1")) + glow(mid("S", "E1")) + glow(mid("S", "E2"))) +
    tag("شد عضلاتك", 230, 250, (u - 1.6) / 0.4, ORANGE, 30) + gauge(490, 520, 0.85, lerp(0.3, 0.85, ease((u - 3.0) / 1.2)), "الضغط") + op(ease((u - 3.0) / 0.4), arrow(490, 640, 490, 580, OLIVE, 5, 1)) + check(490, 760, (u - 4.6) / 0.4, 0.9);
});
