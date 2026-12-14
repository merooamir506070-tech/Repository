// تعمل إيه لو حد بيتكهرب قدامك: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// المطبخ المشترك kitchen() فيه السلك والفيشة ولوحة الكهربا. زيزو المتكهرب وفكري المنقذ بهيكل person() من فيديو الإغماء.
var BRAINC = "#e8a5a0";
function hand(x, y, s, rot) { return G(x, y, s, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), rot); }
var MAMA3X = 200;

// ══════════════ أدوات الفيديو ده ══════════════
var FLK = 900, ZAP = "#ffd23f", ZAPD = "#f2a516", COPPER = "#d9894a", TILE = "#e9e2d0", WALLK = "#f1e6cc", CARD = "#c9a36b", PLAS = "#5aa0c8", SEP = "#e2cfa6", SEPD = "#b99c6b";
// برق متعرّج بين نقطتين
function bolt(x1, y1, x2, y2, t, seed, w) {
  var n = 7, d = "M" + f(x1) + " " + f(y1), dx = x2 - x1, dy = y2 - y1, L_ = Math.hypot(dx, dy) || 1, nx = -dy / L_, ny = dx / L_, ph = Math.floor(t * 14);
  for (var i = 1; i < n; i++) { var k = i / n, o = (hash(i * 7 + ph * 13 + (seed || 0)) - 0.5) * L_ * 0.28; d += " L" + f(x1 + dx * k + nx * o) + " " + f(y1 + dy * k + ny * o); }
  d += " L" + f(x2) + " " + f(y2);
  return '<path d="' + d + '" stroke="' + ZAPD + '" stroke-width="' + f((w || 4) + 5) + '" fill="none" stroke-linejoin="round" opacity=".5"/><path d="' + d + '" stroke="' + ZAP + '" stroke-width="' + f(w || 4) + '" fill="none" stroke-linejoin="round"/><path d="' + d + '" stroke="#fff" stroke-width="1.4" fill="none"/>';
}
// شرارات صغيرة بتنط من نقطة
function sparks(x, y, t, k, n) { if (k <= 0) return ""; var s = ""; n = n || 6; for (var i = 0; i < n; i++) { var p = (t * 2.2 + i / n) % 1, a = hash(i * 3 + Math.floor(t * 2.2 + i / n) * 11) * 6.283; s += op(k * (1 - p), line(x + Math.cos(a) * p * 50, y + Math.sin(a) * p * 50, x + Math.cos(a) * (p * 50 + 12), y + Math.sin(a) * (p * 50 + 12), ZAP, 4)); } return s + op(k * (0.6 + 0.4 * Math.sin(t * 30)), circle(x, y, 10, "#fff6c8", false, 0)); }
// إيك: يحرك دراع (1 القريب، 2 البعيد) لحد نقطة في العالم
function reach(x, y, s, P, flip, tx, ty, arm) {
  P = lerpPose(P, P, 0); var J = joints(P), lx = (tx - x) / s * (flip ? -1 : 1), ly = (ty - y) / s, dx = lx - J.S[0], dy = ly - J.S[1], d = Math.min(Math.hypot(dx, dy), 57.5), a = Math.atan2(dy, dx);
  var al = Math.acos(clamp((30 * 30 + d * d - 28 * 28) / (2 * 30 * d))), ua = a + al, E_ = [J.S[0] + Math.cos(ua) * 30, J.S[1] + Math.sin(ua) * 30];
  P["ua" + (arm || 1)] = ua * 180 / Math.PI; P["fa" + (arm || 1)] = Math.atan2(ly - E_[1], lx - E_[0]) * 180 / Math.PI; return P;
}
// رعشة الكهربا: بيهز الزوايا
function jolt(P, t, a) { var o = lerpPose(P, P, 0); for (var k in o) o[k] += Math.sin(t * 47 + k.length * 3.1) * (a || 3); return o; }
// فيشة الحيطة والفيشة اللي فيها. out 0..1 الفيشة بتتشد
function socket(x, y, out) { var g = R(-34, -44, 68, 88, "#f6f3ea", 2.6, 10) + circle(-12, -6, 6, INK, false, 0) + circle(12, -6, 6, INK, false, 0) + circle(0, 22, 4, "#8a8a8a", false, 1); var px = (out || 0) * 70; g += G(px, 0, 1, R(30, -22, 44, 44, "#3a3633", 2.4, 8) + line(22, -12, 32, -12, "#b9bcc0", 5) + line(22, 4, 32, 4, "#b9bcc0", 5)); return G(x, y, 1, g); }
// سلك من نقطة لنقطة بانحناءة، وجزء نحاس مقشّر عند الأول
function cable(x1, y1, x2, y2, sag) { var mx = (x1 + x2) / 2, my = Math.max(y1, y2) + (sag || 80), d = "M" + f(x1) + " " + f(y1) + " Q" + f(mx) + " " + f(my) + " " + f(x2) + " " + f(y2); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="11" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="#4a4642" stroke-width="7" fill="none" stroke-linecap="round"/>' + line(x1 - 6, y1 - 2, x1 + 14, y1 + 6, COPPER, 6); }
function cablePts(x1, y1, x2, y2, sag) { var mx = (x1 + x2) / 2, my = Math.max(y1, y2) + (sag || 80), P = []; for (var i = 0; i <= 12; i++) { var k = i / 12; P.push([(1 - k) * (1 - k) * x1 + 2 * k * (1 - k) * mx + k * k * x2, (1 - k) * (1 - k) * y1 + 2 * k * (1 - k) * my + k * k * y2]); } return P; }
// لوحة الكهربا (السكينة). off 0..1 السكينة نازلة
function panelBox(x, y, s, off, t) {
  var g = R(-70, -110, 140, 220, "#d9dcde", 3, 8) + '<rect x="-70" y="-110" width="140" height="220" rx="8" fill="url(#hatch)" opacity=".3"/>' + R(-56, -96, 112, 192, "#f4f5f2", 2, 4);
  for (var i = 0; i < 4; i++) g += R(-44 + i * 24, 20, 18, 52, "#fff", 1.8, 3) + R(-40 + i * 24, 30, 10, 14, INK, 0, 2);
  var a = lerp(-30, 30, ease(off || 0));
  g += R(-36, -80, 72, 80, "#fff", 2, 4) + G(0, -40, 1, R(-8, -6, 16, 46, "#c8323a", 2.2, 4) + circle(0, 0, 10, "#9a2a2a", false, 2), a * 2.2 + 180);
  g += T(off > 0.5 ? "OFF" : "ON", 0, -88, 14, off > 0.5 ? INK : "#2fa84f", 900);
  return G(x, y, s, g);
}
// المطبخ: حيطة وبلاط ونافذة ولوحة كهربا وفيشة. o.pl لوحة مقفولة، o.out فيشة متشدة
function kitchen(t, o) {
  o = o || {}; var s = R(-600, -600, 1840, 2200, WALLK, 0) + '<rect x="-600" y="-600" width="1840" height="' + (FLK + 600) + '" fill="url(#grid)" opacity=".5"/>';
  for (var i = -6; i < 14; i++) for (var j = 0; j < 3; j++) s += R(i * 70 + (j % 2) * 35, 470 + j * 50, 70, 50, TILE, 1.2, 0);
  s += R(170, 210, 190, 170, "#dfe9ee", 2.8, 4) + line(265, 210, 265, 380, INK, 2) + line(170, 295, 360, 295, INK, 2) + R(160, 380, 210, 14, WOOD, 2) + '<path d="M190 230 l40 40 M300 230 l30 30" stroke="#fff" stroke-width="4" opacity=".8"/>';
  s += R(-600, FLK, 1840, 700, "#d8c7a6", 0) + '<rect x="-600" y="' + FLK + '" width="1840" height="700" fill="url(#hatch)" opacity=".45"/>' + line(-600, FLK, 1240, FLK, INK, 3);
  s += panelBox(95, 400, 0.85, o.pl || 0, t) + socket(560, 690, o.out || 0);
  return s;
}
// زيزو ماسك السلك: x الحوض، pose واقف وإيده لقدام. بيرجع [svg, نقطة الإيد]
var VX = 250, VS = 2.4;
function victim(t, o) {
  o = o || {}; var hy = FLK - 96 * VS, P = lerpPose(POSE.STAND, POSE.STAND, 0);
  P.ua1 = -8; P.fa1 = 4; P.ua2 = 20; P.fa2 = -30; P.hd = -8; P.tr = -86;
  if (o.free) { P = lerpPose(P, POSE.STAND, ease(o.free)); }
  if (o.shake) P = jolt(P, t, 3 * o.shake);
  var H = jw(VX, hy, VS, P, "W1"), jx = o.shake ? Math.sin(t * 61) * 3 * o.shake : 0;
  return [person(VX + jx, hy, VS, P, { who: "zizo", mouth: o.shake ? 1 : 0 }), [H[0] + 18 + jx, H[1]], hy];
}
// السلك من إيد زيزو للفيشة، والكهربا ماشية فيه
function liveWire(hx, hy, t, live, out) { var s = cable(hx, hy, 526 + (out || 0) * 70, 690, 120); if (live > 0) { var P = cablePts(hx, hy, 526, 690, 120); for (var i = 0; i < 3; i++) { var a = P[(Math.floor(t * 9) + i * 4) % 12], b = P[((Math.floor(t * 9) + i * 4) % 12) + 1]; s += op(live, bolt(a[0], a[1] - 10, b[0], b[1] - 10, t, i, 3)); } s += sparks(hx, hy, t, live, 7); } return s; }
// برق حوالين الجسم
function bodyZap(x, y0, y1, t, k) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 3; i++) { var yy = lerp(y0, y1, hash(i + Math.floor(t * 8) * 5)); s += op(k, bolt(x - 70, yy, x + 70, yy + (hash(i * 9 + Math.floor(t * 8)) - 0.5) * 60, t, i * 5, 3)); } return s; }
// فكري المنقذ
function rescuer(x, y, s, P, o) { o = o || {}; o.who = "fikri"; return person(x, y, s, P, o); }
// الموبايل برقم
function phone(x, y, s, num, k, t) { k = pop(k); if (k <= 0) return ""; var g = R(-60, -110, 120, 220, "#2b2a2a", 3, 16) + R(-50, -92, 100, 172, "#e9f1f4", 1.6, 4) + T(num, 0, -20, 46, INK, 900) + circle(0, 40, 22, "#2fa84f", false, 2.4) + shape("M-10 32 C-12 40 -2 52 8 50 L12 46 L6 40 L2 43 C-2 41 -4 38 -3 35 L1 32 L-4 26 Z", "#fff", false, 0); for (var i = 0; i < 3; i++) { var p = (t * 1.2 + i / 3) % 1; g += op(1 - p, '<path d="M' + f(70 + p * 30) + ' -60 q16 40 0 80" stroke="' + ORANGE + '" stroke-width="4" fill="none"/>'); } return G(x, y, k * s, g, Math.sin(t * 20) * 2); }
// مقشة خشب
function broom(x, y, s, rot) { return G(x, y, s, R(-6, -260, 12, 260, WOOD, 2.4, 5) + '<rect x="-6" y="-260" width="12" height="260" fill="url(#hatch)" opacity=".4"/>' + shape("M-40 0 L40 0 L56 70 L-56 70 Z", "#d9b25a", true, 2.6) + R(-44, -6, 88, 16, "#8a3a2a", 2.2, 4), rot || 0); }
function plasticChair(x, y, s) { return G(x, y, s, R(-60, -150, 120, 90, PLAS, 2.6, 14) + R(-70, -60, 140, 18, PLAS, 2.6, 6) + shape("M-62 -42 L-74 70 L-60 70 L-46 -42 Z", PLAS, false, 2.4) + shape("M62 -42 L74 70 L60 70 L46 -42 Z", PLAS, false, 2.4) + R(-40, -130, 80, 10, "#fff", 0, 5, ' opacity=".5"')); }
function bookS(x, y, s) { return G(x, y, s, R(-70, -40, 140, 80, "#a8432e", 2.8, 6) + R(-62, -30, 124, 60, "#f6f3ea", 1.6, 2) + R(-70, -40, 20, 80, "#7e2f20", 2.4, 4) + line(-40, -14, 50, -14, "#bbb", 3) + line(-40, 0, 50, 0, "#bbb", 3) + line(-40, 14, 50, 14, "#bbb", 3)); }
function pipe(x, y, s, rot) { return G(x, y, s, R(-120, -14, 240, 28, "#9aa1a6", 2.6, 6) + R(-120, -14, 240, 9, "#c9cdd2", 0, 4) + R(-130, -20, 22, 40, "#7f868b", 2.4, 4), rot); }
function bucket(x, y, s, t) { var g = shape("M-70 -60 L70 -60 L56 70 L-56 70 Z", "#7aa6d6", true, 2.8) + E(0, -60, 70, 14, "#bfe0f2", 2.4) + '<path d="M-70 -60 C-70 -130 70 -130 70 -60" stroke="' + INK + '" stroke-width="4" fill="none"/>'; for (var i = 0; i < 3; i++) { var p = (t * 0.9 + i / 3) % 1; g += op(1 - p, dropS(-30 + i * 30, -70 - p * 50, 0.35, "#9fd0e8")); } return G(x, y, s, g); }
function towel(x, y, s, t) { var g = shape("M-60 -80 L60 -80 L56 80 C30 90 -30 90 -56 80 Z", "#e9a3a0", true, 2.6) + line(-60, -50, 60, -50, "#fff", 6); for (var i = 0; i < 3; i++) { var p = (t * 0.8 + i / 3) % 1; g += op(1 - p, dropS(-30 + i * 30, 96 + p * 70, 0.3, "#9fd0e8")); } return G(x, y, s, g); }
function cardboard(x, y, w) { return R(x - w / 2, y - 14, w, 14, CARD, 2.4, 2) + '<rect x="' + f(x - w / 2) + '" y="' + f(y - 14) + '" width="' + w + '" height="14" fill="url(#hatch)" opacity=".5"/>'; }
// عمود كهربا وشارع
function street(t) { var s = R(-600, -600, 1840, 2200, "#dfe9ee", 0) + R(-600, 640, 1840, 900, "#cfc6b2", 0) + '<rect x="-600" y="640" width="1840" height="900" fill="url(#hatch)" opacity=".35"/>' + line(-600, 640, 1240, 640, INK, 3); for (var i = 0; i < 4; i++) s += R(-200 + i * 260 - (t * 20) % 260, 820, 120, 12, "#fff", 0, 4); s += R(-600, 760, 1840, 4, "#a99", 0); return s; }
function pole(x, yB, t) { return R(x - 14, yB - 520, 28, 520, "#8a6a4a", 2.6, 4) + '<rect x="' + f(x - 14) + '" y="' + f(yB - 520) + '" width="28" height="520" fill="url(#hatch)" opacity=".5"/>' + R(x - 110, yB - 500, 220, 16, "#6e5a44", 2.4, 3) + circle(x - 90, yB - 512, 9, "#e9f1f4", false, 2) + circle(x + 90, yB - 512, 9, "#e9f1f4", false, 2); }
// جسم من قدام شفاف (ميه جوه). lvl مستوى المية
function bodyFront(x, y, s, t, o) {
  o = o || {}; var d = "M0 -250 C-30 -250 -36 -224 -34 -206 C-32 -186 -20 -176 -12 -172 L-12 -158 C-40 -154 -70 -146 -78 -130 L-96 -20 C-98 -8 -90 -4 -86 -14 L-66 -110 L-62 -40 L-58 20 L-52 140 L-50 236 L-24 236 L-14 50 L-4 40 L4 40 L14 50 L24 236 L50 236 L52 140 L58 20 L62 -40 L66 -110 L86 -14 C90 -4 98 -8 96 -20 L78 -130 C70 -146 40 -154 12 -158 L12 -172 C20 -176 32 -186 34 -206 C36 -224 30 -250 0 -250 Z";
  var g = shape(d, "#f4ece0", false, 3), lv = o.lvl == null ? 0 : o.lvl, top = lerp(236, -250, lv), w = Math.sin(t * 3) * 6;
  if (lv > 0) g += clipD(d, '<path d="M-120 ' + f(top) + ' Q-60 ' + f(top - w) + ' 0 ' + f(top) + ' T120 ' + f(top) + ' L120 260 L-120 260 Z" fill="#9fd0e8" opacity=".85"/>' + (o.ions ? (function () { var q = ""; for (var i = 0; i < 16; i++) { var px = -60 + hash(i) * 120 + Math.sin(t * 2 + i) * 8, py = lerp(top + 20, 220, hash(i * 3)) + Math.cos(t * 2.3 + i) * 8; q += circle(px, py, 7, i % 2 ? ORANGE : BLUE, false, 1.2) + T(i % 2 ? "+" : "−", px, py + 4, 11, "#fff", 900); } return q; })() : ""));
  if (o.heart != null) g += G(10, -110, 1, heartA(0, 0, 0.5, t, o.heart));
  g += '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  return G(x, y, s, g);
}
// قلب تشريحي بسيط. vf 0..1 بيترعش
function heartA(x, y, s, t, vf) { var b = vf > 0.5 ? 1 + 0.04 * Math.sin(t * 40) : 1 + 0.07 * Math.max(0, Math.sin(t * 7)), r = vf > 0.5 ? Math.sin(t * 50) * 3 : 0; return G(x, y, s * b, shape("M-10 -60 C-10 -90 30 -90 30 -60 L30 -40 C70 -50 90 -10 70 30 C50 70 10 90 -10 100 C-50 70 -90 40 -80 -10 C-74 -40 -40 -50 -20 -40 Z", "#c8484a", true, 3) + R(-8, -96, 18, 40, "#d9706a", 2.4, 6) + R(16, -100, 16, 44, "#6f8fb3", 2.4, 6), r); }
// رسم القلب: mode 0 طبيعي، 1 ملخبط، 2 خط
function ecg(x, y, w, h, t, mode) {
  var d = "", n = 80; for (var i = 0; i <= n; i++) { var px = i / n * w, tt = t * 1.4 - i / n * 2.2, ph = ((tt % 1) + 1) % 1, v = 0;
    if (mode === 0) v = ph < 0.05 ? -ph * 8 : ph < 0.08 ? -0.4 + (ph - 0.05) * 50 : ph < 0.11 ? 1.1 - (ph - 0.08) * 45 : ph > 0.3 && ph < 0.4 ? Math.sin((ph - 0.3) * 31) * 0.15 : 0;
    else if (mode === 1) v = Math.sin(tt * 37) * 0.35 + Math.sin(tt * 23 + 1) * 0.25 + (hash(i + Math.floor(t * 12)) - 0.5) * 0.2;
    d += (i ? " L" : "M") + f(x + px) + " " + f(y - v * h * 0.45); }
  return R(x - 14, y - h * 0.62, w + 28, h * 1.1, "#1f2a2a", 3, 10) + '<path d="' + d + '" stroke="' + (mode === 1 ? "#ff6a5a" : "#7ee08a") + '" stroke-width="3.4" fill="none" stroke-linejoin="round"/>';
}
// دراع من الجنب (أشعة): الكوع شمال والإيد يمين ماسكة سلك واقف. grip 0..1 الصوابع بتقفل، fl قوة القفل، ex قوة الفتح
function armX(t, o) {
  o = o || {}; var s = R(-600, -600, 1840, 2200, "#1d2426", 0) + '<rect x="-600" y="-600" width="1840" height="2200" fill="url(#hatchW)" opacity=".06"/>', live = o.live || 0;
  var arm = "M40 440 C140 420 300 430 420 450 L470 450 C520 446 540 470 540 500 L540 560 C540 590 520 610 480 610 L420 606 C300 620 140 640 40 640 Z";
  s += shape(arm, "#f2c7a6", false, 3) + clipD(arm, '<rect x="0" y="400" width="640" height="260" fill="#e8b48f" opacity=".5"/>');
  s += shape("M40 520 C160 505 300 512 420 520 L420 534 C300 528 160 528 40 540 Z", BONE, false, 2.2) + shape("M40 548 C160 544 300 548 420 548 L420 562 C300 562 160 566 40 570 Z", BONE, false, 2.2);
  var cf = o.cf || 0, ce = o.ce || 0, puls = live > 0 ? 0.5 + 0.5 * Math.sin(t * 30) : 0;
  s += shape("M60 572 C150 " + f(600 + cf * 18) + " 300 " + f(600 + cf * 16) + " 420 582 L420 592 C300 " + f(614 + cf * 18) + " 150 " + f(620 + cf * 18) + " 60 598 Z", MUSC, true, 2.6);
  s += shape("M60 476 C150 " + f(466 - ce * 8) + " 300 " + f(466 - ce * 8) + " 420 472 L420 480 C300 " + f(482 - ce * 6) + " 150 " + f(486 - ce * 6) + " 60 494 Z", "#d98a7c", true, 2.2);
  if (live > 0) s += op(live * puls, clipD(arm, '<rect x="0" y="400" width="640" height="260" fill="' + ZAP + '" opacity=".25"/>'));
  // الكف والصوابع حوالين السلك
  var g = clamp(o.grip == null ? 1 : o.grip), cx = 600;
  s += R(cx - 14, 260, 28, 520, "#4a4642", 3, 10) + R(cx - 8, 470, 16, 120, COPPER, 1.8, 4);
  for (var i = 0; i < 4; i++) { var fy = 488 + i * 26, ex_ = lerp(640, 600, g), ey_ = fy + lerp(0, 22, g), d_ = "M520 " + f(fy) + " C" + f(lerp(600, 590, g)) + " " + f(fy - lerp(0, 14, g)) + " " + f(lerp(650, 628, g)) + " " + f(fy + lerp(0, 4, g)) + " " + f(ex_) + " " + f(ey_);
    s += '<path d="' + d_ + '" stroke="' + INK + '" stroke-width="25" fill="none" stroke-linecap="round"/><path d="' + d_ + '" stroke="#f2c7a6" stroke-width="20" fill="none" stroke-linecap="round"/>'; }
  s += G(520, 470, 1, R(0, -10, 58, 20, "#f2c7a6", 2.4, 10), lerp(-40, 10, g));
  if (live > 0) { s += bolt(cx, 300, cx + 2, 470, t, 1, 4) + bolt(560, 530, 300, 520, t, 4, 3 * live) + bolt(420, 560, 120, 540, t, 8, 2.5 * live); }
  return s;
}
// مولّد قديم (دينامو) بلون السيبيا
function dynamo(x, y, s, t) { var g = R(-150, 60, 300, 30, "#7a6248", 2.6, 4) + shape("M-120 60 L-100 -60 L100 -60 L120 60 Z", "#8c7556", true, 2.8) + circle(0, -20, 70, "#6b5a45", true, 3) + circle(0, -20, 50, "#a8895e", false, 2.4); for (var i = 0; i < 8; i++) { var a = i / 8 * 6.283 + t * 4; g += line(Math.cos(a) * 10, -20 + Math.sin(a) * 10, Math.cos(a) * 46, -20 + Math.sin(a) * 46, "#5a4a38", 4); } g += circle(180, -10, 60, "none", false, 3) + '<path d="M0 -90 L180 -70 M0 50 L180 50" stroke="' + INK + '" stroke-width="4"/>' + G(180, -10, 1, line(-60, 0, 60, 0, INK, 4) + line(0, -60, 0, 60, INK, 4), t * 200); return G(x, y, s, g); }
function eChair(x, y, s) { return G(x, y, s, R(-60, -200, 16, 200, WOOD, 2.6) + R(44, -200, 16, 200, WOOD, 2.6) + R(-70, -60, 140, 22, WOOD, 2.6, 4) + R(-60, -38, 14, 110, WOOD, 2.4) + R(46, -38, 14, 110, WOOD, 2.4) + R(-80, -110, 40, 14, WOOD, 2.2) + R(40, -110, 40, 14, WOOD, 2.2) + E(0, -214, 46, 16, "#8a8f93", 2.4) + '<path d="M30 -220 C80 -260 120 -200 140 -160" stroke="' + INK + '" stroke-width="5" fill="none"/>'); }
function sepiaBg(t) { return R(-600, -600, 1840, 2200, SEP, 0) + '<rect x="-600" y="-600" width="1840" height="2200" fill="url(#hatch)" opacity=".25"/>' + R(-600, 860, 1840, 700, "#cdb488", 0) + line(-600, 860, 1240, 860, INK, 3); }
function frameSep(s) { return s + R(14, 180, 612, 820, "none", 6, 4, ' stroke="' + SEPD + '"'); }
function ambulance(x, y, s, t) { var g = R(-150, -110, 300, 120, "#fff", 2.8, 10) + R(60, -150, 90, 50, "#fff", 2.8, 8) + R(-150, -40, 300, 14, "#c8323a", 0) + R(-40, -96, 18, 50, "#c8323a", 0) + R(-56, -80, 50, 18, "#c8323a", 0) + R(80, -96, 60, 40, "#bfe0f2", 2, 4) + circle(-90, 14, 28, INK, false, 2) + circle(-90, 14, 12, "#aaa", false, 0) + circle(90, 14, 28, INK, false, 2) + circle(90, 14, 12, "#aaa", false, 0); var fl = Math.sin(t * 12) > 0; g += R(90, -166, 30, 16, fl ? "#3a8fe0" : "#c8323a", 2, 4) + op(0.5, circle(105, -158, 30, fl ? "#3a8fe0" : "#c8323a", false, 0)); return G(x, y, s, g); }
// جلد مقطوع: الطبقات، وحرق صغير فوق، وتلف كبير جوه
function skinSec(t, k) {
  var s = R(-600, -600, 1840, 2200, "#f6efe2", 0), lay = [[300, "#f2c7a6", "الجلد"], [370, "#e8a58e", ""], [460, "#f3dc9c", "دهون"], [580, "#c4524a", "عضلات"], [900, "#ead8c0", "عضم"]];
  var y0 = 300; for (var i = 0; i < lay.length - 1; i++) { s += R(-600, lay[i][0], 1840, lay[i + 1][0] - lay[i][0], lay[i][1], 2.6, 0) + '<rect x="-600" y="' + lay[i][0] + '" width="1840" height="' + (lay[i + 1][0] - lay[i][0]) + '" fill="url(#hatch)" opacity=".3"/>'; if (lay[i][2]) s += T(lay[i][2], 110, lay[i][0] + 40, 24, INK, 800); }
  s += E(320, 300, 30, 10, "#3a2a20", 2);
  var kk = ease(k || 0); if (kk > 0) s += op(0.85, shape("M300 300 C250 " + f(300 + 150 * kk) + " " + f(320 - 190 * kk) + " " + f(300 + 300 * kk) + " 320 " + f(300 + 330 * kk) + " C" + f(320 + 190 * kk) + " " + f(300 + 300 * kk) + " 390 " + f(300 + 150 * kk) + " 340 300 Z", "#6b2a24", true, 3)) + op(kk * (0.5 + 0.5 * Math.sin(t * 6)), circle(320, 300 + 200 * kk, 30, ZAP, false, 0));
  return s;
}

// ══════════════ المشاهد ══════════════
// 0: زيزو ماسك السلك وبيتكهرب في المطبخ
shot(0, camMove([330, 600, 1.0], [330, 580, 1.08]), function (u, d, t) {
  var v = victim(t, { shake: 1 }), s = kitchen(t) + liveWire(v[1][0], v[1][1], t, 1) + v[0] + bodyZap(VX, v[2] - 150, v[2] + 60, t, 1);
  s += tag("تعمل إيه؟", 330, 260, (u - 1.2) / 0.4, ORANGE, 34);
  return s;
});
// 1: فكري جاي يشده بإيده: علامة X واوعى
shot(1, camMove([300, 600, 1.0], [300, 600, 1.04]), function (u, d, t) {
  var v = victim(t, { shake: 1 }), k = ease((u - 0.2) / 1.6), rx = lerp(-60, 60, k), P = reach(rx, FLK - 96 * 2.2, 2.2, lerpPose(POSE.STAND, POSE.WALK, 0.3 * Math.sin(t * 6)), false, VX - 40, v[2] - 80, 1);
  var s = kitchen(t) + rescuer(rx, FLK - 96 * 2.2, 2.2, P, { mouth: 1 }) + liveWire(v[1][0], v[1][1], t, 1) + v[0] + bodyZap(VX, v[2] - 150, v[2] + 60, t, 0.7);
  s += crossMark(150, 480, 1.4, (u - 2.1) / 0.4) + tag("اوعى!", 150, 300, (u - 2.4) / 0.4, ORANGE, 40);
  return s;
});
// 2: زووم على الإيد القافشة على السلك وعلامة استفهام
shot(2, camMove([380, 580, 1.3], [400, 570, 1.5]), function (u, d, t) {
  var v = victim(t, { shake: 0.7 }), s = kitchen(t) + liveWire(v[1][0], v[1][1], t, 1) + v[0];
  s += ring(v[1][0], v[1][1], 42, t, ease((u - 0.3) / 0.8)) + qMark(500, 440, (u - 0.9) / 0.4, t, 0.55);
  return s;
});
// 3: الدراع من جوه: الكهربا بتشد كل العضلات
shot(3, camMove([330, 520, 1.0], [330, 530, 1.06]), function (u, d, t) {
  var c = ease((u - 0.8) / 0.6), s = armX(t, { live: 1, cf: c, ce: c, grip: 0.4 + 0.6 * c });
  s += tag("عضلات", 240, 720, (u - 1.2) / 0.4, ORANGE, 28) + tag("عضلات", 240, 370, (u - 1.4) / 0.4, ORANGE, 28);
  s += tag("بتنشد كلها", 320, 880, (u - 1.9) / 0.4, ORANGE, 32);
  return s;
});
// 4: عضلات القفل أقوى من عضلات الفتح: الإيد بتقفش
shot(4, camMove([330, 530, 1.06], [360, 540, 1.12]), function (u, d, t) {
  var g = ease((u - 2.2) / 0.8), s = armX(t, { live: 1, cf: 1, ce: 0.5, grip: 0.7 + 0.3 * g });
  s += tag("عضلات القفل", 220, 740, (u - 0.2) / 0.4, OLIVE, 28) + tag("عضلات الفتح", 220, 350, (u - 0.9) / 0.4, BLUE, 24);
  s += pbub(470, 740, (u - 1.4) / 0.4, R(-70, -30, 140, 60, OLIVE, 3, 10) + T("أقوى", 0, 12, 30, "#fff", 900)) + pbub(450, 350, (u - 1.6) / 0.4, R(-60, -24, 120, 48, BLUE, 3, 10) + T("أضعف", 0, 9, 24, "#fff", 900));
  s += arrow(150, 660, 480, 660, ZAP, 6, ease((u - 2.0) / 0.6)) + tag("غصب عنه", 320, 900, (u - 3.2) / 0.4, ORANGE, 32);
  return s;
});
// 5: الدايرة: من الفيشة للسلك للإيد للجسم للرجل للأرض
shot(5, camMove([320, 620, 1.0], [320, 610, 1.03]), function (u, d, t) {
  var v = victim(t, { shake: 0.6 }), s = kitchen(t) + liveWire(v[1][0], v[1][1], t, 0.5) + v[0];
  var P = cablePts(v[1][0], v[1][1], 526, 690, 120).reverse().concat([[VX + 70, v[2] - 120], [VX + 10, v[2] - 60], [VX, v[2]], [VX + 4, FLK - 10], [VX + 4, FLK + 60], [-100, FLK + 60]]);
  var k = ease((u - 0.3) / 1.8); s += '<path d="' + poly(P) + '" stroke="' + ZAP + '" stroke-width="9" fill="none" stroke-dasharray="2000" stroke-dashoffset="' + f(2000 * (1 - k)) + '" opacity=".75" stroke-linejoin="round"/>';
  if (k > 0.9) s += flow(P, t, 14, ZAP, 0.4, 7);
  s += tag("جزء من الدايرة", 320, 280, (u - 1.0) / 0.4, ORANGE, 32) + label(-40, FLK + 60, 140, FLK + 110, "الأرض", OLIVE, ease((u - 2.0) / 0.6), 26);
  return s;
});
// 6: لو لمسته: التيار بيعدي في فكري كمان
shot(6, camMove([260, 600, 1.0], [260, 600, 1.04]), function (u, d, t) {
  var v = victim(t, { shake: 1 }), tc = ease((u - 0.3) / 0.8), on = u > 1.2 ? 1 : 0, rx = lerp(-40, 60, tc), ry = FLK - 96 * 2.2;
  var P = reach(rx, ry, 2.2, POSE.STAND, false, VX - 30, v[2] - 90, 1); if (on) P = jolt(P, t, 3);
  var s = kitchen(t) + rescuer(rx + (on ? Math.sin(t * 57) * 3 : 0), ry, 2.2, P, { mouth: on }) + liveWire(v[1][0], v[1][1], t, 1) + v[0] + bodyZap(VX, v[2] - 150, v[2] + 60, t, 1) + bodyZap(rx, ry - 150, ry + 60, t, on);
  s += tag("واحد", VX + 40, 280, (u - 1.6) / 0.4, ORANGE, 30) + tag("اتنين", rx - 10, 360, (u - 2.0) / 0.4, ORANGE, 30);
  return s;
});
// 7: الجسم ستين في المية مية وأملاح
shot(7, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var lv = 0.6 * ease((u - 0.3) / 1.6), s = paper() + bodyFront(250, 620, 1.35, t, { lvl: lv, ions: u > 2.4 });
  s += nb(ar(Math.round(lv * 100)) + "٪", 500, 420, 1, 30) + label(270, 640, 500, 560, "مية", BLUE, ease((u - 1.0) / 0.6), 28) + label(240, 760, 500, 760, "أملاح", ORANGE, ease((u - 2.6) / 0.6), 28);
  s += tag("بيوصّل", 470, 940, (u - 3.4) / 0.4, OLIVE, 30);
  return s;
});
// 8: مية ملّي أمبير على القلب: الرسم بيتلخبط
shot(8, camMove([320, 540, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var vf = u > 2.4 ? 1 : 0, s = paper() + bodyFront(250, 620, 1.35, t, { lvl: 0.6, heart: vf });
  var P = [[130, 500], [180, 470], [260, 470], [340, 470]], k = ease((u - 0.3) / 0.8);
  s += op(k, bolt(140, 500, 258, 470, t, 2, 3) + bolt(258, 470, 380, 500, t, 6, 3));
  s += nb(ar(counter(u, 0.4, 1.8, 0, 100)) + " mA", 480, 300, 1, 24) + ecg(380, 800, 200, 110, t, vf);
  s += tag("بتلخبطه", 480, 940, (u - 2.8) / 0.4, ORANGE, 30);
  return s;
});
// 9: أول خطوة: اقطع الكهربا من المصدر (الكاميرا على لوحة الكهربا)
shot(9, camMove([300, 560, 1.0], [200, 500, 1.25]), function (u, d, t) {
  var v = victim(t, { shake: 1 }), s = kitchen(t) + liveWire(v[1][0], v[1][1], t, 1) + v[0] + bodyZap(VX, v[2] - 150, v[2] + 60, t, 0.7);
  s += callout("1", 95, 255, (u - 0.2) / 0.4) + ring(95, 400, 110, t, ease((u - 1.0) / 0.8)) + tag("المصدر", 160, 560, (u - 1.4) / 0.4, ORANGE, 26);
  return s;
});
// 10: السكينة بتتقفل، أو الفيشة بتتشد: الكهربا بتقف
shot(10, camMove([260, 560, 1.12], [300, 590, 1.0]), function (u, d, t) {
  var off = ease((u - 0.8) / 0.4), live = 1 - off, v = victim(t, { shake: live }), rx = 95 + 45, P = reach(rx, FLK - 96 * 2.2, 2.2, POSE.STAND, true, 95, 380 - off * 30, 1);
  var s = kitchen(t, { pl: off }) + rescuer(rx, FLK - 96 * 2.2, 2.2, P, { flip: true }) + liveWire(v[1][0], v[1][1], t, live) + v[0] + bodyZap(VX, v[2] - 150, v[2] + 60, t, live * 0.7);
  s += tag("OFF", 110, 250, (u - 1.2) / 0.4, OLIVE, 28);
  s += inset(520, 360, 100, socket(-30, 0, ease((u - 1.8) / 0.6)) + T("الفيشة", 0, 80, 22, INK, 800), (u - 1.6) / 0.4);
  return s;
});
// 11: مش عارف توصل؟ هات حاجة ناشفة
shot(11, camMove([300, 590, 1.0], [300, 600, 1.04]), function (u, d, t) {
  var v = victim(t, { shake: 1 }), s = kitchen(t) + liveWire(v[1][0], v[1][1], t, 1) + v[0] + bodyZap(VX, v[2] - 150, v[2] + 60, t, 0.6);
  s += crossMark(95, 400, 0.9, (u - 0.3) / 0.4) + qMark(95, 250, (u - 0.6) / 0.4, t, 0.6);
  s += tag("ناشفة", 450, 280, (u - 1.6) / 0.4, OLIVE, 30) + tag("مش بتوصّل", 450, 360, (u - 2.0) / 0.4, BLUE, 26);
  return s;
});
// 12: مقشة خشب، كرسي بلاستيك، كتاب تخين
shot(12, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper(), b = Math.sin(t * 2) * 5;
  s += pbub(130, 620 + b, (u - 0.1) / 0.4, broom(0, 120, 1.15, 0)) + pbub(320, 640 - b, (u - 1.0) / 0.4, plasticChair(0, 0, 1.3)) + pbub(510, 640 + b, (u - 1.8) / 0.4, bookS(0, 0, 1.2));
  s += tag("خشب", 130, 840, (u - 0.4) / 0.4, OLIVE, 26) + tag("بلاستيك", 320, 840, (u - 1.3) / 0.4, BLUE, 26) + tag("كتاب", 510, 840, (u - 2.1) / 0.4, ORANGE, 26);
  s += check(130, 340, (u - 0.6) / 0.4) + check(320, 340, (u - 1.5) / 0.4) + check(510, 340, (u - 2.3) / 0.4);
  return s;
});
// 13: فكري واقف على كرتونة وبيزق السلك بالمقشة
shot(13, camMove([300, 600, 1.0], [330, 600, 1.08]), function (u, d, t) {
  var pk = ease((u - 1.6) / 1.0), live = 1 - pk, rx = 40, ry = FLK - 14 - 96 * 2.2, s = kitchen(t);
  var vv = victim(t, { shake: live, free: pk }), H = vv[1];
  var wx = lerp(H[0], H[0] + 110, pk), wy = lerp(H[1], H[1] + 160, pk);
  s += cardboard(rx + 10, FLK, 170) + label(rx + 10, FLK - 6, rx + 10, FLK + 70, "كرتونة", OLIVE, ease((u - 0.6) / 0.5), 24);
  var tip = [lerp(wx - 30, wx + 10, pk), wy - 20], P = reach(rx, ry, 2.2, POSE.STAND, false, tip[0] - 120, tip[1] + 60, 1); P = reach(rx, ry, 2.2, P, false, tip[0] - 150, tip[1] + 80, 2);
  s += rescuer(rx, ry, 2.2, P, {}) + cable(wx, wy, 526, 690, 120 - pk * 60) + vv[0];
  var ang = Math.atan2(tip[1] - (tip[1] + 100), tip[0] - (tip[0] - 170)) * 180 / Math.PI;
  s += broom(tip[0], tip[1], 0.9, ang - 90 + 180) ;
  if (live > 0.05) s += sparks(wx, wy, t, live, 6) + bodyZap(VX, vv[2] - 150, vv[2] + 60, t, live * 0.6);
  s += tag("بعيد عنه", 480, 300, (u - 2.8) / 0.4, OLIVE, 30);
  return s;
});
// 14: حديد أو مبلول أو مية: لأ
shot(14, camMove([320, 580, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var s = paper();
  s += pbub(320, 360, (u - 0.1) / 0.4, pipe(0, 0, 1.2, -12)) + pbub(160, 680, (u - 0.8) / 0.4, towel(0, 0, 1.1, t)) + pbub(470, 700, (u - 1.8) / 0.4, bucket(0, 0, 1.1, t));
  s += crossMark(320, 360, 1.1, (u - 0.5) / 0.4) + crossMark(160, 680, 1.0, (u - 1.2) / 0.4) + crossMark(470, 700, 1.0, (u - 2.2) / 0.4);
  s += tag("حديد", 320, 480, (u - 0.4) / 0.4, ORANGE, 26) + tag("مبلولة", 160, 870, (u - 1.1) / 0.4, BLUE, 26) + tag("مية", 470, 870, (u - 2.1) / 0.4, BLUE, 26);
  return s;
});
// 15: سلك ضغط عالي واقع في الشارع: ابعد عشرة متر واتصل ١٢١
shot(15, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = street(t) + pole(150, 640, t), gx = 300, gy = 720;
  s += '<path d="M60 128 C120 300 200 560 ' + gx + ' ' + gy + '" stroke="' + INK + '" stroke-width="6" fill="none"/>' + sparks(gx, gy, t, 1, 8) + bolt(gx - 40, gy + 4, gx + 50, gy - 6, t, 3, 3);
  var rk = ease((u - 1.0) / 1.0); s += '<ellipse cx="' + gx + '" cy="' + gy + '" rx="' + f(220 * rk) + '" ry="' + f(70 * rk) + '" fill="' + ORANGE + '" fill-opacity=".12" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="14 10"/>';
  s += nb("١٠ متر", 300, 860, ease((u - 1.6) / 0.4), 22);
  var P = lerpPose(POSE.PHONE, POSE.PHONE, 0); s += rescuer(570, 640 - 96 * 1.4, 1.4, P, { flip: true });
  s += phone(430, 360, 0.9, "١٢١", (u - 2.6) / 0.4, t);
  return s;
});
// 16: بعد ما بعد عن الكهربا: تقدر تلمسه عادي
var LX = 400, LS = 2.2;
function lying(t, o) { o = o || {}; var P = lerpPose(POSE.LIE, POSE.LIE, 0); P.hd = o.hd || 0; return person(LX, FLK - 13 * LS, LS, P, { who: "zizo", eyes: o.eyes == null ? 0 : o.eyes }); }
function kitchenOff(t) { return kitchen(t, { pl: 1 }) + cable(500, 840, 526, 690, 40); }
shot(16, camMove([330, 640, 1.06], [320, 640, 1.12]), function (u, d, t) {
  var s = kitchenOff(t), kx = 160, P = reach(kx, FLK - 60 * LS, LS, POSE.KNEEL, false, LX - 110, FLK - 26 * LS, 1);
  s += rescuer(kx, FLK - 60 * LS, LS, P, {}) + lying(t);
  s += tag("مش مكهرب", 330, 470, (u - 1.6) / 0.4, OLIVE, 32) + check(330, 360, (u - 2.0) / 0.4);
  return s;
});
// 17: بيتنفس ولا لأ؟ واتصل ١٢٣
shot(17, camMove([300, 640, 1.06], [300, 620, 1.0]), function (u, d, t) {
  var s = kitchenOff(t), kx = 110, P = lerpPose(POSE.KNEEL, POSE.KNEEL, 0); P.tr = -40; P.hd = 40;
  s += rescuer(kx, FLK - 60 * LS, LS, P, {}) + lying(t);
  s += bubble("بيتنفس؟", 300, 520, (u - 0.3) / 0.4, 30, -60);
  for (var i = 0; i < 3; i++) { var q = (t * 0.8 + i / 3) % 1; s += op((1 - q) * ease((u - 0.6) / 0.4), '<path d="M' + f(270 - q * 30) + ' ' + f(830 - q * 40) + ' q-10 -10 0 -20" stroke="' + BLUE + '" stroke-width="3" fill="none"/>'); }
  s += phone(520, 420, 0.9, "١٢٣", (u - 1.9) / 0.4, t);
  return s;
});
// 18: تدليك القلب في نص الصدر، مية لمية وعشرين في الدقيقة
shot(18, camMove([330, 680, 1.15], [330, 680, 1.22]), function (u, d, t) {
  var s = kitchenOff(t), bp = Math.max(0, Math.sin(t * 2 * Math.PI * 1.85)), cx = LX - 95, cy = FLK - 25 * LS + bp * 10, kx = cx - 70, ky = FLK - 55 * LS - 6;
  var P = lerpPose(POSE.CPR, POSE.CPR, 0); P.tr = -60; P = reach(kx, ky + bp * 8, LS, P, false, cx, cy, 1); P = reach(kx, ky + bp * 8, LS, P, false, cx - 4, cy, 2);
  s += rescuer(kx, ky + bp * 8, LS, P, {}) + lying(t);
  s += ring(cx, cy, 40, t, ease((u - 0.4) / 0.6)) + tag("نص الصدر", cx, 560, (u - 0.8) / 0.4, ORANGE, 28);
  s += nb("١٠٠ – ١٢٠ / دقيقة", 330, 1000, ease((u - 2.2) / 0.4), 20) + op(ease((u - 2.2) / 0.4), heart(560, 560, 1 + bp * 0.25, "#c8323a"));
  return s;
});
// 19: قام وقال أنا كويس… لازم المستشفى
shot(19, camMove([320, 620, 1.0], [320, 620, 1.04]), function (u, d, t) {
  var s = kitchenOff(t), P = lerpPose(POSE.SIT, POSE.SIT, 0); P.th1 = -4; P.sh1 = 4; P.th2 = -8; P.sh2 = 0; P.tr = -78; P.ua1 = 40; P.fa1 = 10; P.ua2 = 110; P.fa2 = 100;
  s += person(160, FLK - 10 * LS, LS, P, { who: "zizo", mouth: 1 }) + bubble("أنا كويس!", 250, 420, (u - 0.2) / 0.4, 30, -30);
  s += crossMark(380, 380, 0.7, (u - 1.4) / 0.4) + pbub(470, 760, (u - 1.6) / 0.4, ambulance(0, 0, 0.9, t)) + tag("المستشفى", 470, 560, (u - 1.9) / 0.4, OLIVE, 30);
  return s;
});
// 20: الحرق من جوه أكبر، والقلب ممكن يتلخبط بعد ساعات
shot(20, camMove([320, 520, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = skinSec(t, (u - 1.0) / 1.6);
  s += label(320, 300, 440, 230, "اللي باين", INK, ease((u - 0.3) / 0.5), 26) + tag("اللي جوه", 470, 640, (u - 2.0) / 0.4, ORANGE, 28);
  var e = ease((u - 3.0) / 0.5); if (e > 0) s += op(e, ecg(120, 920, 260, 110, t, u > 4.0 ? 1 : 0)) + pbub(510, 900, e, circle(0, 0, 56, "#fff", false, 3) + line(0, 0, 0, -38, INK, 4) + G(0, 0, 1, line(0, 0, 30, 0, INK, 4), t * 120) + circle(0, 0, 5, INK, false, 0)) + tag("بعد ساعات", 510, 1000, (u - 3.4) / 0.4, ORANGE, 24);
  return s;
});
// 21: أمريكا ١٨٨١: أول واحد مات من كهربا مولّد
shot(21, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = sepiaBg(t) + dynamo(400, 720, 1.1, t), P = reach(150, 860 - 96 * 1.9, 1.9, POSE.STAND, false, 330, 680, 1);
  s += op(0.9, person(150, 860 - 96 * 1.9, 1.9, jolt(P, t, 2), { who: "zizo", pale: 1 })) + op(ease((u - 1.6) / 0.3), bolt(300, 690, 340, 680, t, 1, 4));
  s += nb("١٨٨١", 320, 300, ease((u - 3.0) / 0.4), 30) + tag("أمريكا", 320, 410, (u - 2.4) / 0.4, ORANGE, 30) + tag("مولّد", 420, 960, (u - 1.6) / 0.4, OLIVE, 26);
  return frameSep(s);
});
// 22: دكتور الأسنان شاف الحادثة… وطلعت فكرة الكرسي الكهربائي
shot(22, camMove([320, 600, 1.0], [320, 580, 1.06]), function (u, d, t) {
  var s = sepiaBg(t), P = lerpPose(POSE.STAND, POSE.STAND, 0); P.hd = -14; P = reach(160, 860 - 96 * 2.1, 2.1, P, false, 196, 860 - 96 * 2.1 - 150, 1);
  s += rescuer(160, 860 - 96 * 2.1, 2.1, P, { coat: 1 }) + tag("دكتور أسنان", 160, 330, (u - 0.3) / 0.4, OLIVE, 26);
  s += pbub(440, 560, (u - 1.8) / 0.5, circle(-150, 180, 12, "#fff", false, 2.4) + circle(-120, 140, 18, "#fff", false, 2.4) + E(0, 0, 160, 170, "#fff", 3) + eChair(0, 100, 0.8));
  s += op(ease((u - 2.6) / 0.4), lamp(560, 330, t, 1, 0.8)) + tag("الكرسي الكهربائي", 400, 820, (u - 2.8) / 0.4, ORANGE, 26);
  return frameSep(s);
});
// 23: مشهد المتابعة: علامة اللايك، والإيد بتدوس متابعة
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.0, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.2) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.3) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
