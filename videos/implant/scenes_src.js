// دعامة العضو الذكري: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسمة مشتركة: قطاع طبي جانبي للحوض sec() (المثانة، البروستاتا، عضمة العانة، الجسمين الكهفيين، الشريان والوريد، الصفن)، وعليه الدعامة بنوعيها والخزان والمضخة.
var BLAD = "#f1d98a", PROS = "#d99aa6", RECTC = "#d7a58e", SIL = "#e3e6e6", SILD = "#b3bcc1", FLU = "#6fa8d6", FLUD = "#4a86b8", ART = "#c8463c", VEIN = "#4f6fae", NERV = "#f2c14e";
var GLANS = "#e3a19c", SPE = "#efd3ca", SPF = "#c0453c", TES = "#efcfb8", SCR = "#e9bd9e", BODYF = "#f5e2d2", URE = "#f0c4c4", WIRE = "#7d848a", CART = "#cfe6e0", SEPB = "#e6d3ad";
function hx(c) { return [parseInt(c.substr(1, 2), 16), parseInt(c.substr(3, 2), 16), parseInt(c.substr(5, 2), 16)]; }
function mix(a, b, k) { k = clamp(k); var A = hx(a), B = hx(b); return "rgb(" + A.map(function (v, i) { return Math.round(lerp(v, B[i], k)); }).join(",") + ")"; }
function rr(x, y, w, h, r, fill, sw, ex) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(Math.max(0, w)) + '" height="' + f(h) + '" rx="' + f(r) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }

// ══ القطاع الجانبي (الوش ناحية اليمين) ══
var BX = 446, BY = 650;                          // قاعدة العضو
var RV = [434, 446], PM = [452, 800];            // الخزان والمضخة
function shAng(k) { return lerp(80, -32, k); }
function shLen(k) { return lerp(150, 212, k); }
function shW(k) { return lerp(46, 56, k); }
function SPt(k, u, v) { var a = shAng(k) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return [BX + u * c - v * s, BY + u * s + v * c]; }
// مكان جوه الجسم الكهفي (u من 0 لـ1 على طوله)
function CPt(k, u) { var L0 = shLen(k), W = shW(k); return SPt(k, lerp(-40, L0 - 40, u), -W * 0.16); }

// o: k (0 مرتخي → 1 منتصب)، fill (الدم 0..1)، sponge (الإسفنج ظاهر 0..1)، pro ("mal" أو "inf")، cyl (الدعامة ظاهرة 0..1)، slide (الأسطوانة داخلة 0..1)
//    infl (المحلول في الأسطوانات)، res (الخزان ظاهر)، resV (المحلول في الخزان)، pump، tubes، flow (1 للأسطوانات، -1 راجع)، art (عرض الشريان 0..1)، aflow، vein (0 مفتوح، 1 مقفول)
//    nerve (الخط بيترسم 0..1)، sig (نبضة الإشارة)، press، btn، drip، ghost (حدود الإسفنج القديم متقطعة)، hlC (توهج الجسم الكهفي)، hlB (المثانة)، hlP (البروستاتا)
function sec(t, o) {
  o = o || {}; var k = o.k || 0, s = "", L0 = shLen(k), W = shW(k), a = shAng(k);
  var sp = o.sponge == null ? 1 : o.sponge;
  // الصفن والخصية (ورا العضو)
  s += E(436, 758, 50, 64, SCR, 2.4) + '<ellipse cx="436" cy="758" rx="50" ry="64" fill="url(#hatch)" opacity=".5"/>';
  s += E(424, 770, 26, 34, TES, 2) + '<path d="M406 752 q14 -10 30 4" stroke="' + INK + '" stroke-width="1.4" fill="none" opacity=".5"/>';
  // جلد العضو (من بره)
  var g = rr(-6, -W / 2, L0 + 6, W, W / 2, SKINB, 2.4) + '<rect x="-6" y="' + f(-W / 2) + '" width="' + f(L0 + 6) + '" height="' + f(W) + '" rx="' + f(W / 2) + '" fill="url(#hatch)" opacity=".35"/>';
  s += '<g transform="translate(' + BX + ' ' + BY + ') rotate(' + f(a) + ')">' + g + '</g>';
  // الجسم (قطاع من الوسط لتحت)
  var body = "M118 130 L478 130 C486 250 496 380 472 500 C462 560 456 610 450 650 C446 680 436 700 418 712 C380 736 320 752 270 744 C240 740 216 752 196 748 C150 740 112 690 104 600 C98 480 106 300 118 130 Z";
  s += shape(body, BODYF, false, 2.6) + '<path d="M118 130 L478 130" stroke="' + INK + '" stroke-width="2" stroke-dasharray="10 8"/>';
  // الفخد من الجنب (ورا)
  // العمود الفقري والعجز
  for (var i = 0; i < 7; i++) s += rr(140, 150 + i * 50, 40, 40, 8, BONE, 2);
  s += shape("M142 500 C150 560 170 620 210 660 L224 646 C196 610 180 556 182 500 Z", BONE, true, 2);
  // المستقيم
  s += tube([[236, 430], [222, 520], [232, 610], [250, 690], [246, 742]], 34, RECTC);
  // المثانة والبروستاتا
  s += op(o.hlB || 0, '<circle cx="330" cy="466" r="' + f(96 + 4 * Math.sin(t * 5)) + '" fill="url(#glowO)"/>');
  s += E(330, 466, 74, 62, BLAD, 2.6) + '<ellipse cx="330" cy="466" rx="74" ry="62" fill="url(#hatch)" opacity=".4"/>';
  s += op(o.hlP || 0, '<circle cx="324" cy="566" r="' + f(58 + 4 * Math.sin(t * 5)) + '" fill="url(#glowO)"/>');
  s += E(324, 566, 32, 26, PROS, 2.2);
  // مجرى البول: من المثانة للبروستاتا لحد قاعدة العضو
  s += tube([[328, 526], [330, 590], [350, 640], [400, 668], SPt(k, -6, W * 0.28)], 5, URE);
  // عضمة العانة
  s += G(404, 580, 1, E(0, 0, 24, 50, BONE, 2.4) + '<ellipse rx="24" ry="50" fill="url(#hatch)" opacity=".5"/>', -18);
  // العصب (من فوق على طول الضهر لقاعدة العضو)
  var NP = [[196, 140], [200, 360], [212, 560], [300, 620], [392, 650], SPt(k, 10, -W * 0.16)];
  if (o.nerve) {
    var nc = crPts(NP, 8), m = Math.max(2, Math.round(nc.length * clamp(o.nerve)));
    s += '<path d="' + smooth(nc.slice(0, m)) + '" stroke="' + INK + '" stroke-width="7" fill="none" stroke-linecap="round"/><path d="' + smooth(nc.slice(0, m)) + '" stroke="' + NERV + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
    if (o.sig != null && o.sig > 0 && o.sig < 1) { var q = along(nc, o.sig); s += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="22" fill="url(#glowO)"/>' + circle(q[0], q[1], 8, "#fff3b0", false, 2); }
    if (o.nerveCut) s += crossMark(300, 620, 0.5, o.nerveCut);
  }
  // الشريان: جاي من ورا لقاعدة العضو
  var AW = 3 + 5 * (o.art == null ? 0.5 : o.art);
  s += '<path d="' + smooth([[250, 330], [270, 520], [330, 630], [400, 660], SPt(k, -30, -W * 0.16)]) + '" stroke="' + INK + '" stroke-width="' + f(AW + 3) + '" fill="none" stroke-linecap="round"/><path d="' + smooth([[250, 330], [270, 520], [330, 630], [400, 660], SPt(k, -30, -W * 0.16)]) + '" stroke="' + ART + '" stroke-width="' + f(AW) + '" fill="none" stroke-linecap="round"/>';
  if (o.aflow) s += flow([[250, 330], [270, 520], [330, 630], [400, 660], SPt(k, -30, -W * 0.16)], t, 6, "#e8665a", 0.5 * o.aflow, 3 + AW * 0.3);
  if (o.plaque) for (var pq = 0; pq < 5; pq++) { var pp = along([[270, 520], [330, 630], [400, 660]], 0.15 + pq * 0.17); s += op(o.plaque, circle(pp[0] + 2, pp[1] - 3, 4, "#f2d27a", false, 1.2)); }
  // جوه العضو
  var cu0 = -40, cu1 = L0 - 40, cv0 = -W / 2 + 5, cv1 = W / 2 - 15, inner = "";
  // الجسم الإسفنجي ومجرى البول (تحت)
  inner += rr(-10, W / 2 - 15, L0 - 18, 11, 5.5, URE, 1.6) + line(-10, W / 2 - 9.5, L0 - 30, W / 2 - 9.5, "#b8706e", 1.4);
  // الجسم الكهفي (الإسفنج)
  var cP = "M" + f(cu0 + 10) + " " + f(cv0) + " L" + f(cu1 - 10) + " " + f(cv0) + " Q" + f(cu1) + " " + f(cv0) + " " + f(cu1) + " " + f((cv0 + cv1) / 2) + " Q" + f(cu1) + " " + f(cv1) + " " + f(cu1 - 10) + " " + f(cv1) + " L" + f(cu0 + 10) + " " + f(cv1) + " Q" + f(cu0) + " " + f((cv0 + cv1) / 2) + " " + f(cu0 + 10) + " " + f(cv0) + " Z";
  if (sp > 0) {
    var fc = mix(SPE, SPF, o.fill || 0), tex = "";
    for (var uu = cu0; uu < cu1; uu += 11) for (var vv = cv0 + 4; vv < cv1; vv += 8.5) tex += '<circle cx="' + f(uu + ((vv * 7) % 6)) + '" cy="' + f(vv) + '" r="2.8" fill="none" stroke="' + INK + '" stroke-width=".7" opacity=".45"/>';
    inner += op(sp, '<path d="' + cP + '" fill="' + fc + '" stroke="' + INK + '" stroke-width="2"/>' + clipD(cP, tex));
    if (o.hlC) inner += op(o.hlC * sp, '<path d="' + cP + '" fill="none" stroke="' + ORANGE + '" stroke-width="' + f(5 + 2 * Math.sin(t * 6)) + '" opacity=".8"/>');
  }
  if (o.ghost) inner += op(o.ghost, '<path d="' + cP + '" fill="none" stroke="' + ORANGE + '" stroke-width="2.4" stroke-dasharray="7 6"/>');
  // الدعامة
  if (o.pro && (o.cyl || 0) > 0) {
    var off = (1 - (o.slide == null ? 1 : o.slide)) * (L0 + 60), y0 = cv0 + 2, h = cv1 - cv0 - 4, cyl = "";
    if (o.pro === "mal") {
      cyl += rr(cu0 + 4, y0, cu1 - cu0 - 8, h, h / 2, SILD, 2) + '<rect x="' + f(cu0 + 4) + '" y="' + f(y0) + '" width="' + f(cu1 - cu0 - 8) + '" height="' + f(h) + '" rx="' + f(h / 2) + '" fill="url(#hatch)" opacity=".5"/>';
      var zz = "M" + f(cu0 + 14) + " " + f(y0 + h / 2); for (var z = cu0 + 14; z < cu1 - 16; z += 8) zz += " L" + f(z + 4) + " " + f(y0 + h / 2 + ((z / 8) % 2 ? -h * 0.22 : h * 0.22));
      cyl += '<path d="' + zz + '" stroke="' + WIRE + '" stroke-width="2.4" fill="none"/>';
    } else {
      var inf = o.infl || 0, hh = h * (0.7 + 0.3 * inf);
      cyl += rr(cu0 + 4, y0 + (h - hh) / 2, cu1 - cu0 - 8, hh, hh / 2, mix(SIL, FLU, inf), 2.2) + line(cu0 + 14, y0 + (h - hh) / 2 + 4, cu1 - 18, y0 + (h - hh) / 2 + 4, "#fff", 2.4, ' opacity=".7"');
    }
    inner += op(o.cyl, '<g transform="translate(' + f(-off) + ' 0)">' + cyl + '</g>');
  }
  // الوريد (فوق)
  var vc = o.vein || 0;
  inner += line(-30, -W / 2 + 4, L0 - 40, -W / 2 + 4, INK, 6.5 - 2.5 * vc) + line(-30, -W / 2 + 4, L0 - 40, -W / 2 + 4, VEIN, 4 - 2.5 * vc);
  if (vc > 0.3) for (var c = 0; c < 4; c++) inner += op(vc, '<path d="M' + f(10 + c * (L0 - 60) / 3) + ' ' + f(-W / 2 - 3) + ' l6 7 l6 -7" stroke="' + ORANGE + '" stroke-width="2.2" fill="none"/>');
  // الشريان جوه الإسفنج
  if (sp > 0.2) inner += op(sp, line(cu0, (cv0 + cv1) / 2, cu1 - 16, (cv0 + cv1) / 2, ART, 1.4 + 2.2 * (o.art == null ? 0.5 : o.art)));
  // الحشفة
  inner += E(L0 - 20, 0, 26, W / 2 + 3, GLANS, 2.2) + '<path d="M' + f(L0 - 2) + ' 4 q4 0 4 -4" stroke="' + INK + '" stroke-width="1.4" fill="none"/>';
  s += '<g transform="translate(' + BX + ' ' + BY + ') rotate(' + f(a) + ')">' + inner + '</g>';
  if (o.aflow && sp > 0.2) for (var j = 0; j < 5; j++) { var pu = ((t * 0.4 * o.aflow + j / 5) % 1), q2 = CPt(k, pu); s += circle(q2[0], q2[1], 3.6, "#e8665a", false, 1); }
  if (o.drip) for (var dj = 0; dj < 3; dj++) { var dp = (t * 0.7 + dj / 3) % 1, q3 = along([[330, 630], [400, 660], SPt(k, -30, -W * 0.16)], dp); s += op(o.drip * (1 - dp), circle(q3[0], q3[1], 4, "#e8665a", false, 1)); }
  // المواسير والخزان والمضخة
  var T1 = [[RV[0], RV[1] + 24], [456, 540], [452, 610], [462, 700], [PM[0], PM[1] - 22]], T2 = [[PM[0] - 6, PM[1] - 20], [430, 720], SPt(k, -26, -W * 0.16)];
  if (o.tubes) {
    var tb = function (P) { var cp = crPts(P, 8), m2 = Math.max(2, Math.round(cp.length * clamp(o.tubes))); return '<path d="' + smooth(cp.slice(0, m2)) + '" stroke="' + INK + '" stroke-width="7" fill="none" stroke-linecap="round"/><path d="' + smooth(cp.slice(0, m2)) + '" stroke="' + SIL + '" stroke-width="4" fill="none" stroke-linecap="round"/>'; };
    s += tb(T1) + tb(T2);
    if (o.flow) { var fl = o.flow > 0 ? 1 : -1, P1 = fl > 0 ? T1 : T1.slice().reverse(), P2 = fl > 0 ? T2 : T2.slice().reverse(); s += flow(crPts(P1, 8), t, 6, FLU, 0.8, 4.5, 1, FLUD) + flow(crPts(P2, 8), t, 4, FLU, 0.8, 4.5, 1, FLUD); }
  }
  if (o.res) {
    var rk = pop(o.res), rv = o.resV == null ? 1 : o.resV;
    if (rk > 0) s += G(RV[0], RV[1], rk * (0.8 + 0.2 * rv), circle(0, 0, 26, SIL, false, 2.4) + clipD("M-26 0 a26 26 0 1 0 52 0 a26 26 0 1 0 -52 0 Z", R(-30, 26 - 52 * rv + Math.sin(t * 3) * 2, 60, 60, FLU, 0)) + circle(0, 0, 26, "none", false, 2.4) + '<path d="M-12 -14 q6 -6 14 -6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>');
  }
  if (o.pump) {
    var pk = pop(o.pump), pr = o.press || 0, bt = o.btn || 0;
    if (pk > 0) s += G(PM[0], PM[1], pk, E(0, 0, 12 * (1 - 0.25 * pr), 18, SIL, 2.2) + E(0, 2, 7 * (1 - 0.3 * pr), 11, mix(SIL, FLU, 0.6), 1.2) + rr(-7, -30 + 3 * bt, 14, 9, 3, bt > 0.3 ? ORANGE : SILD, 1.8));
  }
  return s;
}
function SEC(t, o) { return paper() + sec(t, o); }

// قطاع عرضي في العضو: جسمين كهفيين فوق، وتحتهم الجسم الإسفنجي ومجرى البول
function xsec(t, k, o) {
  o = o || {}; var g = circle(0, 0, 80, SKINB, true, 2.6) + circle(0, 0, 70, "#f3d9c8", false, 1.6);
  var fc = mix(SPE, SPF, o.fill || 0.2);
  [-30, 30].forEach(function (x) { g += circle(x, -14, 30, fc, false, 2.2) + circle(x, -14, 5, ART, false, 1.2); for (var i = 0; i < 9; i++) { var a = i / 9 * 6.283; g += '<circle cx="' + f(x + Math.cos(a) * 18) + '" cy="' + f(-14 + Math.sin(a) * 18) + '" r="3" fill="none" stroke="' + INK + '" stroke-width=".8" opacity=".5"/>'; } });
  g += circle(0, 40, 16, URE, false, 2) + circle(0, 40, 4, "#b8706e", false, 1);
  g += circle(0, -62, 5, VEIN, false, 1.4);
  if (k > 0) g += op(k, '<circle cx="-30" cy="-14" r="' + f(34 + 2 * Math.sin(t * 6)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4"/><circle cx="30" cy="-14" r="' + f(34 + 2 * Math.sin(t * 6)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>');
  return g;
}
// مخ بسيط من الجنب
function brainS(t, glow) {
  var g = op(glow, '<circle r="70" fill="url(#glowO)"/>') + shape("M-54 10 C-66 -20 -46 -52 -14 -54 C10 -66 44 -54 54 -30 C70 -10 60 22 40 30 C20 44 -10 40 -24 34 C-40 34 -52 26 -54 10 Z", "#e9b8ae", false, 2.4);
  g += '<path d="M-40 -10 q10 -14 22 -4 q10 -16 24 -4 q12 -12 22 2 M-36 14 q12 -10 24 0 q12 -10 24 2 M-10 -40 q4 14 -6 24" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".55"/>';
  g += shape("M10 30 C12 44 16 58 14 70 L4 70 C4 58 2 44 0 32 Z", "#d99a90", false, 2);
  return g;
}
function lockI(x, y, s, k) { k = pop(k); if (k <= 0) return ""; return G(x, y, s * k, '<path d="M-14 -6 V-20 A14 14 0 0 1 14 -20 V-6" stroke="' + INK + '" stroke-width="5" fill="none"/>' + rr(-22, -8, 44, 36, 6, "#f2c14e", 2.4) + circle(0, 8, 5, INK, false, 0)); }
function sugarI(x, y, s, k) { k = pop(k); if (k <= 0) return ""; var cube = function (cx, cy) { return shape("M" + (cx - 20) + " " + (cy - 8) + " L" + cx + " " + (cy - 18) + " L" + (cx + 20) + " " + (cy - 8) + " L" + cx + " " + (cy + 2) + " Z", "#fff", false, 2) + shape("M" + (cx - 20) + " " + (cy - 8) + " L" + cx + " " + (cy + 2) + " L" + cx + " " + (cy + 26) + " L" + (cx - 20) + " " + (cy + 16) + " Z", "#f1eee6", false, 2) + shape("M" + (cx + 20) + " " + (cy - 8) + " L" + cx + " " + (cy + 2) + " L" + cx + " " + (cy + 26) + " L" + (cx + 20) + " " + (cy + 16) + " Z", "#dcd7cb", true, 2); }; return G(x, y, s * k, cube(-22, 10) + cube(22, 10) + cube(0, -18)); }
function gaugeI(x, y, s, t, k, v) { k = pop(k); if (k <= 0) return ""; var a = Math.PI * (1 + (v == null ? 0.85 : v)) + Math.sin(t * 9) * 0.05; return G(x, y, s * k, circle(0, 0, 44, "#fff", false, 3) + '<path d="M-34 0 A34 34 0 0 1 34 0" stroke="#e7c26a" stroke-width="8" fill="none"/><path d="M14 -31 A34 34 0 0 1 34 0" stroke="' + ORANGE + '" stroke-width="8" fill="none"/>' + line(0, 0, Math.cos(a) * 32, Math.sin(a) * 32, INK, 4) + circle(0, 0, 6, INK, false, 0) + rr(-14, 40, 28, 18, 4, "#7a8c9a", 2)); }
function pillBottle(x, y, s) { var g = rr(-34, -40, 68, 96, 10, "#e08a3c", 2.6) + rr(-38, -64, 76, 28, 6, "#fff", 2.4) + rr(-24, -10, 48, 40, 4, "#fff", 1.8) + T("Rx", 0, 18, 22, INK, 900); [[-60, 50], [52, 46], [70, 30]].forEach(function (p) { g += G(p[0], p[1], 1, rr(-12, -6, 24, 12, 6, "#f8f2e4", 1.8) + line(0, -6, 0, 6, INK, 1.2), 30); }); return G(x, y, s, g); }
function syringe(x, y, s, rot, push) { push = push || 0; var g = rr(-70, -16, 110, 32, 6, "#eef4f6", 2.4) + R(-66 + 60 * push, -12, 100 - 60 * push, 24, "#bcd8ea", 0) + line(40, 0, 96, 0, INK, 3) + R(-82 + 60 * push, -6, 16, 12, "#888", 1.6) + R(-112 + 60 * push, -20, 30, 40, "#ccc", 2, 4) + line(-82 + 60 * push, 0, -112 + 60 * push, 0, INK, 6); for (var i = 0; i < 5; i++) g += line(-40 + i * 16, -16, -40 + i * 16, -6, INK, 1.4); return G(x, y, s, g, rot); }
function grape(x, y, s) { var g = '<path d="M0 -62 q8 -18 26 -20" stroke="#6b5a3c" stroke-width="5" fill="none" stroke-linecap="round"/>' + shape("M4 -66 C30 -90 60 -70 40 -52 C30 -60 16 -62 4 -66 Z", "#7ea04a", false, 2); [[0, -40], [-22, -26], [22, -26], [0, -10], [-18, 8], [18, 8], [0, 28]].forEach(function (p) { g += circle(p[0], p[1], 17, "#8a5a9e", false, 2) + circle(p[0] - 5, p[1] - 6, 4, "#c6a6d6", false, 0); }); return G(x, y, s, g); }
// الدعامة المرنة: عمود سيليكون جواه سلك
function malRod(x, y, s, ang, bend) {
  bend = bend || 0; var P = [[0, 0], [70, bend * 12], [150, bend * 40], [220, bend * 90]], d = smooth(P);
  var g = '<path d="' + d + '" stroke="' + INK + '" stroke-width="40" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + SILD + '" stroke-width="34" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="url(#hatch)" stroke-width="34" fill="none" stroke-linecap="round"/>';
  var cp = crPts(P, 10), zz = ""; for (var i = 0; i < cp.length - 1; i++) { var q = cp[i], q2 = cp[i + 1], dx = q2[0] - q[0], dy = q2[1] - q[1], L1 = Math.hypot(dx, dy) || 1, sg = i % 2 ? 7 : -7; zz += (i ? " L" : "M") + f(q[0] - dy / L1 * sg) + " " + f(q[1] + dx / L1 * sg); }
  g += '<path d="' + zz + '" stroke="' + WIRE + '" stroke-width="3" fill="none"/><path d="' + d + '" stroke="#fff" stroke-width="3" fill="none" opacity=".5" transform="translate(0 -10)"/>';
  return G(x, y, s, g, ang);
}
// الدعامة الهيدروليكية: أسطوانتين وخزان ومضخة. ex (0..1 بتتفرق)، inf (المحلول)
function infSet(x, y, s, t, o) {
  o = o || {}; var ex = o.ex || 0, inf = o.inf == null ? 0.6 : o.inf, g = "";
  var cy0 = -60 - ex * 40, rx0 = 120 + ex * 30, ry0 = -130 - ex * 20, px0 = 120 + ex * 30, py0 = 110 + ex * 40;
  var cap = function (cx) { return rr(cx - 18, cy0 - 150, 36, 300, 18, mix(SIL, FLU, inf), 2.4) + line(cx - 8, cy0 - 134, cx - 8, cy0 + 130, "#fff", 3, ' opacity=".7"') + E(cx, cy0 + 150, 10, 6, SILD, 1.6); };
  var t1 = smooth([[-40, cy0 + 154], [-30, cy0 + 200], [px0 - 30, py0 - 30], [px0, py0 - 20]]), t2 = smooth([[40, cy0 + 154], [50, cy0 + 190], [px0 - 10, py0 - 40], [px0, py0 - 20]]), t3 = smooth([[rx0, ry0 + 30], [rx0 + 30, ry0 + 120], [px0 + 30, py0 - 80], [px0, py0 - 20]]);
  [t1, t2, t3].forEach(function (d) { g += '<path d="' + d + '" stroke="' + INK + '" stroke-width="8" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + SIL + '" stroke-width="5" fill="none" stroke-linecap="round"/>'; });
  g += cap(-40) + cap(40);
  g += circle(rx0, ry0, 36, SIL, false, 2.6) + clipD("M" + (rx0 - 36) + " " + ry0 + " a36 36 0 1 0 72 0 a36 36 0 1 0 -72 0 Z", R(rx0 - 40, ry0 + 36 - 72 * (1 - inf * 0.6), 80, 80, FLU, 0)) + circle(rx0, ry0, 36, "none", false, 2.6);
  g += E(px0, py0, 18, 28, SIL, 2.4) + E(px0, py0 + 3, 10, 17, mix(SIL, FLU, 0.6), 1.2) + rr(px0 - 9, py0 - 44, 18, 12, 3, SILD, 1.8);
  return G(x, y, s, g);
}
function ribs(x, y, s, t, hl, take) {
  var g = rr(-16, -150, 32, 250, 12, BONE, 2.4) + '<rect x="-16" y="-150" width="32" height="250" rx="12" fill="url(#hatch)" opacity=".4"/>';
  for (var i = 0; i < 6; i++) {
    var yy = -130 + i * 42;
    [-1, 1].forEach(function (sd) {
      var cart = "M" + f(sd * 16) + " " + f(yy) + " C" + f(sd * 40) + " " + f(yy - 6) + " " + f(sd * 60) + " " + f(yy + 4) + " " + f(sd * 74) + " " + f(yy + 12);
      var bone = "M" + f(sd * 74) + " " + f(yy + 12) + " C" + f(sd * 130) + " " + f(yy + 30) + " " + f(sd * 170) + " " + f(yy + 90) + " " + f(sd * 172) + " " + f(yy + 150);
      g += '<path d="' + bone + '" stroke="' + INK + '" stroke-width="17" fill="none" stroke-linecap="round"/><path d="' + bone + '" stroke="' + BONE + '" stroke-width="12" fill="none" stroke-linecap="round"/>';
      var isHl = hl && sd === 1 && i === 4;
      if (isHl && take) { g += '<path d="' + cart + '" stroke="' + ORANGE + '" stroke-width="3" fill="none" stroke-dasharray="5 5"/>'; return; }
      g += '<path d="' + cart + '" stroke="' + INK + '" stroke-width="15" fill="none" stroke-linecap="round"/><path d="' + cart + '" stroke="' + (isHl ? "#9fe0cf" : CART) + '" stroke-width="10" fill="none" stroke-linecap="round"/>';
      if (isHl) g += '<path d="' + cart + '" stroke="' + ORANGE + '" stroke-width="' + f(22 + 4 * Math.sin(t * 6)) + '" fill="none" stroke-linecap="round" opacity=".3"/>';
    });
  }
  return G(x, y, s, g);
}
// حتة غضروف: bend (0 مستقيمة → 1 معووجة)، fade
function cartPiece(x, y, s, bend, fade) {
  var P = [[-80, 0], [-30, -bend * 10], [30, -bend * 10 + bend * 30], [80, bend * 60]], d = smooth(P);
  var g = '<path d="' + d + '" stroke="' + INK + '" stroke-width="30" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + CART + '" stroke-width="24" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="url(#hatch)" stroke-width="24" fill="none" stroke-linecap="round"/>';
  return op(1 - (fade || 0), G(x, y, s, g));
}
function gauge(x, y, r, v, t) {
  var a0 = Math.PI, a1 = Math.PI * (1 + v), g = '<path d="M' + f(x - r) + ' ' + y + ' A' + r + ' ' + r + ' 0 0 1 ' + f(x + r) + ' ' + y + '" stroke="' + INK + '" stroke-width="34" fill="none"/><path d="M' + f(x - r) + ' ' + y + ' A' + r + ' ' + r + ' 0 0 1 ' + f(x + r) + ' ' + y + '" stroke="#ece2cc" stroke-width="28" fill="none"/>';
  if (v > 0.01) g += '<path d="M' + f(x - r) + ' ' + y + ' A' + r + ' ' + r + ' 0 0 1 ' + f(x + Math.cos(a1) * r) + ' ' + f(y + Math.sin(a1) * r) + '" stroke="' + OLIVE + '" stroke-width="28" fill="none"/>';
  g += line(x, y, x + Math.cos(a1) * (r - 30), y + Math.sin(a1) * (r - 30), INK, 6) + circle(x, y, 12, INK, false, 0);
  return g;
}
function face(x, y, s, happy, col) { return G(x, y, s, circle(0, 0, 30, col || "#f8f2e4", false, 2.4) + circle(-10, -6, 3.4, INK, false, 0) + circle(10, -6, 3.4, INK, false, 0) + (happy ? '<path d="M-12 8 q12 12 24 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>' : line(-10, 12, 10, 12, INK, 3))); }
function clinic(t) {
  var s = floorBg(t, "#e3d6bb") + R(-600, -600, 1840, 600 + FY, "#e9e2d0", 0) + '<rect x="-600" y="-600" width="1840" height="' + (600 + FY) + '" fill="url(#grid)"/>' + line(-600, FY, 1240, FY, INK, 3);
  s += rr(250, 170, 140, 110, 4, "#f8f2e4", 3) + T("دكتوراه", 320, 220, 22, INK, 800) + line(280, 245, 360, 245, INK, 2) + circle(320, 262, 8, ORANGE, false, 1.4);
  s += R(-60, 230, 140, 260, "#d9e6ea", 3) + line(10, 230, 10, 490, INK, 2) + line(-60, 360, 80, 360, INK, 2);   // شباك
  return s;
}
var MANY = FY - 90 * 2.9;

// ══════════ المشاهد ══════════
// 0: سؤال: إزاي دعامة جوه الجسم تشتغل بزرار؟
shot(0, camPush(320, 560, 1, 1.08), function (u, d, t) {
  var b = pop((u - 0.4) / 0.9), gl = 0.6 + 0.4 * Math.sin(t * 6), s = clinic(t);
  s += person(150, MANY, 2.9, POSE.THINK, { who: "nw" }) + person(500, MANY, 2.9, POSE.REACH, { who: "fikri", coat: true, flip: true });
  if (b > 0) s += G(320, 470, b, '<circle r="110" fill="url(#glowO)" opacity="' + f(gl) + '"/>' + gearS(0, 0, 92, t, 0.5, "#cdc9bb") + rr(-62, 10, 124, 40, 10, "#7a8c9a", 2.6) + E(0, 8, 50, 22, "#9b2f26", 2.6) + E(0, -6 + 3 * Math.sin(t * 7), 50, 24, ORANGE, 2.6) + E(-14, -14, 14, 6, "#f3a487", 0));
  s += qMark(320, 300, (u - 1.2) / 0.8, t, 0.8);
  return s;
});
// 1: الانتصاب الطبيعي: القطاع بيترسم
shot(1, camMove([350, 500, 1.05], [360, 520, 1.15]), function (u, d, t) {
  var rv = ease(u / 1.6), id = "rv" + (++CLIPN);
  return paper() + '<clipPath id="' + id + '"><rect x="-100" y="0" width="900" height="' + f(1100 * rv) + '"/></clipPath><g clip-path="url(#' + id + ')">' + sec(t, { k: 0 }) + '</g>' + tag("الطبيعي", 555, 260, (u - 0.6) / 0.8, OLIVE, 30);
});
// 2: الجسمين الكهفيين + قطاع عرضي
shot(2, camMove([360, 600, 1.0], [400, 650, 1.25]), function (u, d, t) {
  var s = SEC(t, { k: 0, hlC: clamp((u - 0.4) / 0.5) });
  s += label(SPt(0, 60, -8)[0], SPt(0, 60, -8)[1], 600, 960, "الجسم الكهفي", ORANGE, (u - 1.6) / 0.8, 17);
  s += inset(250, 520, 100, xsec(t, clamp((u - 2.2) / 0.5)), (u - 0.9) / 0.7) + op(clamp((u - 1.1) / 0.5), line(320, 590, SPt(0, 70, 0)[0], SPt(0, 70, 0)[1], INK, 1.6, ' stroke-dasharray="6 5"'));
  s += tag("اتنين", 250, 400, (u - 2.4) / 0.6, ORANGE, 24);
  return s;
});
// 3: المخ يبعت إشارة، الشريان يفتح والدم يملا
shot(3, camMove([350, 500, 1.12], [360, 510, 1.15]), function (u, d, t) {
  var nv = clamp(u / 1.0), sg = clamp((u - 0.5) / 1.0), fl = ease((u - 1.4) / 1.8);
  var s = SEC(t, { k: 0.08 * fl, fill: 0.85 * fl, nerve: nv, sig: sg, art: 0.35 + 0.65 * ease((u - 1.2) / 0.6), aflow: u > 1.3 ? 1 : 0 });
  s += inset(220, 180, 70, G(0, -6, 0.95, brainS(t, 0.6 + 0.4 * Math.sin(t * 6))), u / 0.5);
  s += label(270, 520, 340, 860, "شريان", ART, (u - 1.4) / 0.7, 17) + label(212, 560, 170, 830, "عصب", "#b8862a", (u - 0.6) / 0.7, 17);
  return s;
});
// 4: الأوردة تتقفل والدم يتحبس
shot(4, camMove([360, 520, 1.15], [400, 540, 1.2]), function (u, d, t) {
  var vc = ease(u / 0.9), k = ease((u - 0.9) / 2.4);
  var s = SEC(t, { k: k, fill: 0.85 + 0.15 * k, vein: vc, art: 1, aflow: 0.6 });
  var vp = SPt(k, shLen(k) * 0.45, -shW(k) / 2 - 22);
  s += lockI(vp[0], vp[1], 1, (u - 0.6) / 0.6);
  s += label(SPt(k, 40, -shW(k) / 2 + 4)[0], SPt(k, 40, -shW(k) / 2 + 4)[1], 600, 300, "وريد", VEIN, (u - 0.3) / 0.7, 17);
  return s;
});
// 5: المشكلة: الشريان ضيق أو العصب متأذي (سكر، ضغط، بروستاتا)
shot(5, camMove([350, 500, 1.15], [350, 510, 1.18]), function (u, d, t) {
  var s = SEC(t, { k: 0, fill: 0.15, art: 0.12, aflow: 0.3, drip: 1, plaque: clamp((u - 0.3) / 0.6), nerve: 1, nerveCut: (u - 1.4) / 0.6, hlP: clamp((u - 4.4) / 0.6) * (0.7 + 0.3 * Math.sin(t * 6)) });
  s += G(560, 210, 0.9, card(-70, -50, 140, 130) + sugarI(0, 0, 1, (u - 2.6) / 0.6) + T("السكر", 0, 66, 24, INK, 900));
  s += G(560, 400, 0.9, card(-70, -50, 140, 130) + gaugeI(0, 0, 1, t, (u - 3.4) / 0.6, 0.9) + T("الضغط", 0, 66, 24, INK, 900));
  s += label(324, 576, 300, 860, "بروستاتا", ORANGE, (u - 4.4) / 0.7, 17);
  s += tag("مش كفاية", 420, 920, (u - 5.4) / 0.6, ORANGE, 22);
  return s;
});
// 6: الحبوب وبعدها الحقن
shot(6, camPush(320, 560, 1, 1.06), function (u, d, t) {
  var s = clinic(t) + person(110, MANY, 2.9, POSE.STAND, { who: "nw" }) + person(540, MANY, 2.9, POSE.REACH, { who: "fikri", coat: true, flip: true });
  var p1 = pop((u - 0.3) / 0.6), p2 = pop((u - 1.5) / 0.6);
  if (p1 > 0) s += G(320, 400, p1, card(-90, -90, 180, 180) + pillBottle(0, 0, 0.9));
  if (p2 > 0) s += G(320, 650, p2, card(-130, -70, 260, 140) + syringe(0, 0, 0.9, -12, 0.5 + 0.3 * Math.sin(t * 3)));
  s += crossMark(400, 330, 0.8, (u - 1.1) / 0.5) + crossMark(430, 600, 0.8, (u - 2.4) / 0.5);
  return s;
});
// 7: هنا بييجي دور الدعامة
shot(7, camPush(320, 540, 1, 1.08), function (u, d, t) {
  var y = lerp(-300, 560, ease(u / 1.2));
  return paper() + '<circle cx="320" cy="' + f(y) + '" r="' + f(300 + 10 * Math.sin(t * 4)) + '" fill="url(#glowW)"/>' + infSet(300, y, 1.05, t, { inf: 0.4 }) + sparkle(320, y, t, clamp((u - 1.1) / 0.5), 7, 220) + tag("الدعامة", 320, 150, (u - 1.4) / 0.6, OLIVE, 34);
});
// 8: النوع المرن: سيليكون جواه سلك
shot(8, camPush(320, 560, 1, 1.08), function (u, d, t) {
  var s = paper() + tag("مرنة", 320, 120, (u - 0.6) / 0.6, OLIVE, 32);
  s += malRod(120, 380 + 6 * Math.sin(t * 2), 1.7, 0, 0) + malRod(120, 520 + 6 * Math.sin(t * 2 + 1), 1.7, 0, 0);
  s += label(360, 380, 420, 270, "سيليكون", BLUE, (u - 1.4) / 0.7, 18);
  s += inset(320, 820, 130, G(0, 0, 1, circle(0, 0, 100, SILD, true, 3) + circle(0, 0, 28, WIRE, false, 2.4) + '<path d="M-60 -40 q30 30 0 60 q-30 30 0 60" stroke="#fff" stroke-width="2" fill="none" opacity=".3"/>'), (u - 2.4) / 0.7);
  s += label(320, 820, 520, 660, "سلك معدن", ORANGE, (u - 3.0) / 0.7, 18);
  return s;
});
// 9: بتثنيه لتحت وترفعه بإيدك
shot(9, camMove([380, 580, 1.2], [400, 560, 1.2]), function (u, d, t) {
  var up = ease((u - d * 0.45) / 0.9), k = 0.02 + 0.98 * up;
  var s = SEC(t, { k: k, sponge: 0, pro: "mal", cyl: 1 });
  var tp = SPt(k, shLen(k) + 30, 0);
  s += hand(tp[0] + 10, tp[1] + 40, 0.55, -20 + 30 * up);
  s += tag("لتحت", 560, 900, u / 0.5 * (up < 0.5 ? 1 : 0), BLUE, 24) + tag("لفوق", 560, 360, (u - d * 0.5) / 0.5, ORANGE, 24);
  return s;
});
// 10: الهيدروليكي: تلت حتت
shot(10, camPush(320, 560, 1, 1.06), function (u, d, t) {
  var ex = ease(u / 1.0), s = paper() + infSet(250, 560, 1.15, t, { ex: ex, inf: 0.5 });
  s += callout("١", 160, 230, (u - 0.8) / 0.5) + callout("٢", 470, 280, (u - 1.4) / 0.5) + callout("٣", 470, 760, (u - 2.0) / 0.5);
  s += T("أسطوانتين", 160, 200, 26, INK, 900).replace("<text", '<text opacity="' + f(clamp((u - 0.9) / 0.4)) + '"') + T("خزان", 470, 250, 26, INK, 900).replace("<text", '<text opacity="' + f(clamp((u - 1.5) / 0.4)) + '"') + T("مضخة", 470, 830, 26, INK, 900).replace("<text", '<text opacity="' + f(clamp((u - 2.1) / 0.4)) + '"');
  return s;
});
// 11: الأسطوانتين مكان الإسفنج
shot(11, camMove([400, 620, 1.2], [430, 660, 1.4]), function (u, d, t) {
  var sp = 1 - ease((u - 0.3) / 1.0), sl = ease((u - 1.0) / 1.4);
  var s = SEC(t, { k: 0, sponge: sp, ghost: 1 - sp, pro: "inf", cyl: clamp((u - 0.9) / 0.3), slide: sl, infl: 0 });
  s += label(SPt(0, 70, -6)[0], SPt(0, 70, -6)[1], 600, 900, "أسطوانة", FLUD, (u - 2.4) / 0.7, 17);
  return s;
});
// 12: الخزان جنب المثانة
shot(12, camMove([380, 520, 1.2], [400, 490, 1.35]), function (u, d, t) {
  var s = SEC(t, { k: 0, sponge: 0, pro: "inf", cyl: 1, infl: 0, res: (u - 0.4) / 0.6, resV: 1, hlB: clamp((u - 3.6) / 0.5) * (0.6 + 0.4 * Math.sin(t * 5)) });
  s += label(RV[0] + 18, RV[1] - 18, 560, 350, "خزان", FLUD, (u - 1.0) / 0.7, 17) + tag("٨٠ ملّي", 530, 250, (u - 1.8) / 0.6, BLUE, 22);
  s += label(340, 420, 370, 300, "المثانة", "#b8862a", (u - 3.6) / 0.7, 17);
  return s;
});
// 13: المضخة في الصفن، قد حباية العنب
shot(13, camMove([420, 740, 1.4], [420, 760, 1.55]), function (u, d, t) {
  var s = SEC(t, { k: 0, sponge: 0, pro: "inf", cyl: 1, infl: 0, res: 1, resV: 1, pump: (u - 0.2) / 0.5, tubes: ease((u - 0.6) / 1.0) });
  s += inset(290, 900, 70, grape(0, 14, 0.8), (u - 0.8) / 0.5) + label(PM[0] + 12, PM[1], 600, 900, "مضخة", FLUD, (u - 0.4) / 0.6, 16);
  return s;
});
// 14: الضغط على المضخة: المحلول يروح للأسطوانتين
shot(14, camMove([380, 540, 1.15], [395, 540, 1.16]), function (u, d, t) {
  var g = ease((u - 0.6) / (d - 1.0)), pr = u > 0.4 && g < 1 ? Math.abs(Math.sin(t * 6)) : 0;
  var s = SEC(t, { k: g, sponge: 0, pro: "inf", cyl: 1, infl: g, res: 1, resV: 1 - 0.75 * g, pump: 1, tubes: 1, flow: g > 0 && g < 1 ? 1 : 0, press: pr });
  s += hand(PM[0] + 14 + 78 * 0.55 + 14 * (1 - pr), PM[1], 0.55, -90);
  s += tag("اضغط", 560, 920, (u - 0.4) / 0.5, ORANGE, 22);
  return s;
});
// 15: الزرار: المحلول يرجع للخزان
shot(15, camMove([395, 540, 1.16], [380, 540, 1.15]), function (u, d, t) {
  var g = 1 - ease((u - 1.0) / (d - 1.4)), bt = u > 0.6 && u < 1.3 ? 1 : 0;
  var s = SEC(t, { k: g, sponge: 0, pro: "inf", cyl: 1, infl: g, res: 1, resV: 1 - 0.75 * g, pump: 1, tubes: 1, flow: g < 1 && g > 0 ? -1 : 0, btn: bt });
  s += hand(PM[0] + 30, PM[1] - 30 - 78 * 0.5 - 8 * (1 - bt), 0.5, 180);
  s += tag("زرار", 560, 920, (u - 0.6) / 0.5, ORANGE, 22) + arrow(250, 250, RV[0] - 40, RV[1] - 20, FLUD, 4, clamp((u - 1.4) / 0.6));
  return s;
});
// 16: العملية ساعة، فتحة صغيرة، ومن برة مش باين
shot(16, camPush(320, 540, 1, 1.05), function (u, d, t) {
  var s = clinic(t) + G(150, 390, 1, card(-110, -110, 220, 220) + wallClock(0, -10, 80, t, 3) + T("ساعة", 0, 96, 24, INK, 900));
  var cut = clamp((u - 1.4) / 0.8);
  s += inset(470, 390, 120, R(-130, -130, 260, 260, SKINB, 0) + '<rect x="-130" y="-130" width="260" height="260" fill="url(#hatch)" opacity=".3"/>' + line(-30, 0, lerp(-30, 30, cut), 0, "#a03a30", 4) + (cut >= 1 ? [-20, 0, 20].map(function (x) { return line(x, -10, x, 10, INK, 2.4); }).join("") : "") + T("٣ سم", 0, 60, 24, INK, 900), (u - 1.0) / 0.6);
  s += person(320, MANY + 40, 2.5, POSE.SMILE, { who: "nw" }) + check(420, 700, (u - 3.0) / 0.6);
  return s;
});
// 17: الإحساس والتبول زي ما هما
shot(17, camPush(320, 560, 1, 1.06), function (u, d, t) {
  var s = paper();
  s += G(170, 450, 1, card(-120, -130, 240, 260) + '<path d="M-40 60 C-30 0 -60 -30 -40 -70 M-40 -10 C-10 -20 10 -50 30 -60 M-40 20 C0 30 30 10 50 20" stroke="' + INK + '" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-40 60 C-30 0 -60 -30 -40 -70 M-40 -10 C-10 -20 10 -50 30 -60 M-40 20 C0 30 30 10 50 20" stroke="' + NERV + '" stroke-width="5" fill="none" stroke-linecap="round"/>' + circle(30, -60, 8 + 2 * Math.sin(t * 6), "#fff3b0", false, 2) + circle(50, 20, 8 + 2 * Math.sin(t * 6 + 1), "#fff3b0", false, 2));
  s += T("الإحساس", 170, 640, 30, INK, 900) + check(250, 340, (u - 0.8) / 0.5);
  s += G(470, 450, 1, card(-120, -130, 240, 260) + dropS(0, 10 + 4 * Math.sin(t * 3), 2.2, "#f1d98a"));
  s += T("التبول", 470, 640, 30, INK, 900) + check(550, 340, (u - 1.4) / 0.5);
  return s;
});
// 18: تحذير: الإسفنج اتشال، فالانتصاب الطبيعي مش بيرجع
shot(18, camMove([380, 580, 1.2], [410, 620, 1.3]), function (u, d, t) {
  var s = SEC(t, { k: 0, sponge: clamp(1 - u / 0.6) * 0, ghost: 1, pro: "inf", cyl: 1, infl: 0, res: 1, resV: 1, pump: 1, tubes: 1 });
  s += warnSign(250, 520, 1.6, t) + crossMark(SPt(0, 70, -6)[0] - 60, SPt(0, 70, -6)[1], 0.7, (u - 2.0) / 0.5);
  s += tag("مش بيرجع", 300, 880, (u - 3.0) / 0.6, ORANGE, 24);
  return s;
});
// 19: أكتر من ٩٠٪ راضيين
shot(19, camPush(320, 560, 1, 1.05), function (u, d, t) {
  var s = paper(), n = counter(u, 0.3, 2.2, 0, 90);
  for (var i = 0; i < 10; i++) { var x = 120 + (i % 5) * 100, y = 620 + Math.floor(i / 5) * 120, k = pop((u - 0.3 - i * 0.12) / 0.4); if (k > 0) s += face(x, y, 1.3 * k, i < 9, i < 9 ? "#cfe0a8" : "#e9e2d0"); }
  s += T(ar(n) + "٪", 320, 420, 120, OLIVE, 900) + T("راضيين", 320, 500, 34, INK, 800);
  return s;
});
// 20: أكتر من ٧٠٪ شغالة بعد ١٠ سنين
shot(20, camPush(320, 560, 1, 1.05), function (u, d, t) {
  var yr = Math.min(10, 1 + Math.floor(clamp(u / 1.8) * 10)), s = paper();
  s += calPage(320, 300, ar(yr), 1) + T("سنين", 320, 430, 30, INK, 800);
  var v = 0.7 * ease((u - 1.4) / 1.2);
  s += gauge(320, 760, 170, v, t) + T(ar(Math.round(v * 100)) + "٪", 320, 850, 56, OLIVE, 900) + T("لسه شغالة", 320, 910, 28, INK, 800);
  return s;
});
// 21: ١٩٣٦: جراح روسي وغضروف من الضلع
shot(21, camPush(320, 560, 1, 1.06), function (u, d, t) {
  var s = paper() + R(-600, -600, 1840, 2200, SEPB, 0) + '<rect x="-600" y="-600" width="1840" height="2200" fill="url(#hatch)" opacity=".25"/>';
  s += tag("١٩٣٦", 320, 150, (u - 0.3) / 0.6, "#7a4a2a", 40) + tag("جراح روسي", 320, 250, (u - 1.0) / 0.6, INK, 24);
  var tk = ease((u - 3.4) / 1.4);
  s += ribs(250, 480, 1.1, t, u > 2.4, tk > 0);
  if (tk > 0) s += cartPiece(lerp(250 + 74 * 1.1 / 2 + 30, 480, tk), lerp(480 + (-130 + 4 * 42 + 6) * 1.1, 820, tk), lerp(0.4, 1, tk), 0, 0);
  s += label(372, 670, 520, 560, "غضروف", OLIVE, (u - 2.6) / 0.7, 18);
  return s;
});
// 22: الغضروف بيتعوج ويتمص… لحد الهيدروليكية ١٩٧٣
shot(22, camPush(320, 560, 1, 1.04), function (u, d, t) {
  var h = d * 0.5, s = paper();
  if (u < h + 0.4) { var bd = ease(u / 2.2), fd = ease((u - 2.0) / 1.6); s += op(1 - clamp((u - h) / 0.4), R(-600, -600, 1840, 2200, SEPB, 0) + cartPiece(320, 500, 1.6, bd, fd) + dots(t, 160, 420, 320, 200, 18 * clamp(u - 1.6), "#9fc9bd", 30) + tag("بيتعوج", 320, 260, (u - 0.8) / 0.5, ORANGE, 28)); }
  var k2 = clamp((u - h) / 0.8);
  if (k2 > 0) s += op(k2, '<circle cx="320" cy="560" r="300" fill="url(#glowW)"/>' + infSet(300, 600, 1.0, t, { inf: 0.6 }) + sparkle(320, 560, t, 1, 7, 230) + tag("١٩٧٣", 320, 160, (u - h - 0.4) / 0.6, OLIVE, 40));
  return s;
});
