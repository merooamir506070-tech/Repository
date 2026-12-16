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
