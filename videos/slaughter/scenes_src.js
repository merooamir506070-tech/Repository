// ══ فيديو «ليه بندبح الدبيحة بالسكينة… ومش بنكهربها أو نخنقها؟» (سكتش) ══
var WOOL = "#f6f1e4", WOOLD = "#e2d8c3", FACE = "#ead9c2", FACED = "#d7c0a4", HOOF = "#4a3f36", LEGC = "#dcc8ad",
    BLOOD = "#c43c3c", BLOODD = "#6e1e26", VEIN = "#5a6fa0", CORD = "#e8cf5a", TRACH = "#e3eaec", ESO = "#d9a08a", SKINX = "#f2d5b0",
    GRASS = "#9bb06a", STEELC = "#d3d7d6", WOODK = "#8a5a34", BOLT = "#f2c230";

// ── خلفية الحوش: أرض وعشب بيتهز وسور خشب ──
function yard(t, gy) {
  gy = gy || 860; var s = paper();
  for (var i = 0; i < 9; i++) { var x = -40 + i * 90; s += R(x, gy - 170, 14, 170, "#d8c39b", 2, 3); }
  s += R(-60, gy - 140, 760, 14, "#d8c39b", 2, 3) + R(-60, gy - 80, 760, 14, "#d8c39b", 2, 3);
  s += '<rect x="-600" y="' + gy + '" width="1840" height="900" fill="#e3d6bb"/>' + line(-600, gy, 1240, gy, INK, 2.4);
  for (var j = 0; j < 14; j++) { var gx = -20 + j * 50 + hash(j) * 20, w = Math.sin(t * 2 + j) * 4; s += '<path d="M' + f(gx) + ' ' + f(gy + 4) + ' q' + f(-4 + w) + ' -16 ' + f(-8 + w) + ' -22 M' + f(gx) + ' ' + f(gy + 4) + ' q' + f(2 + w) + ' -18 ' + f(6 + w) + ' -26" stroke="' + OLIVE + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>'; }
  return s;
}
// ── صوف منفوش: دواير على حرف قطع ناقص، وجواها لون من غير خط ──
function woolBlob(cx, cy, rx, ry, n, r, fill) {
  var s = "", i, a;
  for (i = 0; i < n; i++) { a = i / n * 6.2832; s += circle(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, r, fill, false, 2.2); }
  s += '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx + r * 0.35) + '" ry="' + f(ry + r * 0.35) + '" fill="' + fill + '"/>';
  for (i = 0; i < 6; i++) { a = hash(i + n) * 6.28; s += '<path d="M' + f(cx + Math.cos(a) * rx * 0.55) + ' ' + f(cy + Math.sin(a) * ry * 0.5) + ' q6 -8 12 0" stroke="' + WOOLD + '" stroke-width="2" fill="none"/>'; }
  return s;
}
// ── خروف من الجنب، وشه لليمين. (x, y) = الأرض تحت نصه. o.kick رفس، o.shake رعشة، o.eye 0 مقفولة، o.head زاوية الراس، o.dim ──
function sheepS(x, y, s, t, o) {
  o = o || {}; var g = "", br = Math.sin(t * 2.4) * 2, sh = o.shake ? Math.sin(t * 38) * o.shake * 5 : 0;
  var leg = function (lx, ph, col) { var a = o.kick ? Math.sin(t * 13 + ph * 1.7) * o.kick * 26 : 0; return G(lx, -96, 1, '<path d="M0 0 L0 84" stroke="' + INK + '" stroke-width="19" stroke-linecap="round"/><path d="M0 0 L0 84" stroke="' + col + '" stroke-width="14" stroke-linecap="round"/>' + R(-9, 80, 18, 14, HOOF, 1.8, 3), a); };
  g += leg(-60, 1, FACED) + leg(105, 3, FACED);
  g += woolBlob(-150, -160 + br, 16, 14, 7, 9, WOOL);
  g += woolBlob(0, -160 + br, 145, 66, 22, 24, WOOL);
  g += leg(-95, 0, LEGC) + leg(70, 2, LEGC);
  // الرقبة والراس
  var hd = '<path d="M-30 30 C-40 -10 -10 -40 20 -40 L40 20 Z" fill="' + WOOL + '" stroke="' + INK + '" stroke-width="2.2"/>';
  hd += G(-4, -2, 0.62, sheepHead(t, { eye: o.eye }));
  g += G(118, -176 + br, 1, hd, o.head || 0);
  var inner = '<g transform="translate(' + f(x + sh) + ' ' + f(y) + ') scale(' + f(s * (o.flip ? -1 : 1)) + ' ' + f(s) + ')">' + g + '</g>';
  return o.dim ? op(1 - o.dim * 0.5, inner) : inner;
}
// ── راس خروف من الجنب (الوش ناحية +x): بوز طويل، جبهة مايلة، ودن مدلدلة لورا، وخصلة صوف فوق. inner = حاجات جوه الراس (المخ) ──
function sheepHead(t, o, inner) {
  o = o || {}; var sk = o.skin || FACE, g = "";
  g += G(-30, -46, 1, '<path d="M0 0 C-20 -6 -44 -2 -54 10 C-46 18 -20 16 0 8 Z" fill="' + FACED + '" stroke="' + INK + '" stroke-width="2.2"/><path d="M-6 4 C-20 2 -36 6 -44 10" stroke="#c9a98a" stroke-width="3" fill="none"/>', 8 + Math.sin(t * 3) * 6);
  g += '<path d="M-52 10 C-60 -30 -40 -62 -6 -66 C24 -70 50 -62 72 -50 C104 -34 138 -14 160 4 C172 14 174 28 164 36 C154 44 140 42 128 46 C112 52 96 54 80 52 C50 50 20 56 -10 56 C-36 56 -50 40 -52 10 Z" fill="' + sk + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  if (!inner) g += '<path d="M40 -56 C80 -40 120 -20 150 0" fill="none" stroke="url(#hatch)" stroke-width="16" opacity=".7"/>';
  g += '<path d="M40 32 C70 42 100 42 124 34" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".45"/>';
  g += inner || "";
  g += woolBlob(-14, -62, 26, 9, 8, 10, WOOL);
  g += o.eye === 0 ? '<path d="M44 -32 q9 6 18 0" stroke="' + INK + '" stroke-width="2.8" fill="none" stroke-linecap="round"/>' : (E(53, -31, 10, 7.5, "#fff", 1.8) + circle(56, -31, 4.6, INK, false, 0) + circle(57.5, -32.5, 1.4, "#fff", false, 0) + '<path d="M40 -40 q13 -6 26 0" stroke="' + INK + '" stroke-width="2" fill="none"/>');
  g += '<path d="M158 10 q6 2 6 9" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M166 32 C158 36 148 36 140 34" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  return g;
}
// ── سكينة: الحد لتحت، السن ناحية +x. shine: لمعة ماشية على النصل ──
function knifeS(x, y, s, rot, t, shine) {
  var g = shape("M0 -12 L130 -12 C152 -12 166 -4 174 10 L0 12 Z", STEELC, false, 2.4) + '<path d="M4 6 L168 6" stroke="#fff" stroke-width="2.4" opacity=".8"/>' + '<path d="M0 -12 L130 -12 C152 -12 166 -4 174 10 L0 12 Z" fill="url(#hatch)" opacity=".5"/>';
  g += R(-78, -14, 80, 28, WOODK, 2.4, 8) + circle(-58, 0, 3.4, "#d9c08a", false, 1.2) + circle(-24, 0, 3.4, "#d9c08a", false, 1.2) + R(-4, -16, 10, 32, "#7d8486", 2, 2);
  if (shine) { var p = wrap((t || 0) * 1.1, 0, 1.6); if (p < 1) g += op(Math.sin(p * Math.PI), '<path d="M' + f(10 + p * 150) + ' -10 l14 0 l-10 18 l-14 0 Z" fill="#fff"/>' + star(16 + p * 150, -18, 9, "#fff", 0)); }
  return G(x, y, s, g, rot || 0);
}
// ── فيشة كهربا وسلك، وبرق ──
function boltS(x, y, s, col, rot) { return G(x, y, s, shape("M10 -60 L-26 6 L-2 6 L-14 60 L28 -10 L4 -10 Z", col || BOLT, false, 2.6), rot || 0); }
function plugS(x, y, s, t, spark) {
  var g = '<path d="M0 50 C0 120 -80 120 -90 190" stroke="' + INK + '" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M0 50 C0 120 -80 120 -90 190" stroke="#3b3f46" stroke-width="6" fill="none" stroke-linecap="round"/>';
  g += R(-34, -30, 68, 84, "#ece8dc", 2.6, 12) + R(-24, -30, 48, 16, "#d8d3c4", 0, 0) + R(-20, -70, 10, 42, "#c9a24a", 2, 2) + R(10, -70, 10, 42, "#c9a24a", 2, 2);
  if (spark) for (var i = 0; i < 3; i++) { var p = wrap(t * 2.2 + i / 3, 0, 1); g += op(spark * (1 - p), boltS(-40 + i * 40, -110 - p * 30, 0.35 + p * 0.2, BOLT, (i - 1) * 25)); }
  return G(x, y, s, g);
}
// ── حبل ملفوف (لفة) ──
function ropeS(x, y, s, t) {
  var g = "";
  for (var i = 0; i < 3; i++) g += '<ellipse cx="0" cy="' + f(i * 6) + '" rx="' + f(60 - i * 6) + '" ry="' + f(40 - i * 4) + '" fill="none" stroke="' + INK + '" stroke-width="12"/><ellipse cx="0" cy="' + f(i * 6) + '" rx="' + f(60 - i * 6) + '" ry="' + f(40 - i * 4) + '" fill="none" stroke="#c49a5a" stroke-width="8" stroke-dasharray="6 4"/>';
  g += '<path d="M50 20 C80 50 70 90 100 110" stroke="' + INK + '" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M50 20 C80 50 70 90 100 110" stroke="#c49a5a" stroke-width="8" fill="none" stroke-linecap="round" stroke-dasharray="6 4"/>';
  return G(x, y, s, g, Math.sin((t || 0) * 2) * 4);
}
// ── ساعة إيقاف ──
function watchS(x, y, s, t, sp) {
  var a = (t * (sp || 1) * 360) % 360, g = R(-12, -84, 24, 16, "#b9b2a4", 2, 3) + circle(0, 0, 68, BONE, false, 3) + circle(0, 0, 58, "#fff", false, 1.6);
  for (var i = 0; i < 12; i++) { var q = i / 12 * 6.283; g += line(Math.cos(q) * 48, Math.sin(q) * 48, Math.cos(q) * 56, Math.sin(q) * 56, INK, i % 3 ? 1.6 : 3); }
  g += G(0, 0, 1, line(0, 0, 0, -48, ORANGE, 4), a) + circle(0, 0, 5, INK, false, 0);
  return G(x, y, s, g);
}
// ── رسم قلب كهربي (ECG) في كارت: flat = خط مستقيم ──
function ecgS(x, y, w, t, flat, k) {
  k = pop(k == null ? 1 : k); if (k <= 0) return "";
  var d = "", n = 60;
  for (var i = 0; i <= n; i++) { var px = i / n * w, ph = wrap(px / 90 - t * 1.4, 0, 1), py = 0; if (!flat) { if (ph > 0.42 && ph < 0.46) py = -40; else if (ph > 0.46 && ph < 0.5) py = 24; else if (ph > 0.38 && ph < 0.42) py = 8; } d += (i ? "L" : "M") + f(px - w / 2) + " " + f(py); }
  return G(x, y, k, card(-w / 2 - 20, -60, w + 40, 110, "#1f2a26") + '<path d="' + d + '" stroke="' + (flat ? "#e0614a" : "#7ee08a") + '" stroke-width="3.4" fill="none" stroke-linejoin="round"/>');
}
// ── بكتيريا (كبسولة بتتهز) ──
function bact(x, y, s, t, i, col) { return G(x, y, s, '<rect x="-22" y="-10" width="44" height="20" rx="10" fill="' + (col || "#7fb069") + '" stroke="' + INK + '" stroke-width="2"/>' + circle(-6, 0, 3, INK, false, 0) + circle(8, 2, 2.4, INK, false, 0) + '<path d="M22 0 q8 -6 14 0 q6 6 12 0" stroke="' + INK + '" stroke-width="1.6" fill="none"/>', hash(i) * 360 + Math.sin(t * 3 + i) * 12); }
// ── حتة لحمة: fresh = لون فاتح، وإلا غامقة ومليانة دم ──
function steakS(x, y, s, fresh, t) {
  var c = fresh ? "#d9636a" : "#6b2e33", c2 = fresh ? "#e98a8e" : "#4f2025";
  var g = shape("M-110 -20 C-110 -70 -40 -86 20 -78 C90 -70 130 -40 124 10 C118 60 60 82 0 78 C-70 74 -110 40 -110 -20 Z", "#f3e3cf", false, 2.6);
  g += '<path d="M-92 -18 C-92 -58 -36 -70 18 -64 C78 -58 108 -34 104 6 C100 48 54 64 2 62 C-58 58 -92 30 -92 -18 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="1.6"/>';
  g += '<path d="M-60 -20 C-30 -40 10 -10 40 -30 M-40 20 C-10 0 30 30 70 6" stroke="' + c2 + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  if (!fresh) for (var i = 0; i < 5; i++) g += circle(-50 + i * 24, 10 + Math.sin(i * 2) * 20, 5, BLOODD, false, 1.2);
  return G(x, y, s, g);
}

function zStandY(floor, s) { return floor - (LEN.th + LEN.sh + 4) * s; }
function ik(x, y, s, P, tg) {
  var S = jw(x, y, s, P, "S"), a = LEN.ua * s, b = LEN.fa * s, dx = tg[0] - S[0], dy = tg[1] - S[1], d = Math.min(a + b - 0.5, Math.max(1, Math.hypot(dx, dy)));
  var base = Math.atan2(dy, dx), cA = Math.acos(Math.max(-1, Math.min(1, (a * a + d * d - b * b) / (2 * a * d)))), u1 = base + cA, u2 = base - cA;
  var e1 = [S[0] + Math.cos(u1) * a, S[1] + Math.sin(u1) * a], e2 = [S[0] + Math.cos(u2) * a, S[1] + Math.sin(u2) * a], E = e1[1] > e2[1] ? e1 : e2, ua = e1[1] > e2[1] ? u1 : u2;
  var W = [S[0] + Math.cos(base) * d, S[1] + Math.sin(base) * d], fa = Math.atan2(W[1] - E[1], W[0] - E[0]);
  var Q = lerpPose(P, P, 0); Q.ua1 = ua * 180 / Math.PI; Q.fa1 = fa * 180 / Math.PI; return Q;
}
function zzz(x, y, t, k) { var s = ""; for (var i = 0; i < 3; i++) { var p = wrap(t * 0.5 + i / 3, 0, 1); s += op(k * Math.sin(p * Math.PI), T("z", x + p * 40, y - p * 70, 22 + p * 18, BLUE, 900)); } return s; }
function moon(x, y, r, col) { return G(x, y, 1, '<path d="M' + f(r * 0.3) + ' ' + f(-r) + ' A' + f(r) + ' ' + f(r) + ' 0 1 0 ' + f(r * 0.9) + ' ' + f(r * 0.5) + ' A' + f(r * 0.8) + ' ' + f(r * 0.8) + ' 0 0 1 ' + f(r * 0.3) + ' ' + f(-r) + ' Z" fill="' + (col || "#f3e7b5") + '" stroke="' + INK + '" stroke-width="2.2"/>'); }
// ══════ الرسمة المشتركة: قطاع أشعة لراس الخروف ورقبته وصدره ══════
// الرقبة منحنى من ورا الراس (فوق يمين) لحد الصدر (تحت شمال). الإزاحة الموجبة = ناحية الزور (تحت يمين).
var NP0 = [440, 360], NP1 = [370, 500], NP2 = [290, 660], HX = 440, HY = 320, HR = 30, HS = 1.3, PC = 0.3;
function nPt(p) { var a = (1 - p) * (1 - p), b = 2 * (1 - p) * p, c = p * p; return [a * NP0[0] + b * NP1[0] + c * NP2[0], a * NP0[1] + b * NP1[1] + c * NP2[1]]; }
function nTan(p) { var dx = 2 * (1 - p) * (NP1[0] - NP0[0]) + 2 * p * (NP2[0] - NP1[0]), dy = 2 * (1 - p) * (NP1[1] - NP0[1]) + 2 * p * (NP2[1] - NP1[1]), l = Math.hypot(dx, dy); return [dx / l, dy / l]; }
function nOff(p, d) { var c = nPt(p), tn = nTan(p); return [c[0] + tn[1] * d, c[1] - tn[0] * d]; }
function nLine(p0, p1, d, n) { var P = []; n = n || 16; for (var i = 0; i <= n; i++) P.push(nOff(lerp(p0, p1, i / n), d)); return P; }
function hW(lx, ly) { var a = HR * Math.PI / 180; lx *= HS; ly *= HS; return [HX + lx * Math.cos(a) - ly * Math.sin(a), HY + lx * Math.sin(a) + ly * Math.cos(a)]; }
function strokeP(P, w, col, ex) { var d = smooth(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 3.4) + '" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round"' + (ex || "") + '/>'; }
var BRAIN = [6, -22], HEART = [225, 790];
function carotidUp() { return [nOff(PC, 30)].concat(nLine(PC, 0, 30, 6).slice(1)).concat([hW(-30, 22), hW(-6, 2), hW(BRAIN[0] + 8, BRAIN[1] + 10)]); }
function carotidDown() { return [HEART, [262, 730]].concat(nLine(0.95, PC, 30, 10)); }
// o: cut (0..1)، cutHint، flow (سرعة الدم)، brain (1 منوّر، 0 باهت)، beat، nerve، kick، rope، dark، hi {tr, es, ca, ju, sp}، shake، eye
function neckX(t, o) {
  o = o || {}; var g = "", hi = o.hi || {}, cut = o.cut || 0, dark = o.dark || 0, sh = o.shake ? Math.sin(t * 36) * o.shake * 4 : 0;
  var pulse = function (key) { return hi[key] ? 0.5 + 0.5 * Math.sin(t * 7) : 0; };
  // الجسم والصدر والرجل
  var kk = o.kick ? Math.sin(t * 12) * o.kick * 22 : 0;
  g += G(250, 900, 1, '<path d="M0 0 L8 70 L4 130" stroke="' + INK + '" stroke-width="30" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 0 L8 70 L4 130" stroke="' + LEGC + '" stroke-width="24" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' + R(-12, 124, 30, 18, HOOF, 2, 4), kk);
  // الرقبة
  var dors = nLine(0, 1.15, -100, 18), vent = nLine(0, 1.15, 96, 18);
  g += '<path d="' + poly(dors.concat(vent.slice().reverse())) + ' Z" fill="' + SKINX + '" stroke="' + INK + '" stroke-width="2.6"/><path d="' + poly(dors.concat(vent.slice().reverse())) + ' Z" fill="url(#hatch)" opacity=".5"/>';
  g += '<path d="' + smooth(nLine(0.05, 0.95, -100, 14)) + '" stroke="' + INK + '" stroke-width="2.6" fill="none"/><path d="' + smooth(nLine(0.12, 0.9, 96, 14)) + '" stroke="' + INK + '" stroke-width="2.6" fill="none"/>';
  g += woolBlob(130, 810, 230, 160, 26, 30, WOOL);
  // الراس
  var inner = '<path d="M-40 6 C-46 -40 -10 -58 28 -54 C44 -50 52 -38 46 -22 C30 0 -10 14 -40 6 Z" fill="#efe6d4" stroke="' + INK + '" stroke-width="1.4" opacity=".85"/><path d="M46 -34 C90 -22 130 -8 150 2" stroke="' + GREY + '" stroke-width="1.6" fill="none" opacity=".6"/>';
  var bc = o.brain == null ? 1 : o.brain, bcol = bc > 0.5 ? "#e7a3a3" : "#bdb2aa";
  if (bc > 0.05) inner += '<ellipse cx="' + BRAIN[0] + '" cy="' + BRAIN[1] + '" rx="' + f(62 + 6 * Math.sin(t * 3)) + '" ry="46" fill="url(#glowO)" opacity="' + f(0.55 * bc) + '"/>';
  inner += '<ellipse cx="' + BRAIN[0] + '" cy="' + BRAIN[1] + '" rx="35" ry="25" fill="' + (bc > 0.02 ? "#e7a3a3" : "#bdb2aa") + '" stroke="' + INK + '" stroke-width="2.2"/>';
  inner += op(1 - bc, '<ellipse cx="' + BRAIN[0] + '" cy="' + BRAIN[1] + '" rx="35" ry="25" fill="#bdb2aa" stroke="' + INK + '" stroke-width="2.2"/>');
  inner += '<path d="M-18 -30 q10 -12 20 0 q10 12 20 0 q8 -10 16 0 M-14 -14 q10 -8 20 0 q10 8 22 -2" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".6"/>';
  inner += '<path d="M-16 0 C-24 14 -34 22 -46 26" stroke="' + CORD + '" stroke-width="8" fill="none"/>';
  var hd = sheepHead(t, { eye: o.eye, skin: SKINX }, inner);
  // الفقرات والحبل الشوكي
  var vert = "";
  for (var i = 0; i < 12; i++) { var p = 0.02 + i * 0.09, c = nOff(p, -58), tn = nTan(p), a = Math.atan2(tn[1], tn[0]) * 180 / Math.PI; vert += G(c[0], c[1], 1, R(-15, -15, 30, 30, BONE, 2, 6), a); }
  var spGlow = hi.sp ? 0.5 + 0.5 * Math.sin(t * 6) : 0;
  var cordP = [hW(-46, 26)].concat(nLine(0.0, 1.08, -58, 16));
  var cordS = strokeP(cordP, 8, hi.sp ? "#9ad05a" : CORD);
  // القصبة والمريء والوريد والشريان
  var tubes = "";
  tubes += strokeP([hW(40, 40)].concat(nLine(0, 1, 12, 14)), 15, ESO) + op(pulse("es"), '<path d="' + smooth(nLine(0, 1, 12, 14)) + '" stroke="' + ORANGE + '" stroke-width="26" fill="none" opacity=".35"/>');
  tubes += strokeP([hW(70, 44)].concat(nLine(0, 1, 56, 14)), 22, TRACH) + '<path d="' + smooth(nLine(0, 1, 56, 14)) + '" stroke="' + INK + '" stroke-width="20" fill="none" stroke-dasharray="2.4 8" opacity=".45"/>' + op(pulse("tr"), '<path d="' + smooth(nLine(0, 1, 56, 14)) + '" stroke="' + BLUE + '" stroke-width="34" fill="none" opacity=".3"/>');
  var vcol = dark > 0 ? BLOODD : VEIN, ccol = dark > 0 ? BLOODD : BLOOD, vw = 10 + dark * 6, cw = 9 + dark * 5;
  tubes += strokeP(nLine(0, 1, 80, 14).concat([[300, 760]]), vw, vcol) + op(pulse("ju"), '<path d="' + smooth(nLine(0, 1, 80, 14)) + '" stroke="' + VEIN + '" stroke-width="24" fill="none" opacity=".35"/>');
  var cu = carotidUp(), cd = carotidDown();
  tubes += strokeP(cd, cw, ccol) + strokeP(cu, cw, ccol) + op(pulse("ca"), '<path d="' + smooth(cd) + '" stroke="' + BLOOD + '" stroke-width="24" fill="none" opacity=".35"/><path d="' + smooth(cu) + '" stroke="' + BLOOD + '" stroke-width="24" fill="none" opacity=".35"/>');
  // جريان الدم
  var fl = o.flow == null ? 1 : o.flow;
  if (fl > 0 && !dark) {
    tubes += flow(cd, t, 7, "#ff8a7a", 0.5 * fl, 3.6, 1, BLOODD);
    tubes += op(1 - clamp(o.stopUp || 0), flow(cu, t, 5, "#ff8a7a", 0.55 * fl, 3.6, 1, BLOODD));
  }
  // القطع: شريط بلون الجلد بيقطع المواسير اللي في الزور، والحبل الشوكي سليم
  var cutS = "";
  if (o.cutHint) { var a1 = nOff(PC, 108), a2 = nOff(PC, -30); cutS += op(o.cutHint, '<path d="M' + f(a1[0]) + ' ' + f(a1[1]) + ' L' + f(a2[0]) + ' ' + f(a2[1]) + '" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="10 8" stroke-dashoffset="' + f(-t * 30) + '"/>'); }
  if (cut > 0) {
    var e = lerp(102, -30, ease(cut)), b1 = nOff(PC - 0.014, 102), b2 = nOff(PC - 0.014, e), b3 = nOff(PC + 0.014, e), b4 = nOff(PC + 0.014, 102);
    cutS += '<path d="M' + f(b1[0]) + ' ' + f(b1[1]) + ' L' + f(b2[0]) + ' ' + f(b2[1]) + ' L' + f(b3[0]) + ' ' + f(b3[1]) + ' L' + f(b4[0]) + ' ' + f(b4[1]) + ' Z" fill="' + SKINX + '" stroke="' + BLOODD + '" stroke-width="2"/>';
    if (o.drip) { var o1 = nOff(PC, 98); for (var j = 0; j < 4; j++) { var q = wrap(t * 0.9 + j / 4, 0, 1); cutS += op(o.drip * (1 - q * 0.6), dropS(o1[0] + 6 + j * 4, o1[1] + 14 + q * 150, 0.32, BLOOD)); } }
  }
  // الحبل حوالين الرقبة
  var rope = "";
  if (o.rope) {
    var rp = 0.5, sq = 6 * o.rope;
    for (var r2 = -1; r2 <= 1; r2++) { var r1 = nOff(rp + r2 * 0.035, -112 + sq), r3 = nOff(rp + r2 * 0.035, 110 - sq); rope += op(o.rope, '<path d="M' + f(r1[0]) + ' ' + f(r1[1]) + ' L' + f(r3[0]) + ' ' + f(r3[1]) + '" stroke="' + INK + '" stroke-width="15" stroke-linecap="round"/><path d="M' + f(r1[0]) + ' ' + f(r1[1]) + ' L' + f(r3[0]) + ' ' + f(r3[1]) + '" stroke="#c49a5a" stroke-width="11" stroke-linecap="round" stroke-dasharray="7 4"/>'); }
  }
  // القلب
  var bt = o.beat == null ? 1 : o.beat, hs = 1.15 + bt * 0.12 * Math.max(0, Math.sin(t * 8));
  var heartS = '<ellipse cx="' + HEART[0] + '" cy="' + HEART[1] + '" rx="70" ry="60" fill="url(#glowO)" opacity="' + f(0.5 * bt) + '"/>' + heart(HEART[0], HEART[1] + 6, hs * 1.5, dark ? BLOODD : BLOOD);
  // إشارات الأعصاب للرجل
  var nv = "";
  if (o.nerve) { var NP = nLine(0.4, 1.0, -58, 8).concat([[200, 790], [240, 880], [256, 960], [254, 1020]]); nv += strokeP(NP.slice(-4), 4, CORD, ' opacity="' + f(o.nerve) + '"') + op(o.nerve, flow(NP, t, 6, "#fff36a", 0.9, 5, 1, ORANGE)); }
  g += vert + cordS + op(spGlow, '<path d="' + smooth(cordP) + '" stroke="#9ad05a" stroke-width="26" fill="none" opacity=".35"/>') + tubes + cutS + rope + heartS + nv;
  g += '<g transform="translate(' + HX + ' ' + HY + ') rotate(' + HR + ') scale(' + HS + ')">' + hd + '</g>';
  return sh ? G(sh, 0, 1, g) : g;
}
// قطاع عرضي في الرقبة: الأربع مواسير والفقرة (مرسوم حوالين 0,0 بنص قطر 100)
function crossSec(t, cut, ok) {
  var g = circle(0, 0, 100, SKINX, false, 2.4) + circle(0, 0, 100, "url(#hatch)", false, 0);
  g += shape("M-34 -78 C-34 -96 34 -96 34 -78 L40 -46 C28 -30 -28 -30 -40 -46 Z", BONE, false, 2.2) + circle(0, -58, 11, ok ? "#9ad05a" : CORD, false, 2);
  g += E(0, -10, 22, 13, ESO, 2) + circle(0, 42, 25, TRACH, false, 2.4) + circle(0, 42, 18, "none", false, 1.4) + R(-10, 14, 20, 6, TRACH, 0, 0);
  g += circle(-42, 30, 10, BLOOD, false, 2) + circle(42, 30, 10, BLOOD, false, 2) + circle(-66, 46, 9, VEIN, false, 2) + circle(66, 46, 9, VEIN, false, 2);
  if (cut > 0) g += '<path d="M-96 -24 C-40 -34 40 -34 96 -24" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-dasharray="' + f(200 * ease(cut)) + ' 400"/>';
  if (ok) g += ring(0, -58, 26, t, 1);
  return g;
}

// ══════ المشاهد ══════
// 0: خروف في الحوش… سكينة؟ كهربا؟ حبل؟
shot(0, camMove([320, 620, 1.05], [320, 580, 1.12]), function (u, d, t) {
  var s = yard(t, 880) + sheepS(330, 880, 1.15, t, { head: Math.sin(t * 1.2) * 4 });
  s += pbub(130, 300, (u - 0.7) / 0.4, card(-90, -70, 180, 140) + knifeS(-50, 6, 0.55, -20, t, true));
  s += pbub(320, 250, (u - 2.0) / 0.4, card(-80, -80, 160, 160) + plugS(0, 10, 0.55, t, 1));
  s += pbub(510, 300, (u - 2.9) / 0.4, card(-90, -70, 180, 140) + ropeS(-6, -6, 0.65, t));
  s += qMark(320, 470, (u - 3.4) / 0.4, t);
  return s;
});
// 1: الكهربا أسرع؟ وأريح؟
shot(1, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper() + plugS(200, 480, 1.7, t, 1);
  for (var i = 0; i < 3; i++) s += op(0.5 + 0.5 * Math.sin(t * 9 + i * 2), boltS(380 + i * 70, 400 + (i % 2) * 60, 0.6, BOLT, 10));
  s += pbub(470, 700, (u - 0.5) / 0.4, card(-110, -100, 220, 200) + watchS(0, -10, 0.9, t, 2) + T("أسرع؟", 0, 84, 26, ORANGE, 900));
  s += pbub(200, 820, (u - 1.3) / 0.4, card(-110, -70, 220, 140) + heart(-50, 6, 1.1, ORANGE) + T("أريح؟", 30, 16, 28, BLUE, 900));
  return s;
});
// 2: أربع مواسير في الرقبة
var TUBES = ["tr", "es", "ca", "ju"];
shot(2, camMove([330, 540, 0.92], [360, 500, 1.02]), function (u, d, t) {
  var n = Math.min(4, Math.floor(clamp((u - 1.0) / 1.8) * 4.99)), hi = {};
  for (var i = 0; i < n; i++) hi[TUBES[i]] = 1;
  return paper() + neckX(t, { hi: hi, flow: 1 }) + nb(ar(n) + " مواسير", 470, 620, (u - 1.0) / 0.4, 26);
});
// 3: القصبة، المريء، والشريانين (وقطاع عرضي فيه الاتنين)
shot(3, camMove([380, 470, 1.15], [360, 480, 1.1]), function (u, d, t) {
  var s = paper(), hi = {};
  if (u > 0.2) hi.tr = 1; if (u > 1.3) hi.es = 1; if (u > 2.0) hi.ca = 1;
  s += neckX(t, { hi: hi });
  var a = nOff(0.5, 56), b = nOff(0.42, 12), c = nOff(0.7, 30);
  s += label(a[0], a[1], 565, 700, "القصبة الهوائية", BLUE, ease((u - 0.2) / 0.6), 24);
  s += label(b[0], b[1], 575, 600, "المريء", OLIVE, ease((u - 1.3) / 0.6), 26);
  s += label(c[0], c[1], 575, 800, "الشريان", ORANGE, ease((u - 2.0) / 0.6), 26);
  s += inset(240, 230, 110, crossSec(t, 0, false) + callout("1", -42, 30, (u - 2.8) / 0.3) + callout("2", 42, 30, (u - 3.1) / 0.3), (u - 2.5) / 0.5);
  s += tag("شريانين للمخ", 240, 380, (u - 3.2) / 0.4, ORANGE, 22);
  return s;
});
// 4: ضربة واحدة بسكينة حامية بتقطع الأربعة
shot(4, camMove([380, 470, 1.15], [380, 470, 1.22]), function (u, d, t) {
  var cut = clamp((u - 1.6) / 0.35), s = paper() + neckX(t, { cut: cut, cutHint: ease((u - 0.3) / 0.5) * (1 - cut), drip: ease((u - 2.4) / 0.6) });
  var a1 = nOff(PC, 140), a2 = nOff(PC, -30), kx = lerp(a1[0], a2[0], ease(cut)), ky = lerp(a1[1], a2[1], ease(cut));
  s += op(1 - ease((u - 2.6) / 0.4), knifeS(kx + 20, ky + 30, 0.7, -120, t, true));
  if (cut > 0 && cut < 1) s += op(1, '<path d="M' + f(a1[0]) + ' ' + f(a1[1]) + ' L' + f(kx) + ' ' + f(ky) + '" stroke="#fff" stroke-width="6" opacity=".7"/>');
  s += tag("ضربة واحدة", 420, 160, (u - 1.9) / 0.4, ORANGE, 28);
  s += tag("سكينة حامية", 420, 760, (u - 2.8) / 0.4, BLUE, 24);
  return s;
});
// 5: من غير ما الراس تنفصل… والحبل الشوكي سليم
shot(5, camMove([360, 470, 1.1], [330, 470, 1.05]), function (u, d, t) {
  var s = paper() + neckX(t, { cut: 1, drip: 1, hi: { sp: u > 1.0 ? 1 : 0 } });
  var c = nOff(0.36, -58);
  s += label(c[0], c[1], 140, 330, "الحبل الشوكي", OLIVE, ease((u - 1.0) / 0.6), 26);
  s += check(140, 420, (u - 1.8) / 0.4);
  s += tag("الراس متصلة", 470, 150, (u - 0.3) / 0.4, BLUE, 26);
  return s;
});
// 6: الدم اللي رايح للمخ بيقف
shot(6, camMove([380, 450, 1.15], [440, 330, 1.6]), function (u, d, t) {
  var stop = ease((u - 1.4) / 0.6), s = paper() + neckX(t, { cut: 1, drip: 1, stopUp: stop, brain: 1 - 0.3 * stop });
  var c = carotidUp()[3];
  s += crossMark(c[0] + 10, c[1], 0.6, (u - 1.8) / 0.4);
  s += tag("الدم بيقف", 430, 160, (u - 1.9) / 0.4, ORANGE, 24);
  return s;
});
// 7: في ثواني قليلة بيفقد الوعي
shot(7, camMove([450, 320, 1.6], [450, 330, 1.7]), function (u, d, t) {
  var dim = ease((u - 0.4) / 1.6), s = paper() + neckX(t, { cut: 1, stopUp: 1, brain: 0.7 * (1 - dim), eye: dim > 0.8 ? 0 : 1 });
  s += pbub(330, 210, (u - 0.2) / 0.4, card(-62, -62, 124, 124) + watchS(0, 0, 0.75, t, 3));
  s += tag("فقد الوعي", 470, 470, (u - 1.6) / 0.4, BLUE, 22);
  return s;
});
// 8: الرفس مش وجع… رد فعل من الأعصاب
shot(8, camMove([380, 540, 0.95], [340, 560, 0.92]), function (u, d, t) {
  var s = paper() + neckX(t, { cut: 1, stopUp: 1, brain: 0, eye: 0, nerve: ease((u - 1.6) / 0.5), kick: ease((u - 0.2) / 0.4) });
  s += pbub(500, 720, (u - 0.8) / 0.4, card(-80, -60, 160, 120) + T("وجع", 0, 14, 40, INK, 900) + op(ease((u - 1.2) / 0.3), line(-55, 10, 55, -4, ORANGE, 7)));
  s += tag("رد فعل", 140, 300, (u - 2.2) / 0.4, OLIVE, 30);
  s += zzz(540, 230, t, 1);
  return s;
});
// 9: القلب بيفضل يدق… ويضخ الدم لبرّه
shot(9, camMove([280, 640, 1.1], [320, 560, 1.0]), function (u, d, t) {
  var s = paper() + neckX(t, { cut: 1, stopUp: 1, brain: 0, eye: 0, drip: 1, flow: 1.6 });
  s += label(HEART[0], HEART[1], 470, 880, "القلب", ORANGE, ease((u - 0.3) / 0.6), 28);
  s += ecgS(160, 240, 220, t, false, (u - 0.6) / 0.4);
  var a = nOff(PC, 98); s += arrow(a[0] + 20, a[1] + 20, a[0] + 90, a[1] + 110, ORANGE, 5, ease((u - 1.6) / 0.6));
  return s;
});
// 10: الدم أحسن مكان تتكاثر فيه البكتيريا
shot(10, camMove([320, 540, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var s = paper(), n = Math.floor(2 + clamp((u - 1.4) / 2.2) * 22), inner = '<rect x="-200" y="-200" width="400" height="400" fill="#e9a3a0"/>';
  for (var i = 0; i < 14; i++) inner += circle(-170 + hash(i) * 340, -170 + hash(i + 9) * 340, 22, "#d4504e", false, 1.6) + circle(-170 + hash(i) * 340, -170 + hash(i + 9) * 340, 9, "#e9706c", false, 0);
  for (var j = 0; j < n; j++) inner += bact(-150 + hash(j + 30) * 300 + Math.sin(t + j) * 6, -150 + hash(j + 50) * 300, 0.9, t, j, j % 3 ? "#7fb069" : "#9b7bb8");
  s += inset(320, 520, 220, inner, (u - 0.1) / 0.5);
  s += tag("بكتيريا", 320, 220, (u - 1.6) / 0.4, ORANGE, 30) + nb("+" + ar(n), 520, 790, (u - 1.6) / 0.4, 22);
  return s;
});
// 11: لما الدم يطلع اللحمة بتعيش أكتر وطعمها أحسن
shot(11, camMove([320, 540, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper() + steakS(320, 520, 1.7, true, t) + sparkle(320, 520, t, ease((u - 0.6) / 0.4), 6, 230);
  s += pbub(160, 250, (u - 0.6) / 0.4, card(-90, -70, 180, 140) + T("أيام", 0, -6, 30, BLUE, 900) + T("أكتر", 0, 36, 26, BLUE, 900));
  s += check(480, 250, (u - 1.0) / 0.4) + tag("طعمها أحسن", 320, 820, (u - 2.0) / 0.4, OLIVE, 28);
  return s;
});
// 12: لو خنقناه؟ الدم بيتحبس جوه العروق
shot(12, camMove([350, 520, 1.0], [360, 500, 1.08]), function (u, d, t) {
  var rp = ease((u - 0.2) / 0.6), dk = ease((u - 1.2) / 0.6), s = paper() + neckX(t, { rope: rp, dark: dk, flow: 1 - dk, beat: 1 });
  s += tag("محبوس", 480, 820, (u - 1.6) / 0.4, ORANGE, 30);
  return s;
});
// 13: والحيوان بيصارع دقايق وهو صاحي
shot(13, camMove([360, 480, 1.05], [400, 420, 1.2]), function (u, d, t) {
  var s = paper() + neckX(t, { rope: 1, dark: 1, flow: 0, brain: 1, shake: 1 });
  s += pbub(160, 250, (u - 0.6) / 0.4, card(-80, -80, 160, 160) + watchS(0, 0, 0.9, t, 0.5));
  s += tag("دقايق", 160, 380, (u - 1.0) / 0.4, ORANGE, 26) + tag("صاحي", 540, 180, (u - 1.8) / 0.4, BLUE, 26);
  return s;
});
// 14: لو موّتناه بالكهربا؟ القلب بيقف والدم بيفضل محبوس
shot(14, camMove([380, 460, 1.0], [300, 620, 1.0]), function (u, d, t) {
  var hit = u > 0.8, stopH = ease((u - 1.6) / 0.4), s = paper() + neckX(t, { flow: 1 - stopH, beat: 1 - stopH, dark: ease((u - 2.6) / 0.6), brain: hit ? 0 : 1, eye: hit ? 0 : 1 });
  if (u > 0.6 && u < 2.0) s += op(0.6 + 0.4 * Math.sin(t * 30), boltS(560, 160, 1.1, BOLT, 20) + boltS(400, 150, 0.7, BOLT, -10));
  s += ecgS(170, 260, 220, t, u > 1.6, (u - 1.4) / 0.4) + tag("القلب بيقف", 170, 370, (u - 1.7) / 0.4, ORANGE, 24);
  s += pbub(480, 880, (u - 2.8) / 0.4, card(-100, -70, 200, 140) + steakS(0, 0, 0.7, false, t));
  return s;
});
// 15–16: الآية من سورة المائدة
var VERSE = ["﴿ حُرِّمَتْ عَلَيْكُمُ ٱلْمَيْتَةُ وَٱلدَّمُ وَلَحْمُ ٱلْخِنزِيرِ", "وَمَآ أُهِلَّ لِغَيْرِ ٱللَّهِ بِهِۦ", "وَٱلْمُنْخَنِقَةُ وَٱلْمَوْقُوذَةُ ﴾"];
function verseScene(u, t, n, hi) {
  var s = paper() + mushaf(320, 800, 1.1, t, 1, "سُورَةُ المَائِدَةِ");
  s += verseCard(130, VERSE, 38, n, [INK, INK, hi ? ORANGE : INK]);
  s += tag("سورة المائدة ٣", 320, 590, 1, MGREEN, 24);
  return s;
}
shot(15, camMove([320, 540, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var s = paper() + mushaf(320, 800, 1.1, t, ease((u - 0.1) / 0.8), "سُورَةُ المَائِدَةِ");
  s += verseCard(130, VERSE, 38, clamp((u - 1.0) / 3.0) * 2, [INK, INK, INK]);
  s += tag("سورة المائدة ٣", 320, 590, (u - 1.2) / 0.4, MGREEN, 24);
  return s;
});
shot(16, camMove([320, 520, 1.05], [320, 380, 1.1]), function (u, d, t) {
  var s = verseScene(u, t, 2 + clamp(u / 0.6), true);
  s += '<path d="M120 ' + f(130 + 50 + 38 * 1.05 + 2 * 38 * 1.55 + 14) + ' H520" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="' + f(400 * ease((u - 0.4) / 0.8)) + ' 600"/>';
  return s;
});
// 17: لو مات من الصعق قبل السكينة… حرام
shot(17, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var hit = u > 0.9, s = yard(t, 760) + sheepS(260, 760, 0.95, t, { eye: hit ? 0 : 1, dim: hit ? 0.6 : 0 });
  if (u > 0.7 && u < 2.0) s += op(0.6 + 0.4 * Math.sin(t * 30), boltS(380, 400, 1.2, BOLT, 15));
  s += pbub(140, 220, (u - 1.4) / 0.4, card(-80, -70, 160, 140) + heart(0, 0, 1.6, "#9a8a80") + crossMark(0, 0, 0.6, 1));
  var kx = lerp(760, 520, ease((u - 2.2) / 0.6)); s += knifeS(kx, 580, 0.8, -30, t, true);
  s += pbub(520, 230, (u - 2.4) / 0.4, card(-90, -50, 180, 100) + T("متأخر", 0, 14, 30, ORANGE, 900));
  s += pbub(320, 920, (u - 3.4) / 0.4, G(0, 0, 1, card(-120, -55, 240, 110, "#fbe3dc") + T("حرام", 0, 22, 56, ORANGE, 900), -6));
  return s;
});
// 18: الحديث: فأحسنوا الذبحة، وليحد شفرته، وليرح ذبيحته
var HAD = ["«إذا ذبحتم فأحسنوا الذِّبحة،", "وليُحِدَّ أحدكم شفرته،", "وليُرِحْ ذبيحته»"];
shot(18, camMove([320, 540, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var s = paper(), k = pop((u - 0.1) / 0.5);
  if (k > 0) {
    var c = card(40, 180, 560, 520, "#fbf4df") + '<rect x="56" y="196" width="528" height="488" rx="10" fill="none" stroke="' + MGOLD + '" stroke-width="4"/>';
    c += T("قال رسول الله ﷺ:", 320, 270, 32, MGREEN, 900);
    var tm = [1.4, 3.6, 5.4];
    HAD.forEach(function (ln, i) { c += op(ease((u - tm[i]) / 0.5), T(ln, 320, 370 + i * 90, 36, i === 1 ? ORANGE : INK, 800)); });
    c += T("رواه مسلم", 320, 660, 22, GREY, 700);
    s += G(320, 440, k, G(-320, -440, 1, c));
  }
  s += op(ease((u - 3.8) / 0.5), knifeS(260, 820, 0.9, 0, t, true));
  return s;
});
// 19: السكينة حامية والإيد سريعة
shot(19, camMove([320, 540, 1.0], [320, 540, 1.1]), function (u, d, t) {
  var sw = clamp((u - 1.5) / 0.4), s = paper() + knifeS(lerp(200, 260, ease(sw)), lerp(520, 470, ease(sw)), 1.6, lerp(0, -18, ease(sw)), t, true);
  s += sparkle(500, 500, t, ease((u - 0.3) / 0.4), 5, 70);
  if (sw > 0 && sw < 1) for (var i = 0; i < 4; i++) s += line(80, 600 + i * 22, 80 + 400 * sw, 560 + i * 22, INK, 3, ' opacity=".4"');
  s += tag("حامية", 470, 300, (u - 0.6) / 0.4, BLUE, 30) + tag("سريعة", 300, 760, (u - 1.7) / 0.4, ORANGE, 30);
  return s;
});
// 20: ماتسنّش السكينة قدام عينه… وماتدبحش واحدة قدام التانية
shot(20, camMove([320, 600, 0.95], [320, 600, 1.0]), function (u, d, t) {
  var s = yard(t, 900);
  // زيزو ورا الحاجز بيسن السكينة
  var P = lerpPose(POSE.STAND, POSE.STAND, 0), zs = 2.3, zx = 130, zy = zStandY(900, zs), sk = Math.sin(t * 9) * 16;
  P = ik(zx, zy, zs, P, [zx + 70 + sk, zy - 40]);
  s += person(zx, zy, zs, P, {}) + knifeS(zx + 74 + sk, zy - 42, 0.42, -10, t, false) + R(zx + 40, zy - 60, 90, 10, "#7d8486", 2, 4);
  s += sparkle(zx + 120, zy - 50, t, 1, 4, 30);
  s += R(255, 560, 40, 340, "#b48a5a", 2.6, 4) + '<rect x="255" y="560" width="40" height="340" fill="url(#hatch)"/>';
  s += sheepS(470, 900, 0.75, t, { head: 30 + Math.sin(t * 2) * 4 });
  s += tag("بعيد عن عينه", 470, 470, (u - 0.8) / 0.4, OLIVE, 26);
  s += pbub(470, 230, (u - 2.0) / 0.4, card(-150, -90, 300, 180) + sheepS(-70, 70, 0.32, t, {}) + sheepS(70, 70, 0.32, t, { flip: true }) + crossMark(0, 10, 0.7, (u - 2.4) / 0.4));
  s += tag("واحدة قدام التانية", 470, 360, (u - 2.6) / 0.4, ORANGE, 20);
  return s;
});
// 21: الكلام ده من أكتر من ألف وأربعمية سنة
shot(21, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var n = counter(u, 0.6, 2.4, 0, 1400), s = paper();
  s += pbub(320, 470, (u - 0.1) / 0.4, card(-170, -150, 340, 300, "#fbf4df") + moon(0, -50, 50, "#e2c46a") + T("+" + ar(n), 0, 80, 66, ORANGE, 900) + T("سنة", 0, 125, 28, INK, 800));
  for (var i = 0; i < 4; i++) { var p = wrap(t * 0.8 + i / 4, 0, 1); s += op(Math.sin(p * Math.PI), calPage(100 + i * 150, 820 - p * 60, "", 1)); }
  return s;
});
// 22: إنجلترا ١٨٢٢: من أوائل قوانين الرفق بالحيوان
shot(22, camMove([320, 560, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper(), k = ease((u - 0.2) / 1.6);
  s += line(70, 700, 570, 700, INK, 4) + circle(110, 700, 12, MGREEN, false, 2.4) + T("القرن السابع", 130, 760, 30, MGREEN, 900);
  s += circle(lerp(110, 530, k), 700, 12, ORANGE, false, 2.4) + T(ar(counter(u, 0.2, 1.8, 632, 1822)), lerp(110, 530, k), 650, 42, ORANGE, 900);
  s += pbub(420, 380, (u - 1.4) / 0.4, G(0, 0, 1, card(-150, -140, 300, 260, "#f6ecd2") + T("Martin's Act", 0, -80, 30, INK, 800) + line(-110, -40, 110, -40, GREY, 3) + line(-110, -10, 110, -10, GREY, 3) + line(-110, 20, 60, 20, GREY, 3) + circle(80, 70, 34, "#b8434a", false, 2.4) + T("١٨٢٢", -50, 80, 34, ORANGE, 900), -4));
  s += tag("إنجلترا", 420, 190, (u - 1.0) / 0.4, BLUE, 26);
  s += pbub(160, 400, (u - 2.6) / 0.4, card(-100, -60, 200, 120) + T("بس!", 0, 16, 44, ORANGE, 900));
  return s;
});
// 23: مشهد المتابعة: لايك ومتابعة
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.0, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.2) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.3) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
