// إزاي المفتاح بيفتح القفل: مشهد لكل سطر (0 لـ20)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص هو (320, 522).
// السطور من 3 لـ12 و14 و16 كلها على رسمة واحدة للقفل مقطوع من الجنب (lockSide)، والكاميرا بتمشي عليها.
var STILL = {};
var HOUS = "#a7adb3", PLUG = "#d3d6d9", SLOT = "#3a3d42", BRASS = "#d6a24a", BRASSD = "#a97a2a", DRV = "#5d7fa0", WOOD = "#b07a45", WOODL = "#d2a46a", WOODD = "#7d5230", SAND = "#e2c98f", DOOR = "#9a6a3f", WALLC = "#e6d8bd";
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function qMark(x, y, k, t) { k = pop(k); return k <= 0 ? "" : G(x, y, k, circle(0, 0, 58, BONE, false, 3) + T("؟", 0, 32, 96, ORANGE, 900), Math.sin((t || 0) * 3) * 8); }
function check(x, y, k, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 1), circle(0, 0, 40, BONE, false, 3) + '<path d="M-20 2 L-6 16 L22 -16" stroke="' + OLIVE + '" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); }
function card(x, y, w, h) { return R(x + 5, y + 6, w, h, INK, 0, 14) + R(x, y, w, h, "#f8f2e4", 2.6, 14); }
function tag(text, x, y, k, col, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.58 + 34; return G(x, y, k, card(-w / 2, -sz * 0.9, w, sz * 1.8) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
function shade(hex, k) { var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; function m(v) { return Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)))); } return "#" + ((1 << 24) + (m(r) << 16) + (m(g) << 8) + m(b)).toString(16).slice(1); }
function spring(x, y1, y2, w, n) { var d = "M" + f(x) + " " + f(y1); n = n || 8; for (var i = 1; i <= n; i++) d += " L" + f(x + (i % 2 ? w : -w)) + " " + f(lerp(y1, y2, (i - 0.5) / n)); d += " L" + f(x) + " " + f(y2); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="4.4" fill="none" stroke-linejoin="round"/><path d="' + d + '" stroke="#c9ccd0" stroke-width="2.2" fill="none" stroke-linejoin="round"/>'; }

// ── المفتاح: profile بيرفع كل مسمار بمسافة (بالبكسل) ──
var PX = [160, 245, 330, 415, 500];          // أماكن المسامير
var LK = [42, 62, 34, 55, 48];               // طول النص التحتاني لكل مسمار
var DL = 70, SHEAR = 520, REST = 600, KB = 655;   // طول النص الفوقاني، خط القطع، مكان سن المسمار من غير مفتاح، تحت المفتاح
var RIGHT = LK.map(function (l) { return REST - l - SHEAR; });   // [38,18,46,25,32]: الرفعة الصح
function prof(lifts) { var p = [[-60, 52], [125, 52]]; for (var i = 0; i < 5; i++) { p.push([PX[i] - 8, lifts[i]], [PX[i] + 8, lifts[i]]); if (i < 4) p.push([(PX[i] + PX[i + 1]) / 2, 52]); } p.push([530, 14], [548, 0]); return p; }
function profAt(p, x) { if (x > 548) return -1; if (x <= p[0][0]) return p[0][1]; for (var i = 1; i < p.length; i++) if (x <= p[i][0]) return lerp(p[i - 1][1], p[i][1], (x - p[i - 1][0]) / (p[i][0] - p[i - 1][0])); return 0; }
function liftsFor(lifts, kOff) { var p = prof(lifts); return PX.map(function (x) { return Math.max(0, profAt(p, x - kOff)); }); }
// المفتاح في مكانه في العالم (kOff = إزاحته لشمال)، col لونه
function keyWorld(lifts, kOff, col, glow) {
  col = col || BRASS; var p = prof(lifts), d = "M" + f(60 + kOff) + " " + KB;
  d += " L" + f(60 + kOff) + " " + f(REST - 52);
  for (var i = 1; i < p.length; i++) if (p[i][0] >= 60) d += " L" + f(p[i][0] + kOff) + " " + f(REST - p[i][1]);
  d += " L" + f(548 + kOff) + " " + KB + " Z";
  var s = "";
  if (glow) s += '<ellipse cx="' + f(260 + kOff) + '" cy="610" rx="330" ry="110" fill="url(#glowW)" opacity="' + f(glow) + '"/>';
  s += R(20 + kOff, 584, 50, 58, col, 2.4, 6);                       // الرقبة
  s += circle(-20 + kOff, 613, 62, col, true, 2.6) + circle(-46 + kOff, 613, 14, PAPER, false, 2.2);   // الراس بخرم
  s += shape(d, col, true, 2.4) + line(80 + kOff, 640, 520 + kOff, 640, shade(col, -0.25), 3, ' opacity=".6"');
  return s;
}
// مفتاح صغير: راسه عند (x,y) وسنانه ناحية الزاوية rot
function smallKey(x, y, s, rot, lifts, col) { return G(x, y, s, '<g transform="translate(20 -613)">' + keyWorld(lifts || RIGHT, 0, col) + '</g>', rot); }

// ── القفل مقطوع من الجنب ──
// o: lifts (رفعة كل مسمار)، kOff/keyLifts (المفتاح)، dy (الأسطوانة بتتهز)، hi (مسامير متلونة أحمر)، pinK (ظهور كل مسمار)، shear، glow، inOut
function lockSide(t, o) {
  o = o || {}; var dy = o.dy || 0, lifts = o.lifts || [0, 0, 0, 0, 0], s = "";
  // الجسم
  s += R(66, 326, 512, 384, INK, 0, 16) + R(60, 320, 512, 384, HOUS, 2.6, 16) + '<rect x="60" y="320" width="512" height="384" rx="16" fill="url(#hatch)"/>';
  for (var i = 0; i < 5; i++) if (!o.pinK || o.pinK[i] > 0) s += R(PX[i] - 17, 342, 34, SHEAR - 342, SLOT, 2);
  // الأسطوانة (بتتهز مع dy)
  var g = R(84, SHEAR, 474, 170, PLUG, 2.6, 4) + '<rect x="84" y="' + SHEAR + '" width="474" height="170" fill="url(#hatch)" opacity=".6"/>';
  for (var j = 0; j < 5; j++) if (!o.pinK || o.pinK[j] > 0) g += R(PX[j] - 17, SHEAR, 34, 27, SLOT, 2);
  g += R(84, 545, 474, 122, SLOT, 2, 3);   // مكان المفتاح
  if (o.kOff != null) g += keyWorld(o.keyLifts || RIGHT, o.kOff, o.keyCol, o.glow);
  // النص التحتاني من كل مسمار (بيتحرك مع الأسطوانة)
  for (var k = 0; k < 5; k++) {
    var sc = o.pinK ? pop(o.pinK[k]) : 1; if (sc <= 0) continue;
    var yb = REST - lifts[k], yt = yb - LK[k], x = PX[k], hi = o.hi && o.hi[k];
    g += G(x, yb, sc, shape("M-13 " + f(-LK[k]) + " H13 V-9 L0 0 L-13 -9 Z", hi ? "#e0563a" : BRASS, true, 2.2) + (o.inOut ? '<path d="M-13 ' + f(-LK[k]) + ' H13 V-9 L0 0 L-13 -9 Z" fill="none" stroke="' + OLIVE + '" stroke-width="' + f(3 + 2 * Math.sin(t * 6)) + '" opacity="' + f(o.inOut) + '"/>' : ""));
  }
  s += '<g transform="translate(0 ' + f(dy) + ')">' + g + '</g>';
  // النص الفوقاني والسوستة (ثابتين في الجسم)
  for (var m = 0; m < 5; m++) {
    var sc2 = o.pinK ? pop(o.pinK[m]) : 1; if (sc2 <= 0) continue;
    var top = REST - lifts[m] - LK[m] - DL, xx = PX[m], cross = top + DL > SHEAR + 1, red = (o.hi && o.hi[m]) || (o.redCross && cross);
    s += G(xx, top + DL, sc2, R(-13, -DL, 26, DL, red ? "#e0563a" : DRV, 2.2, 3) + '<rect x="-13" y="' + (-DL) + '" width="26" height="' + DL + '" fill="url(#hatchW)"/>' + (o.inOut ? '<rect x="-13" y="' + (-DL) + '" width="26" height="' + DL + '" rx="3" fill="none" stroke="' + BLUE + '" stroke-width="' + f(3 + 2 * Math.sin(t * 6 + 1)) + '" opacity="' + f(o.inOut) + '"/>' : ""));
    s += op(sc2, spring(xx, 346, top, 9, 9));
  }
  // خط القطع
  if (o.shear > 0) {
    var w = 470 * clamp(o.shear);
    if (o.glow2) s += '<rect x="84" y="' + (SHEAR - 7) + '" width="' + f(w) + '" height="14" fill="#ff8a3a" opacity="' + f(0.25 + 0.25 * Math.sin(t * 6)) + '"/>';
    s += '<path d="M84 ' + SHEAR + ' H' + f(84 + w) + '" stroke="' + (o.glow2 ? ORANGE : INK) + '" stroke-width="' + (o.glow2 ? 4 : 3) + '" stroke-dasharray="12 8" stroke-dashoffset="' + f(-t * 30) + '"/>';
  }
  return s;
}

// ── القفل من قدام: الجسم ببرج فوق، والأسطوانة بتلف rot درجة. o: aligned (المسمار على الخط)، key، bolt (اللسان)، red ──
function lockFront(x, y, r, rot, o) {
  o = o || {}; var w = 0.24 * r, pr = 0.62 * r, s = "", off = o.aligned ? 0 : 0.16 * r;
  if (o.bolt) {   // اللسان ورا الجسم، بيتسحب لشمال لما الأسطوانة تلف
    var sh = -0.55 * r * Math.sin(clamp(Math.abs(rot) / 90) * Math.PI / 2);
    s += R(x - 0.2 * r + sh, y + 1.05 * r, 2.15 * r, 0.42 * r, BONE, 2.4, 6) + shape("M" + f(x + 1.95 * r + sh) + " " + f(y + 1.05 * r) + " Q" + f(x + 2.3 * r + sh) + " " + f(y + 1.05 * r) + " " + f(x + 2.3 * r + sh) + " " + f(y + 1.47 * r) + " L" + f(x + 1.95 * r + sh) + " " + f(y + 1.47 * r) + " Z", BONE, false, 2.4) + '<rect x="' + f(x - 0.2 * r + sh) + '" y="' + f(y + 1.05 * r) + '" width="' + f(2.15 * r) + '" height="' + f(0.42 * r) + '" fill="url(#hatch)"/>';
    s += G(x, y, 1, R(-0.12 * r, 0, 0.24 * r, 1.15 * r, "#7b7f85", 2.2, 5), rot);   // الدراع اللي ورا
    s += R(x + 1.55 * r, y + 0.7 * r, 0.16 * r, 1.2 * r, DOOR, 2, 3);   // حرف الباب
  }
  s += R(x - w - 12, y - 1.62 * r, 2 * w + 24, 1.2 * r, HOUS, 2.6, 10) + circle(x, y, r, HOUS, true, 2.6);
  s += R(x - w * 0.55, y - 1.5 * r, w * 1.1, 0.88 * r, SLOT, 2);
  var dTop = y - pr - 0.42 * r + off, dBot = y - pr + off;
  // الأسطوانة
  var g = circle(x, y, pr, PLUG, false, 2.6) + R(x - w * 0.55, y - pr, w * 1.1, 0.3 * r, SLOT, 2);
  var kw = "M" + f(x - 0.08 * r) + " " + f(y - 0.32 * r) + " H" + f(x + 0.08 * r) + " V" + f(y - 0.05 * r) + " L" + f(x + 0.14 * r) + " " + f(y + 0.08 * r) + " L" + f(x + 0.06 * r) + " " + f(y + 0.2 * r) + " V" + f(y + 0.42 * r) + " H" + f(x - 0.08 * r) + " V" + f(y + 0.1 * r) + " L" + f(x - 0.14 * r) + " " + f(y - 0.02 * r) + " L" + f(x - 0.08 * r) + " " + f(y - 0.12 * r) + " Z";
  g += shape(kw, o.key ? BRASS : SLOT, !!o.key, 2);
  g += R(x - w * 0.45, y - pr + off, w * 0.9, 0.3 * r - (o.key ? 0 : 0.02 * r), BRASS, 2, 3);   // النص التحتاني
  s += '<g transform="rotate(' + f(rot) + ' ' + f(x) + ' ' + f(y) + ')">' + g + '</g>';
  s += R(x - w * 0.45, dTop, w * 0.9, dBot - dTop, o.red ? "#e0563a" : DRV, 2, 3) + spring(x, y - 1.48 * r, dTop, w * 0.35, 7);
  return s;
}
function rotArrow(cx, cy, r, a0, a1) {   // سهم على شكل قوس بيوضح اللفة
  var x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1), h = 16, tx = -Math.sin(a1), ty = Math.cos(a1);
  return '<path d="M' + f(x0) + ' ' + f(y0) + ' A' + r + ' ' + r + ' 0 0 1 ' + f(x1) + ' ' + f(y1) + '" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M' + f(x1 + tx * h) + ' ' + f(y1 + ty * h) + ' L' + f(x1 - ty * h * 0.6) + ' ' + f(y1 + tx * h * 0.6) + ' L' + f(x1 + ty * h * 0.6) + ' ' + f(y1 - tx * h * 0.6) + ' Z" fill="' + ORANGE + '"/>';
}
// تهزيزة: الأسطوانة بتحاول تلف وترجع
function jiggle(u, a0) { return u < a0 ? 0 : 5 * Math.sin((u - a0) * 18) * Math.exp(-((u - a0) % 0.9) * 2); }

// ── زيزو (بروفايل، قميص أزرق) بيمد إيده بالمفتاح لـ(hx, hy) نسبةً لرجله ──
function zizo(x, y, t, hx, hy, ringSwing) {
  var br = Math.sin(t * 1.8) * 1.5, SHC = "#4f7aa0", TR = "#3d4a5c", s = '<g transform="translate(' + f(x) + ' ' + f(y) + ')">';
  s += '<ellipse cx="0" cy="4" rx="70" ry="9" fill="' + INK + '" opacity=".15"/>';
  s += shape("M-2 -290 L30 -290 L28 -22 L4 -22 Z", shade(TR, -0.25)) + shape("M-6 -24 Q-14 -6 -26 -2 L24 -2 L26 -24 Z", "#2b2b2b");
  s += '<path d="M14 ' + f(-500 + br) + ' Q34 -420 22 -340" fill="none" stroke="' + shade(SHC, -0.3) + '" stroke-width="26" stroke-linecap="round"/>' + circle(22, -332, 12, shade(SKIN, -0.15), false, 1.6);
  s += shape("M-26 -290 L6 -290 L2 -22 L-24 -22 Z", TR, true) + shape("M-30 -24 Q-44 -6 -58 -2 L6 -2 L4 -24 Z", INK);
  s += shape("M-34 " + f(-512 + br) + " Q4 " + f(-530 + br) + " 36 " + f(-506 + br) + " Q48 -420 32 -282 L-30 -282 Q-44 -400 -34 " + f(-512 + br) + " Z", SHC, true);
  s += R(-36, -296, 70, 16, "#2b2b2b", 1.6, 3);
  s += R(-10, -548 + br, 22, 40, SKIN, 1.8, 4);
  s += '<g transform="translate(0 ' + f(-552 + br) + ') rotate(-4)">';
  s += shape("M-26 -6 C-30 -40 -14 -66 12 -66 C40 -66 52 -44 50 -18 C48 8 34 24 10 26 C-2 27 -10 24 -14 18 L-22 18 C-26 14 -24 10 -22 8 L-30 2 C-34 0 -32 -4 -28 -6 Z", SKIN, false);
  s += shape("M-18 -42 C-14 -70 30 -78 48 -52 C56 -38 54 -20 46 -8 C42 -22 34 -30 26 -30 C10 -30 0 -40 -18 -42 Z", "#2b2b2b", false);
  s += '<path d="M22 -22 C28 -20 28 -6 22 -4" fill="none" stroke="' + INK + '" stroke-width="1.8"/><circle cx="-8" cy="-20" r="3.6" fill="' + INK + '"/><path d="M-16 -32 Q-8 -36 0 -31" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/><path d="M-16 10 h8" stroke="' + INK + '" stroke-width="1.8" stroke-linecap="round"/>';
  s += '</g>';
  // سلسلة المفاتيح: المفتاح في الإيد سنانه لشمال، ومفتاحين متعلقين
  var sw = ringSwing || 0;
  s += G(hx + 6, hy + 14, 1, '<circle cx="0" cy="0" r="12" fill="none" stroke="' + INK + '" stroke-width="3"/>' + smallKey(4, 30, 0.13, 80 + sw, [10, 40, 20, 35, 15], "#b9bcc0") + smallKey(-6, 28, 0.12, 105 + sw * 1.3, [30, 12, 44, 20, 8], "#c58b5a"));
  s += smallKey(hx - 8, hy, 0.2, 180, RIGHT);
  var path = 'M-6 ' + f(-500 + br) + ' Q-30 -420 ' + f((hx - 6) / 2 - 20) + ' ' + f((hy - 400) / 2 + 30) + ' Q' + f(hx + 20) + ' ' + f(hy + 10) + ' ' + f(hx + 10) + ' ' + f(hy);
  s += '<path d="' + path + '" fill="none" stroke="' + INK + '" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/><path d="' + path + '" fill="none" stroke="' + SHC + '" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>';
  s += circle(hx + 2, hy, 13, SKIN, false, 1.6);
  return s + '</g>';
}
function doorScene(t) {
  var s = paper() + R(-600, 200, 1840, 820, WALLC, 0) + '<rect x="-600" y="200" width="1840" height="820" fill="url(#hatch)" opacity=".5"/>' + R(-600, 1000, 1840, 300, "#cdbf9f", 2.4, 0);
  s += R(20, 240, 260, 770, "#7d5230", 2.6, 4) + R(36, 256, 228, 748, DOOR, 2.4, 3) + '<rect x="36" y="256" width="228" height="748" fill="url(#hatch)"/>';
  s += R(62, 300, 176, 250, shade(DOOR, 0.12), 2, 4) + R(62, 600, 176, 360, shade(DOOR, 0.12), 2, 4);
  s += R(196, 520, 46, 120, "#c9ccd0", 2.2, 8) + circle(219, 548, 14, "#b9bcc0", false, 2) + R(215, 540, 8, 18, SLOT, 1.2, 2) + R(176, 590, 60, 16, "#b9bcc0", 2, 6);
  return s;
}
// ── الفراعنة ──
function desert(t, off) {
  off = off || 0; var s = '<rect x="-600" y="-600" width="1840" height="2000" fill="#f1dfb6"/>' + sunS(470 - off * 0.05, 230, 60, t);
  var p = function (x, yb, w, c) { return shape("M" + f(x - w) + " " + yb + " L" + f(x) + " " + f(yb - w * 0.95) + " L" + f(x + w) + " " + yb + " Z", c, true, 2.4) + '<path d="M' + f(x) + ' ' + f(yb - w * 0.95) + ' L' + f(x + w * 0.25) + ' ' + yb + '" stroke="' + INK + '" stroke-width="1.6" opacity=".5"/>'; };
  var o1 = off * 0.3;
  s += p(150 - o1, 640, 170, "#d8b878") + p(400 - o1, 640, 120, "#cfae6c") + p(560 - o1, 640, 70, "#d8b878");
  s += '<path d="M-600 640 Q-300 600 0 640 T600 640 T1240 640 V1500 H-600 Z" fill="' + SAND + '" stroke="' + INK + '" stroke-width="2.4"/><path d="M-600 640 Q-300 600 0 640 T600 640 T1240 640 V1500 H-600 Z" fill="url(#hatch)" opacity=".5"/>';
  s += dots(t, -100, 560, 840, 300, 26, "#c9a96a", 60);
  return s;
}
function egyptian(x, y, t, walk, keyK) {   // راجل مصري قديم ماشي لشمال، شايل مفتاح خشب طويل على كتفه
  var b = Math.abs(Math.sin(t * 5)) * 4 * walk, a = Math.sin(t * 5) * 22 * walk, s = '<g transform="translate(' + f(x) + ' ' + f(y - b) + ')">';
  s += '<ellipse cx="0" cy="' + f(4 + b) + '" rx="60" ry="8" fill="' + INK + '" opacity=".15"/>';
  var legd = function (ang, c) { return G(0, -250, 1, R(-11, 0, 22, 240, c, 2, 8) + shape("M-14 236 L-40 248 L14 248 L14 236 Z", "#8a6a4a", false, 1.8), ang); };
  s += legd(-a, shade("#9b6a48", -0.15)) + legd(a, "#9b6a48");
  s += shape("M-40 -330 L40 -330 L52 -220 L-46 -220 Z", BONE, true, 2.4) + '<path d="M-40 -300 H44" stroke="' + INK + '" stroke-width="1.6"/>';   // التنورة
  s += shape("M-34 -470 Q0 -484 34 -470 L40 -330 L-40 -330 Z", "#9b6a48", false, 2.4);   // الجسم
  s += R(-40, -476, 80, 18, "#3f7f8a", 2, 6) + R(-40, -458, 80, 10, "#d6a24a", 1.6, 4);   // العقد
  s += R(-9, -500, 18, 26, "#9b6a48", 1.8, 4);
  s += '<g transform="translate(0 -540)">' + circle(0, 0, 36, "#9b6a48", false, 2.2) + '<path d="M-6 -36 Q30 -40 40 -14 L44 38 L18 30 L12 -4 Z" fill="#e8dcb8" stroke="' + INK + '" stroke-width="2"/><path d="M14 -20 L42 -8 M16 -4 L43 6 M18 12 L44 22" stroke="' + BLUE + '" stroke-width="3"/><circle cx="-18" cy="-4" r="3.6" fill="' + INK + '"/><path d="M-26 -14 Q-18 -18 -10 -13" stroke="' + INK + '" stroke-width="2.4" fill="none"/><path d="M-36 2 L-44 8 L-34 12" fill="#9b6a48" stroke="' + INK + '" stroke-width="1.8"/></g>';
  // المفتاح على الكتف
  if (keyK > 0) s += op(keyK, G(0, -486, 1, eKey(0, 0, 1.0), -14));
  s += '<path d="M-20 -466 Q-40 -420 -14 -486" fill="none" stroke="' + INK + '" stroke-width="22" stroke-linecap="round"/><path d="M-20 -466 Q-40 -420 -14 -486" fill="none" stroke="#9b6a48" stroke-width="18" stroke-linecap="round"/>' + circle(-14, -490, 11, "#9b6a48", false, 1.6);
  return s + '</g>';
}
function eKey(x, y, s) {   // مفتاح خشب فرعوني: عصاية طويلة وفي آخرها مسامير لفوق
  return G(x, y, s, R(-120, -10, 300, 20, WOOD, 2.2, 6) + '<rect x="-120" y="-10" width="300" height="20" fill="url(#hatch)"/>' + R(160, -10, 70, 20, WOOD, 2.2, 4) + R(170, -30, 10, 20, WOODD, 1.6, 2) + R(192, -30, 10, 20, WOODD, 1.6, 2) + R(214, -30, 10, 20, WOODD, 1.6, 2));
}
// القفل الخشب: صندوق فيه ٣ مسامير بتقع في خروم الترباس. pinUp رفعة المسامير، boltX إزاحة الترباس، keyX مكان المفتاح، keyUp رفعته
var EP = [270, 330, 390];
function eLock(t, o) {
  var s = '<rect x="-600" y="-600" width="1840" height="2000" fill="#f1dfb6"/><rect x="-600" y="-600" width="1840" height="2000" fill="url(#grid)" opacity=".6"/>';
  // الباب الخشب والحلق
  s += R(-600, 200, 1840, 760, "#c49a62", 2.4, 0) + '<rect x="-600" y="200" width="1840" height="760" fill="url(#hatch)"/>';
  for (var i = 0; i < 9; i++) s += line(-600, 260 + i * 80, 1240, 260 + i * 80, "#8f6a3c", 2, ' opacity=".5"');
  s += R(500, 160, 150, 840, WOODD, 2.6, 4) + '<rect x="500" y="160" width="150" height="840" fill="url(#hatch)"/>' + R(500, 500, 80, 100, "#4a3420", 2.2, 3);   // الحلق وفيه خرم الترباس
  var bx = o.boltX || 0, ku = o.keyUp || 0, pu = o.pinUp || 0;
  // الترباس
  s += R(60 + bx, 515, 520, 70, WOODL, 2.6, 6) + '<rect x="' + f(60 + bx) + '" y="515" width="520" height="70" rx="6" fill="url(#hatch)"/>' + R(60 + bx, 560, 400, 18, "#6d4a28", 1.6, 3);
  for (var k = 0; k < 3; k++) s += R(EP[k] - 13 + bx, 515, 26, 30, "#6d4a28", 1.6, 2);
  // المفتاح جوه الترباس
  if (o.keyX != null) { var kx = o.keyX; s += G(kx, 569 - ku, 1, R(-460, -11, 450, 22, "#8f5d34", 2.4, 5) + '<rect x="-460" y="-11" width="450" height="22" fill="url(#hatch)"/>' + R(-560, -28, 110, 56, "#8f5d34", 2.4, 10) + R(EP[0] - 330 - 5, -30, 10, 24, WOODD, 1.6, 2) + R(EP[1] - 330 - 5, -30, 10, 24, WOODD, 1.6, 2) + R(EP[2] - 330 - 5, -30, 10, 24, WOODD, 1.6, 2)); }
  // الصندوق والمسامير
  s += R(200, 330, 260, 185, WOOD, 2.6, 6) + '<rect x="200" y="330" width="260" height="185" fill="url(#hatch)"/>';
  for (var m = 0; m < 3; m++) { s += R(EP[m] - 15, 345, 30, 170, "#4a3420", 1.6, 2); s += R(EP[m] - 12, 430 - pu + (o.drop ? o.drop[m] : 0), 24, 112, WOODL, 2, 4); }
  s += R(170, 300, 320, 32, WOODD, 2.4, 6) + R(170, 512, 320, 10, WOODD, 2, 2);
  return s;
}

// ══════════ المشاهد ══════════
// ── السطر 0: زيزو بيطلع المفتاح من جيبه ويقرّبه من الباب ──
shot(0, camMove([330, 620, 0.95], [300, 560, 1.12]), function (u, d, t) {
  var k = ease((u - 0.4) / 2.0), hx = lerp(-20, -125, k), hy = lerp(-300, -442, k);
  var s = doorScene(t) + zizo(430, 1000, t, hx, hy, Math.sin(t * 4) * 10 * (1 - k * 0.6));
  if (u > 3.0) {
    var kk = (u - 3.0) / 0.4;
    s += G(470, 250, pop(kk), card(-150, -80, 300, 160) + smallKey(-110, -30, 0.32, 0, [10, 40, 20, 35, 15], "#b9bcc0") + smallKey(-110, 35, 0.32, 0, [30, 12, 44, 20, 8], "#c58b5a"));
    s += crossMark(520, 220, 0.45, (u - 3.5) / 0.3) + crossMark(520, 285, 0.45, (u - 3.8) / 0.3);
  }
  return s + qMark(150, 200, (u - 4.3) / 0.4, t);
});
// ── السطر 1: زووم على الكالون، وإيه اللي جوه؟ ──
shot(1, camMove([222, 560, 2.0], [222, 568, 3.3]), function (u, d, t) {
  var s = doorScene(t) + zizo(430, 1000, t, -125, -442, Math.sin(t * 4) * 4);
  s += ring(219, 552, 40, t, ease((u - 0.3) / 0.6));
  return s + G(222, 470, 0.4, qMark(0, 0, (u - 0.9) / 0.4, t), 0);
});
// ── السطر 2: الأسطوانة من قدام بتلف وبتسحب اللسان ──
shot(2, camMove([360, 560, 1.05], [370, 600, 1.15]), function (u, d, t) {
  var rot = 90 * ease((u - 1.6) / 1.2) * (u < 3.4 ? 1 : 1 - ease((u - 3.4) / 0.6));
  var s = paper() + lockFront(250, 520, 150, rot, { aligned: true, key: true, bolt: true });
  s += label(300, 480, 470, 300, "أسطوانة", OLIVE, ease((u - 0.6) / 0.7));
  s += label(250 + 2.1 * 150 - 0.55 * 150 * Math.sin(clamp(rot / 90) * Math.PI / 2), 520 + 1.26 * 150, 520, 900, "لسان", OLIVE, ease((u - 2.6) / 0.7));
  return s + (rot > 5 ? rotArrow(250, 520, 180, -1.3, -1.3 + rot / 57.3) : "");
});
// ── السطر 3: القفل من جوه، والمسامير بتظهر واحد ورا التاني ──
shot(3, camMove([320, 520, 1.0], [320, 500, 1.06]), function (u, d, t) {
  var pk = PX.map(function (x, i) { return (u - 1.8 - i * 0.35) / 0.35; });
  var bob = PX.map(function (x, i) { return 0; });
  var s = paper() + lockSide(t, { lifts: bob, pinK: pk });
  s += label(470, 640, 520, 800, "الأسطوانة", OLIVE, ease((u - 0.3) / 0.6));
  for (var i = 0; i < 5; i++) s += callout(ar(i + 1), PX[i], 290, (u - 1.9 - i * 0.35) / 0.3);
  return s + label(330, 380, 140, 210, "مسامير", OLIVE, ease((u - 2.6) / 0.6));
});
// ── السطر 4: زووم على مسمار: نص تحت، نص فوق، وسوستة ──
shot(4, camMove([320, 480, 1.35], [330, 470, 1.5]), function (u, d, t) {
  var b = Math.max(0, Math.sin(t * 2.4)) * 16, l = [b * 0.6, b * 0.3, b, b * 0.5, b * 0.8];
  var s = paper() + lockSide(t, { lifts: l });
  s += label(343, REST - l[2] - 20, 420, 650, "نص تحت", BRASSD, ease((u - 1.3) / 0.6), 18);
  s += label(343, REST - l[2] - LK[2] - 35, 420, 300, "نص فوق", BLUE, ease((u - 2.3) / 0.6), 18);
  s += label(339, 380, 250, 290, "سوستة", OLIVE, ease((u - 3.5) / 0.6), 18);
  return s + (u > 3.6 ? arrow(330, 300, 330, 345, ORANGE, 4, ease((u - 3.6) / 0.4)) : "");
});
// ── السطر 5: الفاصل بين الأسطوانة والجسم، والنص الفوقاني واقف عليه ──
shot(5, camMove([320, 560, 1.15], [320, 520, 1.25]), function (u, d, t) {
  var s = paper() + lockSide(t, { shear: ease((u - 1.2) / 1.4) });
  for (var i = 0; i < 5; i++) s += ring(PX[i], SHEAR, 22, t + i, ease((u - 3.0 - i * 0.18) / 0.4));
  s += label(110, 520, 60, 250, "الفاصل", ORANGE, ease((u - 2.4) / 0.6));
  return s + label(540, 360, 560, 250, "الجسم", OLIVE, ease((u - 4.0) / 0.6)) + label(520, 640, 520, 800, "الأسطوانة", OLIVE, ease((u - 4.4) / 0.6));
});
// ── السطر 6: من غير مفتاح الأسطوانة تحاول تلف والمسامير ماسكاها ──
shot(6, camMove([320, 600, 0.95], [320, 620, 1.0]), function (u, d, t) {
  var j = jiggle(u, 1.2), s = paper() + lockSide(t, { dy: Math.abs(j) * 1.2, shear: 1, redCross: u > 2.6 });
  s += G(470, 870, 1, circle(0, 0, 118, PAPER, false, 3) + lockFront(0, 40, 60, j * 1.4, { red: u > 2.6 }));
  for (var i = 0; i < 5; i++) s += crossMark(PX[i], SHEAR, 0.32, (u - 3.0 - i * 0.15) / 0.3);
  return s + tag("مفيش مفتاح", 170, 860, (u - 0.3) / 0.4, ORANGE, 28);
});
// ── السطر 7: المفتاح بيدخل الكادر ──
shot(7, camMove([280, 560, 1.0], [300, 560, 1.05]), function (u, d, t) {
  var kOff = lerp(-700, -430, ease(u / 1.4));
  return paper() + lockSide(t, { kOff: kOff, glow: 0.8 + 0.2 * Math.sin(t * 5) }) + label(80 + kOff + 330, 610, 300, 820, "المفتاح", ORANGE, ease((u - 0.6) / 0.5));
});
// ── السطر 8: المفتاح لوحده كبير، وكل سنة ليها ارتفاع ──
shot(8, camMove([300, 540, 1.0], [300, 540, 1.06]), function (u, d, t) {
  var s = paper() + '<g transform="translate(70 40) scale(0.85)">' + keyWorld(RIGHT, 0, BRASS, 0.5 + 0.2 * Math.sin(t * 3)) + '</g>';
  s += label(70 + 0.85 * 202, 40 + 0.85 * 550, 250, 360, "سنان", ORANGE, ease((u - 0.3) / 0.6));
  for (var i = 0; i < 5; i++) {
    var k = ease((u - 2.4 - i * 0.3) / 0.35), x = 70 + 0.85 * PX[i], yT = 40 + 0.85 * (REST - RIGHT[i]), yB = 40 + 0.85 * KB;
    if (k > 0) s += '<path d="M' + f(x) + ' ' + f(yB + 30) + ' V' + f(lerp(yB + 30, yT, k)) + '" stroke="' + BLUE + '" stroke-width="3"/><path d="M' + f(x - 10) + ' ' + f(yT) + ' H' + f(x + 10) + '" stroke="' + BLUE + '" stroke-width="3" opacity="' + f(k) + '"/>' + numBox(ar(RIGHT[i] / 10 | 0) + "." + ar(RIGHT[i] % 10), x, yB + 110, (u - 2.6 - i * 0.3) / 0.3, 15);
  }
  return s + tag("مش زينة!", 470, 330, (u - 1.2) / 0.4, ORANGE, 28);
});
// ── السطر 9: المفتاح بيدخل، والمسامير بتطلع وتنزل على السنان ──
shot(9, camMove([240, 520, 1.15], [320, 500, 1.02]), function (u, d, t) {
  var kOff = lerp(-430, 0, ease((u - 0.2) / 3.2));
  return paper() + lockSide(t, { kOff: kOff, lifts: liftsFor(RIGHT, kOff) }) + arrows(t, 40, 820, 240, 820, 3, ORANGE, 40);
});
// ── السطر 10: المفتاح صح: كل المسامير على نفس الخط ──
shot(10, camMove([320, 520, 1.05], [320, 500, 1.12]), function (u, d, t) {
  var s = paper() + lockSide(t, { kOff: 0, lifts: RIGHT.map(function (l, i) { return l + 6 * Math.exp(-u * 5) * Math.sin(u * 20 + i); }), shear: ease((u - 1.0) / 1.0) });
  for (var i = 0; i < 5; i++) s += check(PX[i], 270, (u - 1.6 - i * 0.25) / 0.3, 0.5);
  return s;
});
// ── السطر 11: خط القطع ──
shot(11, camMove([320, 520, 1.1], [300, 520, 1.6]), function (u, d, t) {
  return paper() + lockSide(t, { kOff: 0, lifts: RIGHT, shear: 1, glow2: u > 0.8 }) + label(300, SHEAR, 360, 330, "خط القطع", ORANGE, ease((u - 1.0) / 0.6));
});
// ── السطر 12: التحتاني جوه والفوقاني برّه ──
shot(12, camMove([320, 520, 1.2], [320, 520, 1.3]), function (u, d, t) {
  var s = paper() + lockSide(t, { kOff: 0, lifts: RIGHT, shear: 1, inOut: clamp((u - 1.4) / 0.5) });
  s += label(415, 555, 470, 800, "جوه", OLIVE, ease((u - 1.8) / 0.6)) + label(415, 430, 470, 250, "برّه", BLUE, ease((u - 3.2) / 0.6));
  return s;
});
// ── السطر 13: الأسطوانة بتلف واللسان بيتسحب ──
shot(13, camMove([380, 600, 1.05], [370, 600, 1.12]), function (u, d, t) {
  var rot = 90 * ease((u - 0.9) / 1.2), s = paper() + lockFront(250, 520, 150, rot, { aligned: true, key: true, bolt: true });
  s += rot > 5 ? rotArrow(250, 520, 180, -1.3, -1.3 + rot / 57.3) : "";
  return s + check(500, 300, (u - 2.4) / 0.4);
});
// ── السطر 14: سنة واحدة أوطى بحتة صغيرة: المسمار بيقف على الخط ──
var WRONG = RIGHT.slice(); WRONG[2] = 34;
shot(14, camMove([320, 520, 1.05], [330, 515, 2.0]), function (u, d, t) {
  var j = jiggle(u, 4.0), s = paper() + lockSide(t, { kOff: 0, keyLifts: WRONG, lifts: WRONG, shear: 1, hi: [0, 0, u > 2.2, 0, 0], dy: Math.abs(j) });
  s += label(330, REST - WRONG[2] + 4, 345, 690, "أوطى بحتة", ORANGE, ease((u - 2.0) / 0.6), 16);
  return s + crossMark(330, SHEAR, 0.4, (u - 4.6) / 0.3);
});
// ── السطر 15: مفاتيح كتير كل واحد مختلف، والعداد بيجري لآلاف ──
shot(15, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper();
  for (var i = 0; i < 8; i++) {
    var l = [0, 1, 2, 3, 4].map(function (k) { return 6 + Math.floor(hash(i * 5 + k + 3) * 5) * 10; }), col = i % 3 === 0 ? BRASS : i % 3 === 1 ? "#b9bcc0" : "#c58b5a";
    var x = i % 2 ? 360 : 80, y = 260 + Math.floor(i / 2) * 140;
    s += op(pop((u - 0.3 - i * 0.35) / 0.3), smallKey(x + 20, y, 0.3, 0, l, col));
  }
  var c = Math.floor(Math.pow(clamp((u - 1.0) / 3.6), 2.2) * 3125);
  s += numBox(u < 4.8 ? ar(c) : "آلاف!", 320, 900, (u - 1.0) / 0.3, 26);
  return s;
});
// ── السطر 16: مفتاح جارك بيدخل بس مش بيلف ──
var NEIGH = [12, 46, 8, 42, 14];
shot(16, camMove([300, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var kOff = lerp(-500, 0, ease(u / 1.2)), j = jiggle(u, 1.4), li = liftsFor(NEIGH, kOff);
  var s = paper() + lockSide(t, { kOff: kOff, keyLifts: NEIGH, keyCol: "#b9bcc0", lifts: li, shear: 1, redCross: u > 1.4, dy: Math.abs(j) });
  s += tag("مفتاح جارك", 320, 240, u / 0.4, BLUE, 30);
  return s + crossMark(320, 860, 1, (u - 2.0) / 0.3);
});
// ── السطر 17: لينوس ييل، القرن التسعتاشر، ولحد النهارده ──
shot(17, camMove([320, 540, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = paper();
  // برواز صورة بشخص من غير ملامح (مش صورة حقيقية)
  var k = pop((u - 0.2) / 0.5);
  if (k > 0) s += G(200, 400, k, R(-130, -170, 260, 330, "#8a6a4a", 3, 6) + R(-112, -152, 224, 294, "#e9dfc6", 2, 3) + '<rect x="-112" y="-152" width="224" height="294" fill="url(#hatch)" opacity=".6"/>' + shape("M-90 142 Q-90 40 0 30 Q90 40 90 142 Z", "#3d4a5c", true, 2.4) + circle(0, -30, 52, "#cdbba0", false, 2.4) + shape("M-50 -40 Q-52 -90 0 -92 Q52 -90 50 -40 Q40 -70 0 -70 Q-40 -70 -50 -40 Z", "#5a4a3a", false, 2) + shape("M-40 0 Q0 60 40 0 Q30 40 0 44 Q-30 40 -40 0 Z", "#5a4a3a", false, 2));
  s += tag("لينوس ييل", 200, 640, (u - 0.9) / 0.4, BLUE, 30);
  s += numBox("القرن ١٩", 470, 300, (u - 1.9) / 0.4, 20);
  s += G(470, 470, pop((u - 2.4) / 0.4) * 0.55, lockFront(0, 0, 150, Math.sin(t * 2) * 6, { aligned: true, key: true }));
  // النهارده: باب حديث فيه نفس الكالون
  var k2 = ease((u - 4.0) / 0.6);
  if (k2 > 0) s += arrow(330, 760, 400, 800, ORANGE, 4, k2) + op(k2, R(420, 690, 160, 290, DOOR, 2.4, 4) + R(545, 820, 24, 60, "#c9ccd0", 2, 6) + circle(557, 836, 7, SLOT, false, 1.4)) + tag("النهارده", 500, 1000 - 40, (u - 4.4) / 0.4, OLIVE, 26);
  return s;
});
// ── السطر 18: الصحرا والأهرامات: أربع تلاف سنة لورا ──
shot(18, camMove([340, 560, 1.0], [300, 560, 1.08]), function (u, d, t) {
  var s = desert(t, u * 60);
  var c = Math.floor(ease((u - 1.0) / 2.6) * 4000);
  s += numBox(ar(c) + " سنة", 320, 860, (u - 0.8) / 0.3, 24) + arrow(500, 940, 140, 940, ORANGE, 4, ease((u - 1.0) / 1.5));
  return s;
});
// ── السطر 19: القفل الخشب الفرعوني ──
shot(19, camMove([330, 480, 1.5], [300, 490, 1.6]), function (u, d, t) {
  var drop = [0, 1, 2].map(function (i) { var k = clamp((u - 0.3 - i * 0.25) / 0.35); return -70 * (1 - k * k); });
  var kx = u < 1.8 ? null : lerp(-260, 330 + 0, ease((u - 1.8) / 1.6));
  var ku = 34 * ease((u - 3.6) / 0.6), bx = -110 * ease((u - 4.5) / 1.0);
  var s = eLock(t, { drop: drop, pinUp: ku, keyX: kx == null ? null : kx + bx, keyUp: ku, boltX: bx });
  s += label(160 + bx, 535, 190, 700, "الترباس", OLIVE, ease((u - 1.2) / 0.6));
  s += label(330, 360, 300, 250, "مسامير خشب", OLIVE, ease((u - 0.8) / 0.6));
  if (kx != null) s += label(kx + bx - 280, 569 - ku, 220, 760, "مفتاح خشب", ORANGE, ease((u - 3.8) / 0.6));
  return s + (u > 3.6 && u < 4.4 ? arrow(330, 680, 330, 620, ORANGE, 4, ease((u - 3.6) / 0.3)) : "");
});
// ── السطر 20: راجل فرعوني شايل المفتاح على كتفه ──
shot(20, camMove([330, 560, 1.0], [320, 560, 1.08]), function (u, d, t) {
  var s = desert(t, u * 80) + egyptian(360, 900, t, 1, 1);
  var k = ease((u - 1.6) / 0.6);
  if (k > 0) { s += '<path d="M' + f(250) + ' ' + f(330) + ' L' + f(lerp(250, 560, k)) + ' ' + f(lerp(330, 255, k)) + '" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="8 6"/>'; }
  s += tag("قد دراعك!", 400, 190, (u - 2.0) / 0.4, ORANGE, 30);
  return s;
});
