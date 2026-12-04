// اليافوخ: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص هو (320, 522).
// السطور 4–10 و18–19 كلها على رسمة واحدة: جمجمة البيبي من فوق (skullTop) والكاميرا بتتنقل عليها.
var STILL = {};
var MEM = "#e7b3a3", BONEC = "#f1e6cc", HL = "#f2c48f", HAIR = "#6a4a36", ONES = "#a9c3d3", BRAIN = "#eaa9a6", BLOOD = "#b8322a", GLOW = "#f6d77a";
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function qMark(x, y, k, t) { k = pop(k); return k <= 0 ? "" : G(x, y, k, circle(0, 0, 58, BONE, false, 3) + T("؟", 0, 32, 96, ORANGE, 900), Math.sin((t || 0) * 3) * 8); }
function check(x, y, k, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 1), circle(0, 0, 40, BONE, false, 3) + '<path d="M-20 2 L-6 16 L22 -16" stroke="' + OLIVE + '" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); }
function card(x, y, w, h) { return R(x + 5, y + 6, w, h, INK, 0, 14) + R(x, y, w, h, "#f8f2e4", 2.6, 14); }
function tag(text, x, y, k, col, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.58 + 34; return G(x, y, k, card(-w / 2, -sz * 0.9, w, sz * 1.8) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
function poly(p, mx) { return "M" + p.map(function (q) { return f(q[0] * (mx || 1)) + " " + f(q[1]); }).join(" L") + " Z"; }
function pl(p) { return "M" + p.map(function (q) { return f(q[0]) + " " + f(q[1]); }).join(" L"); }
function mir(p) { return p.map(function (q) { return [-q[0], q[1]]; }); }
function beat(t) { return Math.pow(Math.max(0, Math.sin(t * 2 * Math.PI * 2.1)), 6); }   // نبض قلب البيبي (حوالي ١٢٦ في الدقيقة)
// نتيجة صغيرة: فوق شريط برتقالي وتحت كلام كبير
function calCard(x, y, k, top, big) { k = pop(k); if (k <= 0) return ""; var w = Math.max(170, big.length * 22 + 50); return G(x, y, k, card(-w / 2, -70, w, 140) + R(-w / 2, -70, w, 38, ORANGE, 2.6, 0) + '<circle cx="' + f(-w / 4) + '" cy="-70" r="7" fill="' + INK + '"/><circle cx="' + f(w / 4) + '" cy="-70" r="7" fill="' + INK + '"/>' + T(top, 0, -42, 22, "#fff", 800) + T(big, 0, 40, 40, INK, 900)); }

// ══ جمجمة البيبي من فوق (الوش لفوق): ٥ عضمات، الدروز، واليافوخين ══════════
var FL = [[0, -260], [0, -100], [-34, -52], [-90, -45], [-210, -15], [-210, -260]];
var PL = [[-34, -52], [0, -4], [0, 108], [-20, 138], [-90, 110], [-210, 60], [-210, -15], [-90, -45]];
var OC = [[-20, 138], [0, 108], [20, 138], [90, 110], [210, 60], [210, 260], [-210, 260], [-210, 60], [-90, 110]];
var BONES = [   // بالترتيب اللي بيتعدّ بيه: الجبهة يمين وشمال، الجانبين، وورا
  { p: mir(FL), d: [0.7, -0.7], c: [72, -120] }, { p: FL, d: [-0.7, -0.7], c: [-72, -120] },
  { p: mir(PL), d: [1, 0.15], c: [90, 40] }, { p: PL, d: [-1, 0.15], c: [-90, 40] },
  { p: OC, d: [0, 1], c: [0, 170] }];
var SUT = [[[0, -200], [0, -100]], [[-34, -52], [-90, -45], [-165, -20]], [[34, -52], [90, -45], [165, -20]], [[0, -4], [0, 108]], [[-20, 138], [-90, 110], [-155, 72]], [[20, 138], [90, 110], [155, 72]]];
var OVAL = "M0 -190 A150 190 0 1 1 0 190 A150 190 0 1 1 0 -190 Z";
function AFp(k) { return [[0, -52 - 48 * k], [34 * k, -52], [0, -52 + 48 * k], [-34 * k, -52]]; }
function PFp(k) { return [[0, 128 - 20 * k], [20 * k, 128 + 10 * k], [-20 * k, 128 + 10 * k]]; }
// o: explode (بُعد العضمات عن بعض)، gap (عرض الدروز)، hl [٥ أرقام] تنوير كل عضمة، sut (تنوير الدروز 0..1)، fa/fp حجم اليافوخ الكبير/الصغير، afG/pfG توهج، skin جلد فوقها، adult جمجمة كبير، press ضغط صباع
function skullTop(cx, cy, s, o, t) {
  o = o || {}; t = t || 0; var id = "sk" + (++CLIPN), g = "", e = o.explode || 0, gw = o.gap == null ? 9 : o.gap;
  var fa = o.fa == null ? 1 : o.fa, fp = o.fp == null ? 1 : o.fp, pu = 1 + (o.pulse ? 0.05 * beat(t) : 0);
  g += '<clipPath id="' + id + '"><path d="' + OVAL + '"/></clipPath>';
  g += '<ellipse cx="0" cy="-190" rx="20" ry="14" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="2.4"/>';   // مناخير (الوش لفوق)
  g += '<ellipse cx="-150" cy="-10" rx="13" ry="30" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="2.4"/><ellipse cx="150" cy="-10" rx="13" ry="30" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="2.4"/>';
  if (o.adult) {
    g += shape(OVAL, BONEC, true, 2.6);
    g += '<path d="M0 -150 L0 -110 M-150 -30 Q-70 -60 0 -70 Q70 -60 150 -30 M0 -70 L0 120 M-140 90 Q-60 130 0 120 Q60 130 140 90" stroke="' + INK + '" stroke-width="1.6" fill="none" stroke-dasharray="5 3" opacity=".7"/>';
    return G(cx, cy, s, g);
  }
  var inner = '<path d="' + OVAL + '" fill="' + MEM + '" opacity="' + f(1 - clamp(e * 2)) + '"/>';
  BONES.forEach(function (b, i) {
    var h = o.hl ? clamp(o.hl[i]) : 0, sh = h > 0 ? 1 + 0.03 * h : 1;
    inner += '<g transform="translate(' + f(b.d[0] * e * 34 + b.c[0] * (sh - 1)) + ' ' + f(b.d[1] * e * 34 + b.c[1] * (sh - 1)) + ')">' + '<path d="' + poly(b.p) + '" fill="' + BONEC + '" stroke="' + INK + '" stroke-width="2.2"/>' + '<path d="' + poly(b.p) + '" fill="url(#hatch)"/>' + (h > 0 ? '<path d="' + poly(b.p) + '" fill="' + HL + '" opacity="' + f(h * 0.85) + '"/>' : "") + '</g>';
  });
  var so = clamp(1 - e * 3);
  if (so > 0) {
    var sw = gw * (1 + (o.wig || 0) * 0.25 * Math.sin(t * 6));
    SUT.forEach(function (p) { inner += '<path d="' + pl(p) + '" stroke="' + INK + '" stroke-width="' + f(sw + 3.4) + '" fill="none" stroke-linejoin="round" opacity="' + f(so) + '"/><path d="' + pl(p) + '" stroke="' + MEM + '" stroke-width="' + f(sw) + '" fill="none" stroke-linejoin="round" opacity="' + f(so) + '"/>'; });
    if (o.sut > 0) SUT.forEach(function (p) { inner += '<path d="' + pl(p) + '" pathLength="1" stroke="' + OLIVE + '" stroke-width="' + f(sw * 0.55) + '" fill="none" stroke-linecap="round" stroke-dasharray="' + f(o.sut) + ' 2" opacity=".85"/>'; });
    if (fa > 0.01) {
      inner += '<g transform="translate(0 -52) scale(' + f(pu) + ') translate(0 52)">' + shape(poly(AFp(fa)), MEM, false, 2.2) + (o.afG > 0 ? '<path d="' + poly(AFp(fa)) + '" fill="' + GLOW + '" opacity="' + f(o.afG * (0.6 + 0.3 * Math.sin(t * 6))) + '"/>' : "") + '</g>';
    }
    if (fp > 0.01) inner += shape(poly(PFp(fp)), MEM, false, 2.2) + (o.pfG > 0 ? '<path d="' + poly(PFp(fp)) + '" fill="' + GLOW + '" opacity="' + f(o.pfG * (0.6 + 0.3 * Math.sin(t * 6))) + '"/>' : "");
  }
  g += '<g clip-path="url(#' + id + ')">' + inner + '</g>';
  if (o.skin > 0) {   // جلد وشعر خفيف فوق الجمجمة
    var hair = ""; for (var i = 0; i < 14; i++) { var hx = -110 + i * 17 + Math.sin(i * 3) * 6, hy = -60 + Math.cos(i * 2.1) * 90; hair += '<path d="M' + f(hx) + ' ' + f(hy) + ' q8 -14 18 -6" stroke="' + HAIR + '" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".45"/>'; }
    g += op(o.skin, '<path d="' + OVAL + '" fill="' + SKIN + '"/><path d="' + OVAL + '" fill="url(#hatch)" opacity=".5"/>' + hair);
    if (o.afG > 0) g += '<g transform="translate(0 -52) scale(' + f(pu) + ')"><ellipse rx="' + f(46 * fa) + '" ry="' + f(60 * fa) + '" fill="url(#glowO)" opacity="' + f(o.afG * (0.55 + 0.35 * Math.sin(t * 6))) + '"/></g>';
  }
  if (o.press > 0) g += '<ellipse cx="0" cy="-52" rx="' + f(40 * o.press) + '" ry="' + f(30 * o.press) + '" fill="' + INK + '" opacity="' + f(0.25 * o.press) + '"/>';
  g += '<path d="' + OVAL + '" fill="none" stroke="' + INK + '" stroke-width="2.8"/>';
  return G(cx, cy, s, g);
}
// نقطة على الجمجمة (احداثيات محلية) في العالم
function SP(cx, cy, s, x, y) { return [cx + x * s, cy + y * s]; }

// ══ راس البيبي من الجنب (الوش يمين) ═════════════════════════════════
// o: cone (راس طويلة بعد الولادة 0..1)، xray (يبان العضم والمخ 0..1)، ov (العضم راكب على بعض)، closed (جمجمة مقفولة)، brain (حجم المخ)، font (-1 غاطس، +1 منفوخ)، vessels
function cran(o) { var c = o.cone || 0; return { cx: -10 - 22 * c, cy: -20 - 22 * c, rx: 100 - 10 * c, ry: 92 + 34 * c, rot: -38 * c }; }
function ePt(C, a, k) { var r = a / 57.3, x = C.rx * k * Math.cos(r), y = C.ry * k * Math.sin(r), q = C.rot / 57.3; return [C.cx + x * Math.cos(q) - y * Math.sin(q), C.cy + x * Math.sin(q) + y * Math.cos(q)]; }
function arcE(C, a0, a1, k) { var d = "", n = 28; for (var i = 0; i <= n; i++) { var p = ePt(C, lerp(a0, a1, i / n), k); d += (i ? " L" : "M") + f(p[0]) + " " + f(p[1]); } return d; }
function FONTA() { return -76; }   // مكان اليافوخ على الراس (زاوية)
function headPt(o) { return ePt(cran(o || {}), FONTA(), 1); }
function brainS(x, y, r, t, ex) {   // مخ من الجنب
  var id = "br" + (++CLIPN), s = '<clipPath id="' + id + '"><ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(r) + '" ry="' + f(r * 0.8) + '"/></clipPath>';
  s += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(r) + '" ry="' + f(r * 0.8) + '" fill="' + BRAIN + '" stroke="' + INK + '" stroke-width="2.4"/>';
  var g = "";
  for (var i = 0; i < 6; i++) { var yy = y - r * 0.7 + i * r * 0.27, d = ""; for (var j = 0; j <= 24; j++) { var xx = x - r + j * r / 12; d += (j ? " L" : "M") + f(xx) + " " + f(yy + Math.sin(j * 1.3 + i * 2 + (ex || 0)) * r * 0.08); } g += '<path d="' + d + '" stroke="#b5706c" stroke-width="2.2" fill="none"/>'; }
  g += '<path d="M' + f(x - r * 0.5) + ' ' + f(y + r * 0.15) + ' Q' + f(x) + ' ' + f(y - r * 0.05) + ' ' + f(x + r * 0.45) + ' ' + f(y + r * 0.35) + '" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
  return s + '<g clip-path="url(#' + id + ')">' + g + '</g>';
}
function headSide(x, y, s, o, t) {
  o = o || {}; t = t || 0; var C = cran(o), xr = clamp(o.xray || 0), g = "";
  var cr = '<ellipse cx="' + f(C.cx) + '" cy="' + f(C.cy) + '" rx="' + f(C.rx) + '" ry="' + f(C.ry) + '" transform="rotate(' + f(C.rot) + ' ' + f(C.cx) + ' ' + f(C.cy) + ')"';
  var face = "M30 -40 Q96 -40 102 6 Q104 22 112 30 Q114 40 102 44 Q106 56 98 62 Q100 74 90 82 Q72 104 40 104 Q0 106 -36 76 Z";
  var fp = headPt(o), fn = o.font || 0, na = (FONTA() + C.rot) / 57.3, nx = Math.cos(na), ny = Math.sin(na);
  // الجلد: الخط برا الأول وبعدين المِلْي، عشان الشكلين يبانوا شكل واحد
  var bump = fn > 0 ? '<ellipse cx="' + f(fp[0] + nx * 4) + '" cy="' + f(fp[1] + ny * 4) + '" rx="34" ry="' + f(4 + 16 * fn) + '" transform="rotate(' + f(na * 57.3 + 90) + ' ' + f(fp[0] + nx * 4) + ' ' + f(fp[1] + ny * 4) + ')"' : "";
  g += cr + ' fill="' + SKIN + '" stroke="' + INK + '" stroke-width="5.2"/>' + '<path d="' + face + '" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="5.2"/>' + (bump ? bump + ' fill="' + SKIN + '" stroke="' + INK + '" stroke-width="5.2"/>' : "");
  g += cr + ' fill="' + SKIN + '"/>' + '<path d="' + face + '" fill="' + SKIN + '"/>' + (bump ? bump + ' fill="' + SKIN + '"/>' : "");
  if (fn < 0) { var id = "hc" + (++CLIPN); g += '<clipPath id="' + id + '">' + cr + '/></clipPath><g clip-path="url(#' + id + ')"><ellipse cx="' + f(fp[0] + nx * 6) + '" cy="' + f(fp[1] + ny * 6) + '" rx="36" ry="' + f(20 * -fn) + '" transform="rotate(' + f(na * 57.3 + 90) + ' ' + f(fp[0] + nx * 6) + ' ' + f(fp[1] + ny * 6) + ')" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="2.6"/></g>'; }
  g += '<g opacity="' + f(1 - 0.25 * xr) + '">' + cr + ' fill="url(#hatch)" opacity=".35"/></g>';
  // ودن وملامح نايمة
  var ear = '<ellipse cx="-6" cy="34" rx="15" ry="22" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="2.2"/><path d="M-4 24 Q-14 34 -4 46" stroke="' + INK + '" stroke-width="1.8" fill="none"/>';
  g += '<path d="M54 18 Q64 26 76 18" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="82" cy="48" r="11" fill="#e58f7a" opacity=".45"/><path d="M92 72 Q86 77 80 74" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  if (xr > 0.02) {
    var xs = "", ov = o.ov || 0, br = o.brain == null ? 1 : o.brain, bc = ePt(C, 0, 0);
    xs += '<ellipse cx="' + f(C.cx) + '" cy="' + f(C.cy) + '" rx="' + f(C.rx * 0.9) + '" ry="' + f(C.ry * 0.9) + '" transform="rotate(' + f(C.rot) + ' ' + f(C.cx) + ' ' + f(C.cy) + ')" fill="#f3d9cf" opacity=".8"/>';
    xs += brainS(C.cx, C.cy + 4, C.rx * 0.74 * br * (o.cone ? 1 : 1), t, t * 0.3);
    if (o.vessels) for (var v = 0; v < 4; v++) { var a0 = FONTA() - 26 + v * 16, p0 = ePt(C, a0, 0.5), p1 = ePt(C, a0 + 6, 0.74); xs += '<path d="M' + f(p0[0]) + ' ' + f(p0[1]) + ' Q' + f((p0[0] + p1[0]) / 2 + 8) + ' ' + f((p0[1] + p1[1]) / 2) + ' ' + f(p1[0]) + ' ' + f(p1[1]) + '" stroke="' + BLOOD + '" stroke-width="' + f(2.4 + 1.6 * beat(t)) + '" fill="none" stroke-linecap="round"/>'; }
    // الغشا تحت العضم، والعضم ٣ قطع: جبهة، جنب، ورا
    xs += '<path d="' + arcE(C, -260, 100, 0.9) + '" stroke="' + INK + '" stroke-width="13" fill="none"/><path d="' + arcE(C, -260, 100, 0.9) + '" stroke="' + MEM + '" stroke-width="9" fill="none"/>';
    var gA = o.closed ? 0 : (o.gapA == null ? 8 : o.gapA), gB = o.closed ? 0 : 2.5;
    var plates = [[FONTA() + gA + 0, 22], [-172 + gB, FONTA() - gA], [-262, -172 - gB]];   // [من، لحد]
    if (ov > 0) { plates[0][0] -= 13 * ov; plates[1][1] += 13 * ov; plates[1][0] -= 6 * ov; plates[2][1] += 6 * ov; }
    plates.forEach(function (pp, i) {
      var k = 0.9 + (i === 1 ? 0.045 * ov : 0);
      xs += '<path d="' + arcE(C, pp[0], pp[1], k) + '" stroke="' + INK + '" stroke-width="19" fill="none" stroke-linecap="round"/><path d="' + arcE(C, pp[0], pp[1], k) + '" stroke="' + BONEC + '" stroke-width="14" fill="none" stroke-linecap="round"/>';
    });
    g += op(xr, xs);
  }
  g += op(1 - 0.85 * xr, ear);
  // شعر خفيف فوق
  for (var hI = 0; hI < 5; hI++) { var hp = ePt(C, -150 + hI * 18, 1); g += '<path d="M' + f(hp[0]) + ' ' + f(hp[1]) + ' q6 -12 16 -8" stroke="' + HAIR + '" stroke-width="2.4" fill="none" stroke-linecap="round" opacity="' + f(1 - xr) + '"/>'; }
  return G(x, y, s, g, o.rot || 0);
}
// نقطة اليافوخ في العالم (مع اللف والمقاس)
function headFont(x, y, s, o) { var p = headPt(o), r = (o.rot || 0) / 57.3; return [x + s * (p[0] * Math.cos(r) - p[1] * Math.sin(r)), y + s * (p[0] * Math.sin(r) + p[1] * Math.cos(r))]; }

// ══ بيبي نايم على ضهره في سرير (الراس شمال والوش لفوق) ══════════
function babyLying(x, y, s, t) {
  var b = 1 + 0.025 * Math.sin(t * 2.2), g = "";
  g += R(-170, 96, 560, 34, "#e7dcc5", 2.4, 10) + R(-170, 120, 560, 26, "#cbbd9f", 2.4, 6);   // مرتبة
  g += G(250, 10, 1, '<path d="M-150 -50 Q-160 0 -140 60 L150 64 Q176 0 150 -54 Q0 -70 -150 -50 Z" transform="scale(1 ' + f(b) + ')" fill="' + ONES + '" stroke="' + INK + '" stroke-width="2.4"/><path d="M-150 -50 Q-160 0 -140 60 L150 64 Q176 0 150 -54 Q0 -70 -150 -50 Z" transform="scale(1 ' + f(b) + ')" fill="url(#hatch)"/>');
  g += '<path d="M120 -30 Q190 -90 250 -60" stroke="' + INK + '" stroke-width="36" fill="none" stroke-linecap="round"/><path d="M120 -30 Q190 -90 250 -60" stroke="' + ONES + '" stroke-width="31" fill="none" stroke-linecap="round"/>' + circle(258, -58, 17, SKIN, false, 2.2);   // دراع
  g += '<path d="M390 20 Q440 -40 470 10" stroke="' + INK + '" stroke-width="44" fill="none" stroke-linecap="round"/><path d="M390 20 Q440 -40 470 10" stroke="' + ONES + '" stroke-width="39" fill="none" stroke-linecap="round"/>' + circle(478, 22, 19, SKIN, false, 2.2);   // رجل
  g += R(-160, 40, 560, 70, "#f3e7d0", 2.4, 30) + '<path d="M-150 60 H390" stroke="' + INK + '" stroke-width="1.4" opacity=".4" stroke-dasharray="8 6"/>';   // بطانية
  g += headSide(0, 0, 1, { rot: -90 }, t);
  return G(x, y, s, g);
}
// إيد كبيرة صباعها بيشاور (طرف الصباع عند 0,0 والصباع لتحت)
function hand(x, y, rot, s) {
  var g = R(-12, -104, 24, 106, SKIN, 2.4, 12) + '<path d="M-6 -6 Q0 2 6 -6" stroke="' + INK + '" stroke-width="1.6" fill="none"/>';
  g += shape("M-30 -96 Q-46 -150 -30 -210 L46 -210 Q64 -150 54 -104 Q44 -86 14 -96 Z", SKIN, false, 2.4);
  g += '<ellipse cx="30" cy="-100" rx="18" ry="14" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="2.2"/><ellipse cx="44" cy="-122" rx="16" ry="13" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="2.2"/><ellipse cx="-30" cy="-136" rx="12" ry="26" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="2.2" transform="rotate(-20 -30 -136)"/>';
  g += R(-36, -290, 96, 88, BLUE, 2.4, 8) + '<rect x="-36" y="-290" width="96" height="88" fill="url(#hatch)"/>';
  return G(x, y, s || 1, g, rot || 0);
}
// قناة الولادة (رسم مبسط): حيطتين عضم بيضيقوا عند y=520
function canal(t) {
  var L = "M-60 100 Q150 120 188 390 L188 650 Q150 930 -60 990 Z", Rr = "M700 100 Q490 120 452 390 L452 650 Q490 930 700 990 Z";
  return shape(L, "#e9d4c4", true, 2.6) + shape(Rr, "#e9d4c4", true, 2.6) + shape("M-60 380 Q140 400 170 520 Q140 640 -60 660 Z", BONEC, true, 2.4) + shape("M700 380 Q500 400 470 520 Q500 640 700 660 Z", BONEC, true, 2.4);
}
// هيكل عضمي بسيط: frag 1 = عضم مفتت قطع كتير (بيبي)، 0 = ملتحم. k لحد فين القطع ظهرت
function skel(x, y, H, hr, frag, k, t) {
  var P = [], w = H * 0.034, gp = frag * 0.09;
  function cap(x1, y1, x2, y2, ww) { return line(x1, y1, x2, y2, INK, ww + 4) + line(x1, y1, x2, y2, BONEC, ww); }
  function bone(x1, y1, x2, y2, ww) {
    if (frag < 0.03) { P.push(cap(x1, y1, x2, y2, ww)); return; }
    [[0, 0.2 - gp], [0.2 + gp, 0.8 - gp], [0.8 + gp, 1]].forEach(function (q) { P.push(cap(lerp(x1, x2, q[0]), lerp(y1, y2, q[0]), lerp(x1, x2, q[1]), lerp(y1, y2, q[1]), ww)); });
  }
  var sh = -0.84 * H, hp = -0.48 * H;
  P.push(circle(0, sh - 0.05 * H - hr, hr, BONEC, true, 2.4) + (frag > 0.03 ? '<path d="M0 ' + f(sh - 0.05 * H - 2 * hr) + ' V' + f(sh - 0.05 * H - hr * 0.6) + ' M' + f(-hr) + ' ' + f(sh - 0.05 * H - hr * 1.1) + ' Q0 ' + f(sh - 0.05 * H - hr * 1.4) + ' ' + f(hr) + ' ' + f(sh - 0.05 * H - hr * 1.1) + '" stroke="' + MEM + '" stroke-width="' + f(3 + frag * 4) + '" fill="none"/>' : ""));
  for (var i = 0; i < 9; i++) { var vy = lerp(hp - 0.02 * H, sh, i / 8); P.push(R(-w * 0.8, vy - w * 0.35, w * 1.6, w * 0.7, BONEC, 1.8, 3)); }
  for (var r = 0; r < 4; r++) { var ry = sh + 0.05 * H + r * 0.065 * H; [-1, 1].forEach(function (sg) { P.push('<path d="M0 ' + f(ry) + ' Q' + f(sg * 0.17 * H) + ' ' + f(ry - 0.01 * H) + ' ' + f(sg * 0.15 * H) + ' ' + f(ry + 0.05 * H) + '" stroke="' + INK + '" stroke-width="' + f(w * 0.55 + 3.5) + '" fill="none" stroke-linecap="round"/><path d="M0 ' + f(ry) + ' Q' + f(sg * 0.17 * H) + ' ' + f(ry - 0.01 * H) + ' ' + f(sg * 0.15 * H) + ' ' + f(ry + 0.05 * H) + '" stroke="' + BONEC + '" stroke-width="' + f(w * 0.55) + '" fill="none" stroke-linecap="round"/>'); }); }
  [-1, 1].forEach(function (sg) {
    bone(sg * 0.03 * H, sh, sg * 0.17 * H, sh - 0.005 * H, w * 0.7);
    bone(sg * 0.19 * H, sh + 0.01 * H, sg * 0.23 * H, -0.6 * H, w);
    bone(sg * 0.23 * H, -0.6 * H, sg * 0.25 * H, -0.4 * H, w * 0.85);
    P.push(circle(sg * 0.255 * H, -0.37 * H, w * 0.9, BONEC, false, 2));
    if (frag > 0.03) P.push(shape(poly([[sg * 0.02 * H, hp - 0.03 * H], [sg * 0.13 * H, hp - 0.05 * H], [sg * 0.12 * H, hp + 0.04 * H], [sg * 0.03 * H, hp + 0.04 * H]]), BONEC, true, 2));
    bone(sg * 0.08 * H, hp + 0.05 * H, sg * 0.09 * H, -0.25 * H, w * 1.1);
    bone(sg * 0.09 * H, -0.25 * H, sg * 0.09 * H, -0.03 * H, w);
    P.push(cap(sg * 0.09 * H, -0.015 * H, sg * 0.14 * H, 0, w * 0.8));
  });
  if (frag <= 0.03) P.push(shape("M" + f(-0.14 * H) + " " + f(hp - 0.06 * H) + " Q0 " + f(hp - 0.01 * H) + " " + f(0.14 * H) + " " + f(hp - 0.06 * H) + " L" + f(0.1 * H) + " " + f(hp + 0.05 * H) + " L" + f(-0.1 * H) + " " + f(hp + 0.05 * H) + " Z", BONEC, true, 2));
  var n = Math.floor(clamp(k) * P.length + 0.001), s = "";
  for (var j = 0; j < n; j++) s += P[j];
  return G(x, y, 1, s);
}
function dropIcon(x, y, k, t) { k = pop(k); return k <= 0 ? "" : G(x, y + Math.sin(t * 3) * 6, k, shape("M0 -56 Q36 -8 36 18 A36 36 0 0 1 -36 18 Q-36 -8 0 -56 Z", "#8fb3cf", true, 2.6) + '<path d="M-16 14 Q-14 30 0 34" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>'); }
function doctorIcon(x, y, k, t) {   // سماعة دكتور
  k = pop(k); if (k <= 0) return "";
  var g = '<path d="M-34 -50 V-6 Q-34 30 0 30 Q34 30 34 -6 V-50" stroke="' + INK + '" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-34 -50 V-6 Q-34 30 0 30 Q34 30 34 -6 V-50" stroke="' + GREY + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
  g += '<path d="M0 30 V60 Q0 90 30 90" stroke="' + INK + '" stroke-width="7" fill="none"/>' + circle(44, 90, 18, "#b9bcc0", true, 2.4) + circle(-34, -54, 7, INK, false, 1) + circle(34, -54, 7, INK, false, 1);
  return G(x, y, k, g, Math.sin(t * 2) * 5);
}
function heartIcon(x, y, t) { var b = 1 + 0.16 * beat(t); return G(x, y, b, shape("M0 30 C-60 -10 -40 -60 0 -30 C40 -60 60 -10 0 30 Z", BLOOD, true, 2.6)); }
function ecg(x, y, w, t) {   // خط نبض ماشي
  var d = "", n = 120; for (var i = 0; i <= n; i++) { var xx = x + i / n * w, tt = t - (1 - i / n) * 1.6; d += (i ? " L" : "M") + f(xx) + " " + f(y - 40 * beat(tt) + 12 * Math.pow(Math.max(0, Math.sin(tt * 2 * Math.PI * 2.1 - 0.9)), 8)); }
  return R(x - 12, y - 64, w + 24, 92, BONE, 2, 8) + '<path d="' + d + '" stroke="' + BLOOD + '" stroke-width="3.6" fill="none" stroke-linejoin="round"/>';
}

// ── الجمجمة المشتركة (من فوق) ──
var SX = 320, SY = 560, SS = 1.6;
function sk(o, t) { return paper() + skullTop(SX, SY, SS, o, t); }
function P(x, y) { return SP(SX, SY, SS, x, y); }

// ════════════════ المشاهد ════════════════
// 0: بيبي نايم وإيد بتلمس راسه بالراحة، والحتة الطرية بتنور
shot(0, camMove([320, 600, 1.1], [350, 570, 1.25]), function (u, d, t) {
  var hx = 390, hy = 620, s = 1.0, lp = headFont(0, 0, 1, { rot: -90 }), fp = [hx - lp[0] * s, hy + lp[1] * s], k = ease((u - 0.3) / 1.2), dip = clamp((u - 1.5) / 0.3) * (1 - 0.6 * clamp((u - 2.6) / 0.5));
  var s0 = paper() + '<g transform="translate(' + hx + ' ' + hy + ') scale(' + (-s) + ' ' + s + ')">' + babyLying(0, 0, 1, t) + '</g>';
  if (u > 1.4) s0 += '<circle cx="' + f(fp[0]) + '" cy="' + f(fp[1]) + '" r="' + f(40 + 6 * Math.sin(t * 6)) + '" fill="url(#glowO)" opacity="' + f(clamp((u - 1.4) / 0.4)) + '"/>';
  s0 += hand(lerp(fp[0] + 170, fp[0] + 2 - dip * 5, k), lerp(fp[1] - 260, fp[1] - 4 + dip * 5, k), 40, 0.85);
  return s0 + tag("طرية!", 300, 400, (u - 2.0) / 0.4, ORANGE, 34);
});
// 1: الراس من الجنب، الجلد بيشف ويبان إن فيه حتة من غير عضم
shot(1, camMove([320, 540, 1.05], [330, 470, 1.3]), function (u, d, t) {
  var o = { xray: ease(u / 0.7) }, fp = headFont(300, 600, 2.1, o);
  return paper() + headSide(300, 600, 2.1, o, t) + ring(fp[0], fp[1], 42, t, ease((u - 0.8) / 0.6)) + qMark(470, 260, (u - 0.4) / 0.4, t);
});
// 2: الراس من فوق بجلدها، واليافوخ بينور
shot(2, camMove([320, 560, 1.0], [320, 500, 1.25]), function (u, d, t) {
  var a = P(0, -52);
  return sk({ skin: 1, afG: ease(u / 0.5) }, t) + tag("اليافوخ", 320, 170, (u - 0.5) / 0.4, ORANGE, 36) + op(ease((u - 0.6) / 0.4), line(320, 210, a[0], a[1] - 60, INK, 2, ' stroke-dasharray="6 5"'));
});
// 3: جمجمة البيبي قطع، وجمجمة الكبير قطعة واحدة
shot(3, camMove([320, 520, 1.0], [320, 530, 1.08]), function (u, d, t) {
  var e = 0.25 + 0.08 * Math.sin(t * 2);
  return paper() + skullTop(170, 500, 0.95, { explode: e }, t) + op(ease((u - 0.8) / 0.5), skullTop(470, 500, 0.95, { adult: true }, t))
    + tag("طفل", 170, 760, (u - 0.2) / 0.4, BLUE, 32) + tag("كبير", 470, 760, (u - 1.0) / 0.4, OLIVE, 32) + tag("قطعة واحدة", 470, 220, (u - 1.6) / 0.4, BLUE, 28);
});
// 4: الخمس عضمات بتنور واحدة ورا التانية
shot(4, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var hl = [], s = "", e = 0.3 + 0.08 * Math.sin(t * 2.4);
  for (var i = 0; i < 5; i++) hl.push(clamp((u - 0.2 - i * 0.4) / 0.25) * (1 - 0.6 * clamp((u - 0.6 - i * 0.4) / 0.4)));
  s = sk({ hl: hl, explode: e }, t);
  BONES.forEach(function (b, i) { var p = P(b.c[0] + b.d[0] * e * 34, b.c[1] + b.d[1] * e * 34); s += G(p[0], p[1], 1.9, callout(ar(i + 1), 0, 0, (u - 0.2 - i * 0.4) / 0.3)); });
  return s + numBox("٥", 320, 160, (u - 2.2) / 0.4, 30);
});
// 5: الدروز بتترسم بين العضمات
shot(5, camMove([320, 540, 1.05], [320, 500, 1.15]), function (u, d, t) {
  var e = 0.3 * (1 - ease(u / 0.7)), a = P(0, -150);
  return sk({ explode: e, sut: ease((u - 0.5) / 1.4), wig: 1 }, t) + label(a[0], a[1], 470, 190, "الدروز", OLIVE, ease((u - 0.6) / 0.6));
});
// 6: الأماكن اللي الخطوط بتتقابل فيها: فراغ
shot(6, camMove([320, 600, 1.1], [320, 580, 1.4]), function (u, d, t) {
  var a = P(0, -52), b = P(0, 128);
  return sk({ afG: ease((u - 0.8) / 0.4), pfG: ease((u - 1.6) / 0.4) }, t) + ring(a[0], a[1], 70, t, ease((u - 0.8) / 0.5)) + ring(b[0], b[1], 45, t, ease((u - 1.6) / 0.5))
    + label(a[0] - 50, a[1], 200, 330, "فراغ", ORANGE, ease((u - 1.0) / 0.6)) + tag("اليافوخ", 320, 900, (u - 2.8) / 0.4, ORANGE, 34);
});
// 7: اليافوخ الكبير فوق: معيّن
shot(7, camMove([320, 490, 1.45], [320, 470, 1.8]), function (u, d, t) {
  var a = P(0, -52), k = ease((u - 0.6) / 1.0), dm = AFp(1.18).map(function (q) { return P(q[0], q[1]); }), dd = "M" + dm.map(function (q) { return f(q[0]) + " " + f(q[1]); }).join(" L") + " Z";
  return sk({ afG: 0.6, pulse: true }, t) + '<path d="' + dd + '" pathLength="1" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-dasharray="' + f(k) + ' 2" stroke-linejoin="round"/>'
    + tag("اليافوخ الكبير", 320, 300, (u - 0.2) / 0.4, OLIVE, 26) + tag("معيّن", 320, 640, (u - 1.4) / 0.4, BLUE, 30);
});
// 8: اليافوخ الصغير ورا: مثلث
shot(8, camMove([320, 560, 1.5], [320, 740, 1.85]), function (u, d, t) {
  var b = P(0, 128), k = ease((u - 0.6) / 0.9), tr = PFp(1.5).map(function (q) { return P(q[0], q[1]); }), dd = "M" + tr.map(function (q) { return f(q[0]) + " " + f(q[1]); }).join(" L") + " Z";
  return sk({ pfG: 0.7 }, t) + '<path d="' + dd + '" pathLength="1" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-dasharray="' + f(k) + ' 2" stroke-linejoin="round"/>'
    + tag("اليافوخ الصغير", 320, 620, (u - 0.2) / 0.4, OLIVE, 26) + tag("مثلث", 320, 890, (u - 1.2) / 0.4, BLUE, 30);
});
// 9: اليافوخ عليه غشا قوي بيحمي المخ (دايرة تكبير لقطاع)
shot(9, camMove([320, 480, 1.7], [320, 610, 1.3]), function (u, d, t) {
  var a = P(0, -52), k = (u - 0.6) / 0.5;
  var inner = R(-200, -200, 400, 400, PAPER, 0) + R(-200, -124, 400, 40, SKIN, 2.2) + '<rect x="-200" y="-124" width="400" height="40" fill="url(#hatch)"/>'
    + R(-200, -84, 140, 34, BONEC, 2.2) + R(60, -84, 140, 34, BONEC, 2.2) + '<rect x="-200" y="-84" width="140" height="34" fill="url(#hatch)"/><rect x="60" y="-84" width="140" height="34" fill="url(#hatch)"/>'
    + '<path d="M-60 -84 H60 V-50 H-60 Z" fill="' + MEM + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M-60 -84 H60 V-50 H-60 Z" fill="url(#hatchD)"/>'
    + '<path d="M-200 -50 H200 V-40 H-200 Z" fill="' + MEM + '" stroke="' + INK + '" stroke-width="1.6"/>' + brainS(0, 140, 230, t, t * 0.3)
    + T("جلد", 0, -96, 22, INK, 800) + T("عضم", -110, -59, 20, INK, 800) + T("عضم", 110, -59, 20, INK, 800) + T("غشا", 0, -59, 22, ORANGE, 900) + T("المخ", 0, 70, 34, INK, 900);
  return sk({ afG: 0.5 }, t) + op(ease((u - 0.5) / 0.4), line(a[0], a[1] + 30, 320, 545, INK, 2, ' stroke-dasharray="6 5"')) + inset(320, 690, 150, inner, k)
    + check(470, 830, (u - 3.0) / 0.4, 0.7);
});
// 10: اللمس الخفيف ماشي، الضغط لأ
shot(10, camMove([320, 470, 1.35], [320, 470, 1.45]), function (u, d, t) {
  var a = P(0, -52), hard = clamp((u - 1.9) / 0.4), dn = hard * 22 + clamp((u - 0.3) / 0.5) * (1 - hard) * 4;
  var s = sk({ skin: 0.85, afG: 0.4 * (1 - hard), press: hard }, t);
  s += hand(a[0] + 4, lerp(a[1] - 220, a[1] + dn - 4, ease(u / 0.5)), 0, 0.9);
  if (hard > 0) s += arrows(t, a[0] - 70, a[1] - 160, a[0] - 70, a[1] - 60, 3, ORANGE, 30) + arrows(t, a[0] + 90, a[1] - 160, a[0] + 90, a[1] - 60, 3, ORANGE, 30);
  return s + check(180, 250, (u - 0.6) / 0.4, 0.9) + tag("خفيف", 180, 340, (u - 0.7) / 0.4, OLIVE, 28) + op(hard, crossMark(460, 250, 1.1, (u - 2.0) / 0.4) + tag("ضغط", 460, 340, (u - 2.1) / 0.4, ORANGE, 28));
});
// 11: أول سبب: الولادة (الراس فوق ممر ضيق)
shot(11, camMove([320, 420, 1.0], [320, 460, 1.05]), function (u, d, t) {
  var hy = 250 + 30 * ease(u / d);
  return paper() + canal(t) + headSide(320, hy, 1.35, { rot: 180, xray: 0.9 }, t) + tag("الولادة", 320, 860, (u - 0.6) / 0.4, ORANGE, 36)
    + arrow(320, 430, 320, 500, ORANGE, 5, ease((u - 0.8) / 0.6));
});
// 12: العضمات بتركب على بعض والراس بتعدي من المكان الضيق
shot(12, camMove([320, 420, 1.0], [320, 620, 1.05]), function (u, d, t) {
  var hy = lerp(270, 760, ease(u / d)), ov = clamp(1 - Math.abs(hy - 520) / 200), sq = 1 - 0.16 * ov;
  var s = paper() + canal(t) + '<g transform="translate(320 ' + f(hy) + ') scale(' + f(sq) + ' 1) translate(-320 ' + f(-hy) + ')">' + headSide(320, hy, 1.35, { rot: 180, xray: 0.9, ov: ov }, t) + '</g>';
  if (ov > 0.2) s += arrow(60, 520, 160, 520, ORANGE, 6, 1) + arrow(580, 520, 480, 520, ORANGE, 6, 1);
  return s + tag("بتركب على بعض", 320, hy - 190, (u - 1.0) / 0.4, ORANGE, 26);
});
// 13: الراس طويلة بعد الولادة وبترجع مدورة في كام يوم
shot(13, camMove([320, 540, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var k = ease((u - 1.0) / 2.2), day = 1 + Math.min(2, Math.floor(clamp((u - 1.0) / 2.2) * 3));
  return paper() + headSide(330, 620, 1.9, { cone: 1 - k }, t) + calCard(320, 200, (u - 0.6) / 0.4, "يوم", ar(day))
    + op(1 - k, T("طويلة", 130, 460, 34, ORANGE, 900)) + op(k > 0.95 ? 1 : 0, check(130, 450, (u - 3.2) / 0.4, 0.9));
});
// 14: المخ بيكبر بسرعة
shot(14, camMove([320, 540, 1.05], [320, 520, 1.2]), function (u, d, t) {
  var br = 0.86 + 0.16 * ease(u / d) + 0.02 * Math.sin(t * 5), s = paper() + headSide(300, 600, 2.0, { xray: 1, brain: br }, t);
  for (var i = 0; i < 6; i++) { var a = -2.6 + i * 0.5, r0 = 120 + 30 * ((t * 0.8 + i * 0.3) % 1); s += arrow(280 + Math.cos(a) * 110, 560 + Math.sin(a) * 100, 280 + Math.cos(a) * (110 + r0 * 0.5), 560 + Math.sin(a) * (100 + r0 * 0.5), ORANGE, 3, ease(u / 0.6)); }
  return s + label(300, 640, 440, 880, "المخ", OLIVE, ease((u - 0.3) / 0.6));
});
// 15: حجم المخ بيتضاعف في أول سنة
shot(15, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var k = ease((u - 0.6) / 1.6), mo = Math.round(clamp((u - 0.6) / 1.6) * 12);
  return paper() + brainS(140, 600, 80, t, t * 0.3) + T("ولادة", 140, 720, 30, INK, 800)
    + arrow(232, 600, 275, 600, INK, 4, ease((u - 0.3) / 0.5)) + G(440, 600, lerp(0.53, 1, k), brainS(0, 0, 150, t, t * 0.3)) + op(k, T("سنة", 440, 760, 32, BLUE, 900))
    + calCard(320, 230, (u - 0.2) / 0.4, "شهر", ar(mo)) + numBox("×٢", 440, 410, (u - 2.2) / 0.4, 28);
});
// 16: لو الجمجمة مقفولة المخ مش هيلاقي مكان
shot(16, camMove([320, 530, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var g = ease((u - 1.4) / 1.4), sq = 1.02 + 0.03 * Math.sin(t * 9);
  var top = headSide(235, 320, 1.4, { xray: 1, closed: true, brain: 1.07 * sq }, t) + crossMark(480, 300, 1, (u - 0.6) / 0.4);
  for (var i = 0; i < 4; i++) { var a = -2.4 + i * 0.6; top += arrow(221 + Math.cos(a) * 70, 292 + Math.sin(a) * 60, 221 + Math.cos(a) * 112, 292 + Math.sin(a) * 100, ORANGE, 3.5, 1); }
  var bot = op(ease((u - 1.2) / 0.4), headSide(235, 790, 1.4, { xray: 1, gapA: 8 + 6 * g, brain: 0.95 + 0.1 * g }, t) + check(480, 770, (u - 2.0) / 0.4));
  return paper() + top + bot + T("مقفولة", 480, 400, 30, ORANGE, 900);
});
// 17: اليافوخ بينبض مع نبض الدم
shot(17, camMove([320, 500, 1.15], [320, 520, 1.3]), function (u, d, t) {
  var o = { xray: 0.55, font: 0.3 * beat(t) }, fp = headFont(280, 600, 2.1, o), bt = (t * 2.1) % 1;
  return paper() + headSide(280, 600, 2.1, o, t) + '<circle cx="' + f(fp[0]) + '" cy="' + f(fp[1]) + '" r="' + f(20 + 50 * bt) + '" fill="none" stroke="' + BLOOD + '" stroke-width="3" opacity="' + f(0.8 * (1 - bt)) + '"/>' + heartIcon(520, 250, t) + ecg(130, 860, 380, t)
    + op(ease((u - 0.6) / 0.4), line(fp[0], fp[1] - 10, 440, 410, INK, 2, ' stroke-dasharray="6 5"')) + tag("بينبض", 460, 380, (u - 0.6) / 0.4, ORANGE, 30) + check(110, 280, (u - 1.8) / 0.4, 0.8);
});
// 18: اليافوخ الصغير بيقفل بعد حوالي شهرين
shot(18, camMove([320, 680, 1.55], [320, 720, 1.85]), function (u, d, t) {
  var k = ease((u - 0.5) / 1.4), b = P(0, 128);
  return sk({ fp: 1 - k, pfG: 0.6 * (1 - k) }, t) + calCard(320, 520, (u - 0.2) / 0.4, "بعد", k > 0.98 ? "شهرين" : ar(Math.max(0, Math.round(k * 2))) + " شهر")
    + op(clamp((u - 1.9) / 0.3), check(b[0] + 110, b[1] + 50, (u - 1.9) / 0.4, 0.7));
});
// 19: الكبير بيقفل ما بين سنة وسنة ونص، وساعات لحد سنتين
shot(19, camMove([320, 560, 1.35], [320, 480, 1.7]), function (u, d, t) {
  var k = ease(u / (d - 0.4)), a = P(0, -52), txt = k < 0.4 ? "سنة" : k < 0.75 ? "سنة ونص" : "سنتين";
  return sk({ fp: 0, fa: 1 - k, afG: 0.6 * (1 - k) }, t) + calCard(320, 700, (u - 0.2) / 0.4, "بيقفل بعد", txt);
});
// 20: غاطس = ناقصه مية، منفوخ = دكتور
shot(20, camMove([320, 530, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var a = headFont(220, 360, 1.5, { font: -1 }), b = headFont(220, 800, 1.5, { font: 1 });
  return paper() + headSide(220, 360, 1.5, { font: -1 }, t) + ring(a[0], a[1], 40, t, ease((u - 0.3) / 0.5)) + T("غاطس", 480, 200, 32, ORANGE, 900) + dropIcon(480, 320, (u - 0.8) / 0.4, t)
    + op(ease((u - 2.3) / 0.4), headSide(220, 800, 1.5, { font: 1 }, t) + ring(b[0], b[1], 44, t, ease((u - 2.5) / 0.5)) + T("منفوخ", 480, 650, 32, ORANGE, 900)) + doctorIcon(480, 780, (u - 3.0) / 0.4, t)
    + line(30, 560, 610, 560, INK, 1.6, ' stroke-dasharray="8 6" opacity=".5"');
});
// 21: الطفل بيتولد بحوالي تلتمية عضمة
shot(21, camMove([320, 540, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var k = ease((u - 0.3) / 2.2);
  return paper() + skel(300, 940, 600, 105, 1, k, t) + numBox(ar(Math.round(k * 300)), 520, 190, (u - 0.2) / 0.3, 34) + T("عضمة", 520, 265, 28, INK, 800);
});
// 22: الكبار ٢٠٦ بس، لأن العضم بيلتحم
shot(22, camMove([320, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var k = ease((u - 0.8) / 2.4), n = Math.round(lerp(300, 206, k));
  return paper() + G(170, 960, 0.62, skel(0, 0, 520, 95, 1, 1, t)) + skel(450, 940, 640, 52, 1 - k, 1, t)
    + numBox(ar(n), 450, 150, (u - 0.2) / 0.3, 34) + T("طفل", 170, 1000, 28, BLUE, 900) + T("كبير", 450, 1000, 28, OLIVE, 900) + T("٣٠٠", 170, 560, 30, INK, 900);
});
