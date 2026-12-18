// إزاي النمل مش بيتوه: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسومات مشتركة: خريطة الأرض من فوق ground() (العش، الأكل، طريق الريحة)، والصحرا من الجنب desert()، وخريطة الصحرا من فوق dmap()،
// والنملة من فوق antTop() ومن الجنب antSide()، ودايرة نمل الجيش mill().
var FY = 930, MS = 2.6;
var ANTC = "#4a3326", ANTD = "#33231a", DESC = "#c7772f", DESD = "#9c5a22", PHER = "#6fa53a", PHERL = "#b9dc8a";
var SOIL = "#e4d3ad", SOILD = "#cdb98f", SAND = "#ecd29a", SANDD = "#d9b46e", SKYC = "#dfe9ec", GRASS = "#7d9a4a", LEAF = "#8fae55";
var WALLC = "#efe3c8", TILE = "#e6dcc4", COUNTER = "#b98a5a", COUNTERD = "#93683f", SUGAR = "#fbfaf2";

// منحنى ناعم: بيرجع نقط كتير على Catmull-Rom
function clipC(cx, cy, r, inner) { var id = "cc" + (++CLIPN); return '<clipPath id="' + id + '"><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(Math.max(0.1, r)) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function partPts(P, p) { p = clamp(p); if (p <= 0) return [P[0], P[0]]; var L = [0], i; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); var tg = p * L[L.length - 1], out = [P[0]]; for (i = 1; i < P.length; i++) { if (L[i] < tg) out.push(P[i]); else { out.push(along(P, p)); break; } } return out; }
function curve(P, n) {
  var out = []; n = n || 14;
  for (var i = 0; i < P.length - 1; i++) {
    var p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
    for (var k = 0; k < n; k++) { var s = k / n, s2 = s * s, s3 = s2 * s;
      out.push([0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * s + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * s2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * s3),
                0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * s + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * s2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * s3)]); }
  }
  out.push(P[P.length - 1]); return out;
}
function plen(P) { var L = 0; for (var i = 1; i < P.length; i++) L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return L; }
function angAt(P, p) { var a = along(P, Math.max(0, p - 0.004)), b = along(P, Math.min(1, p + 0.004)); return Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; }
function rev(P) { return P.slice().reverse(); }

// ══════════════ النملة من فوق (وشها ناحية +x) ══════════════
// o: {col, leg (طول الرجل: 1 عادي)، stop (واقفة)، glowL/glowR (القرن الشمال/اليمين بينور)، dot (طرف البطن بيلمس)، crumb، dead، sp}
function antTop(x, y, s, ang, t, o) {
  o = o || {}; var c = o.col || ANTC, cd = o.col ? DESD : ANTD, L = o.leg || 1, g = "", ph = o.stop ? 0 : t * (o.sp || 14), sw = 1.4;
  // الرجلين: تلات أزواج، مشية تلاتية
  [[-4, 0], [3, 1], [10, 0]].forEach(function (b, i) {
    [-1, 1].forEach(function (sd) {
      var a = Math.sin(ph + (b[1] + (sd > 0 ? 1 : 0)) * Math.PI) * 6, fx = (i - 1) * 10 * L + a;
      var kx = b[0] + (i - 1) * 4 * L + a * 0.5, ky = sd * 14 * L, ex = b[0] + fx, ey = sd * 25 * L;
      g += '<path d="M' + b[0] + ' ' + sd * 4 + ' L' + f(kx) + ' ' + f(ky) + ' L' + f(ex) + ' ' + f(ey) + '" stroke="' + INK + '" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M' + b[0] + ' ' + sd * 4 + ' L' + f(kx) + ' ' + f(ky) + ' L' + f(ex) + ' ' + f(ey) + '" stroke="' + cd + '" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    });
  });
  // القرون (مكسورة زي الكوع)، بتتهز
  [-1, 1].forEach(function (sd) {
    var w = Math.sin(t * 9 + sd) * 3, gl = sd < 0 ? o.glowL : o.glowR;
    if (gl) g += op(gl * (0.6 + 0.4 * Math.sin(t * 8)), circle(46, sd * 8 + w, 12, "url(#glowO)", false, 0));
    g += '<path d="M26 ' + sd * 4 + ' L34 ' + f(sd * 14) + ' L' + f(47) + ' ' + f(sd * 7 + w) + '" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M26 ' + sd * 4 + ' L34 ' + f(sd * 14) + ' L47 ' + f(sd * 7 + w) + '" stroke="' + (gl ? ORANGE : cd) + '" stroke-width="1.4" fill="none" stroke-linecap="round"/>';
  });
  if (o.dot) g += op(o.dot, circle(-44, 0, 7, PHER, false, 1.2));
  g += E(-26, 0, 17, 12, c, sw) + '<path d="M-36 -4 q10 -6 20 0" stroke="#fff" stroke-width="1.6" fill="none" opacity=".35"/>';   // البطن
  g += circle(-8, 0, 3.4, c, false, sw) + E(3, 0, 10, 6, c, sw) + E(20, 0, 8.5, 8, c, sw);   // الوسط والراس
  g += '<path d="M27 -4 q6 2 5 6 M27 4 q6 -2 5 -6" stroke="' + INK + '" stroke-width="1.6" fill="none"/>';   // الفكوك
  g += circle(22, -5, 1.8, "#fff", false, 0) + circle(22, 5, 1.8, "#fff", false, 0);
  if (o.crumb) g += R(30, -6, 12, 12, SUGAR, 1.6, 2);
  var tr = 'translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(ang) + ') scale(' + f(s) + ')';
  return '<g transform="' + tr + '"' + (o.dead ? ' opacity=".55"' : "") + '>' + g + '</g>';
}
function antOn(P, p, s, t, o, back) { var q = along(P, p), a = angAt(P, p) + (back ? 180 : 0); return antTop(q[0], q[1], s, a, t, o); }

// ══════════════ النملة من الجنب (وشها ناحية +x، رجليها على y = 0) ══════════════
// o: {col, leg, dip (0..1 طرف البطن نازل يلمس الأرض)، look (0..1 بتبص لفوق)، crumb، stop، sniff، drop (نقطة فيرومون)}
function antSide(x, y, s, t, o) {
  o = o || {}; var c = o.col || ANTC, cd = o.col ? DESD : ANTD, L = o.leg || 1, H = 26 * L, g = "", ph = o.stop ? 0 : t * (o.sp || 10);
  var bob = o.stop ? 0 : Math.abs(Math.sin(ph)) * 1.5, by = -H - bob;
  // رجلين ورا (أغمق) وقدام
  var legs = function (far) {
    var s2 = ""; [-16, 2, 18].forEach(function (lx, i) {
      var a = Math.sin(ph + i * 2.1 + (far ? Math.PI : 0)) * 8, lift = Math.max(0, Math.cos(ph + i * 2.1 + (far ? Math.PI : 0))) * 4;
      var hx = lx, hy = by + 6, fx = lx + (i - 1) * 16 * L + a, fy = -lift, kx = (hx + fx) / 2 + (i === 0 ? -10 : 10) * L, ky = by - 8 * L;
      var d = 'M' + f(hx) + ' ' + f(hy) + ' L' + f(kx) + ' ' + f(ky) + ' L' + f(fx) + ' ' + f(fy);
      s2 += '<path d="' + d + '" stroke="' + INK + '" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + (far ? cd : c) + '" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    }); return s2;
  };
  g += legs(true);
  // البطن (بتلف لتحت مع dip)
  var dip = o.dip || 0, gr = lerp(-8, 38, dip);
  g += '<g transform="translate(-26 ' + f(by - 2) + ') rotate(' + f(gr) + ')">' + E(-26, 0, 30, 20, c, 2) + '<path d="M-44 -8 q16 -10 32 0" stroke="#fff" stroke-width="2.2" fill="none" opacity=".35"/>' + '<path d="M-38 6 q12 6 26 2 M-46 -2 q14 6 30 2" stroke="' + cd + '" stroke-width="1.6" fill="none"/>' + '</g>';
  if (o.drop) { var tip = [-26 + Math.cos((180 + gr) * Math.PI / 180) * 56, by - 2 + Math.sin((180 + gr) * Math.PI / 180) * 56]; g += op(o.drop, circle(tip[0], Math.min(-2, tip[1] + 6), 6, PHER, false, 1.4)); }
  g += circle(-8, by - 4, 5, c, false, 2);   // الوسط الرفيع
  g += shape('M-6 ' + f(by - 2) + ' C-4 ' + f(by - 16) + ' 18 ' + f(by - 20) + ' 28 ' + f(by - 10) + ' C30 ' + f(by - 2) + ' 14 ' + f(by + 6) + ' -6 ' + f(by - 2) + ' Z', c, false, 2);   // الصدر
  // الراس
  var la = (o.look || 0) * -35, hx = 40, hy = by - 12;
  var head = E(0, 0, 15, 13, c, 2) + E(4, -3, 5, 4, "#1d1612", 1) + circle(5, -4, 1.5, "#fff", false, 0) + '<path d="M12 6 q10 2 12 10 q-8 -2 -14 -4" fill="' + cd + '" stroke="' + INK + '" stroke-width="1.6"/>';
  var sn = o.sniff ? Math.sin(t * 10) * 6 : Math.sin(t * 4) * 3;
  var an = 'M2 -12 L-2 -38 L' + f(26 + sn) + ' ' + f(-30 + sn * 0.5);
  head += '<path d="' + an + '" stroke="' + INK + '" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + an + '" stroke="' + (o.antC || cd) + '" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  if (o.crumb) head += R(16, 8, 16, 14, SUGAR, 1.8, 3);
  g += '<g transform="translate(' + hx + ' ' + f(hy) + ') rotate(' + f(la) + ')">' + head + '</g>';
  g += legs(false);
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}

// ══════════════ خريطة الأرض من فوق (المشتركة: سطور 2، 5–11، 19) ══════════════
var NEST = [150, 850], FOOD = [495, 255];
var P_FN = curve([[495, 280], [450, 380], [370, 470], [320, 560], [250, 660], [200, 760], [160, 835]]);   // من الأكل للعش
var P_LONG = curve([[495, 280], [600, 420], [590, 640], [470, 800], [300, 900], [175, 862]]);   // اللفة الطويلة
var P_DEAD = curve([[320, 560], [400, 610], [470, 680], [520, 720]]);   // فرع لأكل خلص
var P_LOOP = curve([[160, 835], [220, 700], [330, 590], [450, 600], [470, 700], [380, 760], [300, 700], [330, 600], [450, 600]]);
function soil() {
  var g = R(-600, -600, 1840, 2400, SOIL, 0) + '<rect x="-600" y="-600" width="1840" height="2400" fill="url(#hatch)" opacity=".35"/>';
  for (var i = 0; i < 70; i++) { var x = -80 + hash(i) * 800, y = -100 + hash(i + 99) * 1250, r = 3 + hash(i + 7) * 9; g += E(x, y, r * 1.3, r, i % 3 ? "#d6c39b" : "#c9b48a", 1.2); }
  return g;
}
function tuft(x, y, s, t) { var g = ""; for (var i = 0; i < 6; i++) { var a = -60 + i * 24 + Math.sin(t * 2 + i) * 4, d = dir(a - 90), L = 30 + (i % 2) * 12; g += '<path d="M0 0 Q' + f(d[0] * L * 0.5 + 4) + ' ' + f(d[1] * L * 0.5) + ' ' + f(d[0] * L) + ' ' + f(d[1] * L) + '" stroke="' + INK + '" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M0 0 Q' + f(d[0] * L * 0.5 + 4) + ' ' + f(d[1] * L * 0.5) + ' ' + f(d[0] * L) + ' ' + f(d[1] * L) + '" stroke="' + GRASS + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>'; } return G(x, y, s, g); }
function leafTop(x, y, s, rot) { return G(x, y, s, shape("M-50 0 C-30 -30 30 -34 56 0 C30 34 -30 30 -50 0 Z", LEAF, true, 2.2) + line(-50, 0, 56, 0, "#5f7a36", 2) + line(-10, 0, 10, -16, "#5f7a36", 1.4) + line(10, 0, 30, -14, "#5f7a36", 1.4) + line(-10, 0, 10, 16, "#5f7a36", 1.4), rot); }
function nestTop(x, y, t) { var g = ""; g += E(x, y, 72, 60, "#cdb68b", 2.4) + '<ellipse cx="' + x + '" cy="' + y + '" rx="72" ry="60" fill="url(#hatch)"/>'; for (var i = 0; i < 14; i++) { var a = i / 14 * 6.283; g += circle(x + Math.cos(a) * 52, y + Math.sin(a) * 42, 5, "#bda57a", false, 1); } return g + E(x, y, 26, 21, "#2c211a", 2.4); }
function sugarPile(x, y, k) { var g = ""; for (var i = 0; i < 9; i++) { var a = hash(i + 3) * 6.283, r = hash(i + 5) * 38; g += G(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8, 1, R(-11, -11, 22, 22, SUGAR, 1.8, 3), hash(i) * 40); } return op(k == null ? 1 : k, g); }
function trail(P, p, k, t, w, col) {
  if (k <= 0 || p <= 0) return ""; var pp = partPts(P, p), L = plen(pp), n = Math.max(1, Math.floor(L / 20)), g = "";
  g += '<path d="' + poly(pp) + '" stroke="' + (col || PHERL) + '" stroke-width="' + f((w || 1) * 16) + '" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="' + f(0.45 * k) + '"/>';
  for (var i = 0; i <= n; i++) { var q = along(pp, i / n); g += op(k * (0.7 + 0.3 * Math.sin(t * 4 + i)), circle(q[0], q[1], 4.2 * Math.min(1.8, w || 1), col || PHER, false, 1)); }
  return g;
}
function scentWisps(x, y, t, k, col) { var g = ""; if (k <= 0) return ""; for (var i = 0; i < 3; i++) { var p = (t * 0.6 + i / 3) % 1; g += op(k * Math.sin(p * Math.PI), '<path d="M' + f(x + (i - 1) * 10) + ' ' + f(y - p * 50) + ' q8 -8 0 -16 q-8 -8 0 -16" stroke="' + (col || PHER) + '" stroke-width="3" fill="none" stroke-linecap="round"/>'); } return g; }
function ground(t, o) {
  o = o || {}; var g = soil();
  g += leafTop(110, 330, 1.1, 20) + leafTop(560, 930, 0.9, -30) + tuft(70, 560, 1, t) + tuft(600, 160, 0.9, t) + tuft(420, 980, 1, t) + tuft(260, 140, 0.8, t);
  g += E(330, 360, 40, 28, "#bfb4a0", 2.4) + '<ellipse cx="330" cy="360" rx="40" ry="28" fill="url(#hatch)"/>';   // حجر
  g += nestTop(NEST[0], NEST[1], t);
  if (!o.noFood) g += sugarPile(FOOD[0], FOOD[1], o.food == null ? 1 : o.food);
  return g;
}

// ══════════════ المطبخ (السطر 0) ══════════════
var CT = 700;   // سطح الرخامة
function kitchen(t) {
  var g = R(-600, -600, 1840, 2400, WALLC, 0);
  for (var y = 80; y < CT; y += 70) for (var x = -40; x < 700; x += 70) g += R(x + ((y / 70) % 2) * 35, y, 70, 70, TILE, 1.2);
  g += R(-600, CT, 1840, 50, COUNTER, 2.6) + R(-600, CT + 50, 1840, 600, "#c9b493", 2.6) + '<rect x="-600" y="' + (CT + 50) + '" width="1840" height="600" fill="url(#hatch)"/>';
  for (var x2 = -40; x2 < 700; x2 += 170) g += R(x2 + 10, CT + 80, 150, 240, "#d8c6a4", 2.2, 6) + circle(x2 + 130, CT + 200, 6, INK, false, 0);
  g += '<path d="M600 ' + (CT - 4) + ' L612 ' + (CT - 40) + ' L604 ' + (CT - 70) + ' L618 ' + (CT - 110) + '" stroke="' + INK + '" stroke-width="3" fill="none"/>';   // شق في الحيطة
  // سكرية مفتوحة
  g += '<g transform="translate(150 0)">'; g += shape("M150 " + CT + " L136 " + (CT - 90) + " L264 " + (CT - 90) + " L250 " + CT + " Z", "#f3f0ea", false, 2.6) + R(130, CT - 100, 140, 14, "#e2ddd2", 2.4, 6) + T("سكر", 200, CT - 40, 26, BLUE, 800);
  for (var i = 0; i < 6; i++) g += R(276 + i * 14, CT - 10 - (i % 2) * 6, 9, 9, SUGAR, 1.4, 2);
  g += '</g>';
  return g;
}

// ══════════════ الصحرا من الجنب (سطور 12–16، 18) ══════════════
var DG = 780, DNEST = 200;
function desert(t, o) {
  o = o || {}; var g = R(-600, -600, 1840, 2400, SKYC, 0);
  if (o.pol) { var sx = 500, sy = 200; for (var r = 120; r < 900; r += 70) for (var a = 0; a < 6.283; a += 0.35 + 20 / r) { var x = sx + Math.cos(a) * r, y = sy + Math.sin(a) * r * 0.8; if (y > DG - 20) continue; var tg = a + Math.PI / 2, d = [Math.cos(tg) * 10, Math.sin(tg) * 8]; g += op(o.pol * (0.5 + 0.3 * Math.sin(t * 3 + r * 0.02)), line(x - d[0], y - d[1], x + d[0], y + d[1], "#8a6fc0", 4)); } }
  var sun = o.sunPos || [500, 200];
  g += op(1 - (o.cloud || 0) * 0.6, sunS(sun[0], sun[1], 60, t));
  if (o.cloud) { var cx = lerp(800, sun[0], ease(o.cloud)); g += G(cx, sun[1] + 10, 1.1, E(0, 0, 90, 44, "#fff", 2.6) + E(-60, 14, 50, 30, "#fff", 2.6) + E(60, 16, 54, 30, "#fff", 2.6) + E(0, 26, 96, 20, "#fff", 0)); }
  g += '<path d="M-600 ' + (DG - 120) + ' Q-100 ' + (DG - 260) + ' 250 ' + (DG - 150) + ' Q520 ' + (DG - 60) + ' 800 ' + (DG - 200) + ' L1240 ' + (DG - 120) + ' L1240 1800 L-600 1800 Z" fill="#f0dca9" stroke="' + INK + '" stroke-width="2.4"/>';
  g += '<path d="M-600 ' + DG + ' Q-200 ' + (DG - 30) + ' 320 ' + DG + ' T1240 ' + DG + ' L1240 1800 L-600 1800 Z" fill="' + SAND + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M-600 ' + DG + ' Q-200 ' + (DG - 30) + ' 320 ' + DG + ' T1240 ' + DG + ' L1240 1800 L-600 1800 Z" fill="url(#hatch)" opacity=".6"/>';
  for (var i = 0; i < 18; i++) g += '<path d="M' + f(-40 + hash(i) * 720) + ' ' + f(DG + 40 + hash(i + 4) * 240) + ' q20 -8 40 0" stroke="' + SANDD + '" stroke-width="2.2" fill="none"/>';
  if (o.heat) for (var j = 0; j < 5; j++) g += op(o.heat * 0.7, '<path d="M' + (80 + j * 120) + ' ' + f(DG - 30 - ((t * 40 + j * 30) % 120)) + ' q10 -12 0 -24 q-10 -12 0 -24" stroke="' + ORANGE + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>');
  if (o.nest !== 0) g += E(DNEST, DG + 2, 50, 12, "#2c211a", 2.2) + '<path d="M' + (DNEST - 90) + ' ' + (DG + 4) + ' Q' + DNEST + ' ' + (DG - 30) + ' ' + (DNEST + 90) + ' ' + (DG + 4) + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  if (o.marks) { g += rock(DNEST - 120, DG, 1.1) + rock(DNEST + 150, DG, 0.8) + cactus(DNEST + 60, DG, 0.9, t) + shrub(DNEST - 60, DG, 1, t); }
  return g;
}
function rock(x, y, s) { return G(x, y, s, shape("M-50 0 C-56 -30 -30 -54 0 -52 C30 -56 52 -30 48 0 Z", "#b9ab95", true, 2.4) + '<path d="M-20 -40 q10 6 6 20" stroke="' + INK + '" stroke-width="1.6" fill="none"/>'); }
function cactus(x, y, s, t) { return G(x, y, s, shape("M-12 0 L-12 -110 C-12 -126 12 -126 12 -110 L12 0 Z", "#7f9c5a", true, 2.4) + shape("M12 -60 L30 -60 L30 -86 C30 -96 44 -96 44 -86 L44 -54 C44 -48 40 -46 34 -46 L12 -46 Z", "#7f9c5a", false, 2.2) + shape("M-12 -40 L-30 -40 L-30 -70 C-30 -80 -44 -80 -44 -70 L-44 -34 C-44 -28 -40 -26 -34 -26 L-12 -26 Z", "#7f9c5a", false, 2.2)); }
function shrub(x, y, s, t) { var g = ""; for (var i = 0; i < 7; i++) { var a = -150 + i * 20 + Math.sin(t * 2 + i) * 3, d = dir(a); g += line(0, 0, d[0] * 50, d[1] * 50, "#8a6a3a", 3) + circle(d[0] * 50, d[1] * 50, 7, "#a7b06a", false, 1.4); } return G(x, y, s, g); }

// خريطة الصحرا من فوق (السطر 17)
var DN2 = [160, 860], DFOOD = [470, 300];
var P_OUT = curve([[160, 860], [230, 780], [170, 690], [260, 640], [330, 700], [400, 610], [320, 520], [250, 470], [300, 380], [400, 420], [460, 360], [470, 300]], 10);
function dmap(t) {
  var g = R(-600, -600, 1840, 2400, SAND, 0) + '<rect x="-600" y="-600" width="1840" height="2400" fill="url(#hatch)" opacity=".5"/>';
  for (var i = 0; i < 30; i++) g += '<path d="M' + f(-60 + hash(i) * 760) + ' ' + f(-60 + hash(i + 50) * 1160) + ' q24 -10 48 0 t48 0" stroke="' + SANDD + '" stroke-width="2.2" fill="none"/>';
  g += E(DN2[0], DN2[1], 34, 28, "#2c211a", 2.4) + '<ellipse cx="' + DN2[0] + '" cy="' + DN2[1] + '" rx="58" ry="48" fill="none" stroke="' + INK + '" stroke-width="1.6" stroke-dasharray="5 6"/>';
  g += G(DFOOD[0], DFOOD[1], 1, E(0, 0, 18, 9, "#6b5a45", 2) + line(-14, -4, -26, -16, INK, 2) + line(-6, -6, -10, -20, INK, 2) + line(6, 6, 12, 20, INK, 2) + line(-14, 4, -26, 16, INK, 2), 30);   // حشرة ميتة = أكل
  return g;
}

// ══════════════ الغابة ودايرة نمل الجيش (سطور 20–22) ══════════════
function jungle(t) {
  var g = R(-600, -600, 1840, 2400, "#cfe0c4", 0);
  for (var i = 0; i < 6; i++) { var x = -40 + i * 140 + (i % 2) * 30; g += R(x, -100, 46 + (i % 3) * 14, 900, i % 2 ? "#8a6a48" : "#7a5a3c", 2.4) + '<rect x="' + x + '" y="-100" width="' + (46 + (i % 3) * 14) + '" height="900" fill="url(#hatch)"/>'; }
  for (var j = 0; j < 14; j++) { var lx = hash(j) * 700 - 30, ly = 40 + hash(j + 9) * 260; g += G(lx, ly, 1.2, leafTop(0, 0, 1, Math.sin(t + j) * 6 + j * 30)); }
  for (var k = 0; k < 4; k++) g += '<path d="M' + (60 + k * 160) + ' -100 q' + f(20 + Math.sin(t + k) * 10) + ' 200 0 ' + (380 + k * 30) + '" stroke="#5f7a36" stroke-width="5" fill="none"/>';
  g += R(-600, 640, 1840, 1200, "#a88b62", 2.6) + '<rect x="-600" y="640" width="1840" height="1200" fill="url(#hatch)" opacity=".6"/>';
  for (var m = 0; m < 10; m++) g += leafTop(hash(m + 30) * 680 - 20, 700 + hash(m + 40) * 320, 0.6, hash(m) * 180);
  return g;
}
// دايرة نمل بتلف: n نملة على قطع ناقص، slow (0..1 بتبطّأ)، dead (0..1 نسبة اللي وقعوا)
function mill(cx, cy, rx, ry, n, t, o) {
  o = o || {}; var g = "", sp = o.sp == null ? 0.07 : o.sp, ph = o.ph == null ? t * sp : o.ph;
  if (o.scent) g += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="' + PHERL + '" stroke-width="' + f(14 * (o.s || 1)) + '" opacity="' + f(0.55 * o.scent) + '"/>';
  for (var i = 0; i < n; i++) {
    var a = (i / n + ph) * 6.283, x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry, ang = Math.atan2(Math.cos(a) * ry, -Math.sin(a) * rx) * 180 / Math.PI, dd = o.dead && hash(i + 3) < o.dead;
    if (dd) g += antTop(cx + Math.cos(a) * (rx + 26 * (o.s || 1)), cy + Math.sin(a) * (ry + 20 * (o.s || 1)), (o.s || 0.5) * 0.9, ang + 120, 0, { stop: 1, dead: 1, col: "#6d5a4c", leg: 0.8 });
    else g += antTop(x, y, o.s || 0.5, ang, t + i * 0.3, { col: o.col, sp: o.legSp || 14 });
  }
  return g;
}

// ══════════════ أدوات صغيرة ══════════════
function mapCard(x, y, k) { return pbub(x, y, k, card(-90, -70, 180, 140, "#f3ead2") + '<path d="M-70 -50 L-25 -40 L20 -54 L70 -44 L70 50 L20 40 L-25 54 L-70 44 Z" fill="#e8dcb8" stroke="' + INK + '" stroke-width="2"/><path d="M-25 -40 L-25 54 M20 -54 L20 40" stroke="' + INK + '" stroke-width="1.4"/><path d="M-56 30 C-30 0 0 20 40 -20" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="6 5" fill="none"/>' + T("✕", 44, -16, 22, ORANGE, 900)); }
function gpsCard(x, y, k, t) { return pbub(x, y, k, card(-70, -100, 140, 200, "#f3ead2") + R(-44, -84, 88, 168, "#2b2a2a", 2.4, 14) + R(-36, -70, 72, 132, "#e9f2ef", 1.6, 6) + '<path d="M0 -40 C-20 -40 -20 -14 0 10 C20 -14 20 -40 0 -40 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2"/>' + circle(0, -27, 6, "#fff", false, 1.4) + T("GPS", 0, 44, 22, INK, 900)); }
function stopwatch(x, y, r, t, k) { return pbub(x, y, k, circle(0, 0, r, "#f8f2e4", false, 3) + R(-8, -r - 16, 16, 12, INK, 0, 3) + line(0, 0, Math.cos(t * 2 - 1.57) * r * 0.75, Math.sin(t * 2 - 1.57) * r * 0.75, ORANGE, 4) + circle(0, 0, 5, INK, false, 0)); }
function molecule(x, y, s, t) { var g = "", P = []; for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283 + 0.52; P.push([Math.cos(a) * 30, Math.sin(a) * 30]); } g += '<path d="' + poly(P) + ' Z" fill="none" stroke="' + INK + '" stroke-width="3"/>' + line(P[0][0], P[0][1], 62, 30, INK, 3) + line(62, 30, 92, 12, INK, 3) + line(P[3][0], P[3][1], -60, -30, INK, 3); P.forEach(function (q) { g += circle(q[0], q[1], 6, PHER, false, 1.4); }); g += circle(92, 12, 8, ORANGE, false, 1.6) + circle(-60, -30, 8, BLUE, false, 1.6); return G(x, y, s, g, Math.sin(t) * 8); }
function counterBox(x, y, n, k, sz) { return numBox(ar(n), x, y, k, sz || 40); }
function frameSnap(x, y, w, h, k) { if (k <= 0) return ""; var e = ease(k), g = ""; [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (c) { var cx = x + c[0] * w / 2, cy = y + c[1] * h / 2; g += '<path d="M' + f(cx - c[0] * 0) + ' ' + f(cy - c[1] * 40) + ' L' + f(cx) + ' ' + f(cy) + ' L' + f(cx - c[0] * 40) + ' ' + f(cy) + '" stroke="' + ORANGE + '" stroke-width="6" fill="none" stroke-linecap="round"/>'; }); return op(e, g); }

// ══════════════════════════════ المشاهد ══════════════════════════════
// 0: المطبخ: صف نمل ماشي من شق الحيطة للسكر، وزيزو بيبص، والكاميرا بتقرب
var P_K = [[612, CT - 110], [606, CT - 60], [600, CT - 4], [520, CT - 4], [480, CT - 4], [440, CT - 4]];
shot(0, camMove([320, 560, 1.0], [360, 600, 1.3]), function (u, d, t) {
  var s = kitchen(t);
  s += person(150, 1010 - 90 * MS * 1.25, MS * 1.25, POSE.STAND, { who: "zizo" });
  for (var i = 0; i < 9; i++) { var p = ((t * 0.06 + i / 9) % 1), q = along(P_K, p), a = angAt(P_K, p); var back = i % 2; s += G(q[0], q[1], 1, antSide(0, 0, 0.22, t + i, { crumb: back }), a + (back ? 0 : 0)); }
  s += op(ease((u - 1.6) / 0.5), '<path d="M580 ' + (CT - 30) + ' C640 ' + (CT - 220) + ' 560 ' + (CT - 300) + ' 470 ' + (CT - 250) + '" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="7 6" fill="none"/>' + T("البيت", 540, CT - 160, 22, ORANGE, 800));
  s += qMark(540, CT - 330, (u - 2.6) / 0.4, t, 0.6);
  return s;
});
// 1: النملة من الجنب، وخريطة وGPS عليهم ✕
shot(1, camMove([320, 560, 1.05], [320, 540, 1.12]), function (u, d, t) {
  var s = paper() + R(-600, 760, 1840, 600, SOIL, 2.4) + antSide(320, 760, 2.4, t, { stop: 1, sniff: 1 });
  s += mapCard(170, 300, (u - 0.2) / 0.4) + crossMark(170, 300, 1.3, (u - 0.9) / 0.3);
  s += gpsCard(470, 300, (u - 0.8) / 0.4, t) + crossMark(470, 300, 1.3, (u - 1.4) / 0.3);
  return s;
});
// 2: الخريطة من فوق: النملة ماشية وبتسيب خط ريحة وراها زي القلم
shot(2, camMove([320, 560, 1.15], [320, 540, 1.0]), function (u, d, t) {
  var p = clamp(u / d * 1.05), s = ground(t, {}) + trail(rev(P_FN), p * 0.999, 1, t);
  s += antOn(rev(P_FN), Math.min(0.999, p), 1.3, t, { dot: 0.5 + 0.5 * Math.sin(t * 6) });
  s += tag("ريحة", 420, 640, (u - 1.0) / 0.4, OLIVE, 30);
  return s;
});
// 3: من الجنب: راجعة بالأكل، وطرف بطنها بيلمس الأرض كل شوية
shot(3, camMove([300, 600, 1.2], [320, 640, 1.45]), function (u, d, t) {
  var s = paper() + R(-600, 760, 1840, 600, SOIL, 2.4) + '<rect x="-600" y="760" width="1840" height="600" fill="url(#hatch)" opacity=".4"/>';
  var x = lerp(560, 140, u / d), dipk = Math.max(0, Math.sin(t * 3.2)), dk = Math.pow(dipk, 3);
  for (var i = 0; i < 12; i++) { var dx = x + 130 + i * 70; if (dx < 620) s += circle(dx, 762, 7, PHER, false, 1.4); }
  s += flip(x, antSide(x, 760, 2.0, t, { crumb: 1, dip: dk, drop: dk }));
  s += op(ease((u - 1.2) / 0.4), line(x + 106, 724, x + 110, 600, INK, 1.6) + circle(x + 106, 724, 4, OLIVE, false, 1.2)) + tag("طرف البطن", x + 110, 570, (u - 1.4) / 0.4, OLIVE, 24);
  return s;
});
// 4: زووم على طرف البطن: نقطة بتنزل، ودايرة تكبير فيها جزيء فيرومون
shot(4, camMove([380, 640, 1.9], [400, 600, 1.8]), function (u, d, t) {
  var s = paper() + R(-600, 760, 1840, 600, SOIL, 2.4), dk = ease(u / 1.0);
  for (var i = 0; i < 6; i++) s += circle(500 + i * 60, 762, 6, PHER, false, 1.4);
  s += flip(360, antSide(360, 760, 2.0, t, { crumb: 1, dip: dk, drop: dk, stop: 1 }));
  s += op(dk, scentWisps(468, 750, t, 1));
  s += inset(320, 450, 105, circle(0, 0, 110, "#f3f6ee", false, 0) + molecule(0, 0, 1.1, t), ease((u - 1.0) / 0.5));
  s += op(ease((u - 2.0) / 0.4), line(470, 756, 470, 660, INK, 1.6)) + tag("فيرومون", 470, 630, (u - 2.2) / 0.4, OLIVE, 26);
  return s;
});
// 5: النقط بتتوصل خط من الأكل لباب البيت
shot(5, camMove([320, 560, 1.0], [320, 560, 1.0]), function (u, d, t) {
  var p = ease(u / (d * 0.8)), s = ground(t, {}) + trail(P_FN, p, 1, t);
  s += antOn(P_FN, Math.min(0.999, p), 1.2, t, { crumb: 1 });
  s += label(FOOD[0], FOOD[1] + 30, 560, 140, "الأكل", OLIVE, ease((u - 0.3) / 0.5), 22) + label(NEST[0] + 20, NEST[1] - 30, 300, 960, "باب البيت", OLIVE, ease((u - 2.0) / 0.5), 22);
  return s;
});
// 6: نمل كتير ماشي على الخط، ودايرة تكبير على القرون وهي بتشم
shot(6, camMove([300, 600, 1.0], [300, 560, 1.06]), function (u, d, t) {
  var s = ground(t, {}) + trail(P_FN, 1, 1, t);
  for (var i = 0; i < 7; i++) { var p = (t * 0.05 + i / 7) % 1; s += antOn(P_FN, p, 1.0, t + i, { crumb: i % 2 }, i % 2 === 0); }
  var inner = circle(0, 0, 130, SOIL, false, 0) + trail([[-140, 50], [140, 50]], 1, 1, t, 1.6) + antSide(-10, 50, 1.3, t, { sniff: 1, antC: ORANGE, stop: 1 }) + scentWisps(30, 40, t, 1);
  s += inset(430, 300, 130, inner, ease((u - 0.8) / 0.5));
  s += label(470, 240, 520, 130, "قرون الاستشعار", OLIVE, ease((u - 1.6) / 0.5), 20);
  return s;
});
// 7: راس النملة من فوق: القرن الشمال بيشم أقوى، فبتميل شمال
shot(7, camMove([320, 560, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = soil(), turn = ease((u - 2.4) / 1.4);
  var P = curve([[160, 1100], [200, 800], [250, 560], [220, 300], [140, 60]]);
  s += trail(P, 1, 1, t, 2.4);
  s += op(0.5, '<path d="' + poly(P) + '" stroke="' + PHERL + '" stroke-width="140" fill="none" opacity=".35" stroke-linecap="round"/>');
  var ax = lerp(360, 300, turn), ay = lerp(640, 560, turn), ang = lerp(-90, -118, turn);
  s += antTop(ax, ay, 3.4, ang, t, { stop: u < 2.4, glowL: ease((u - 0.6) / 0.5), glowR: 0.25 * ease((u - 0.6) / 0.5) });
  s += tag("أقوى", 140, 440, (u - 1.0) / 0.4, ORANGE, 28) + tag("أضعف", 520, 440, (u - 1.4) / 0.4, BLUE, 24);
  s += op(turn, arrow(410, 380, 300, 300, ORANGE, 5, turn)) + tag("شمال", 330, 230, (u - 3.0) / 0.4, ORANGE, 26);
  return s;
});
// 8: كل نملة بتعدّي بتزوّد الريحة: الخط بيتخن
shot(8, camMove([320, 560, 1.0], [320, 560, 1.03]), function (u, d, t) {
  var w = lerp(0.6, 2.2, ease(u / d)), s = ground(t, {}) + trail(P_FN, 1, 1, t, w);
  for (var i = 0; i < 10; i++) { var p = (t * 0.06 + i / 10) % 1; s += antOn(P_FN, p, 1.0, t + i, { dot: 1, crumb: i % 2 }, i % 2 === 0); }
  s += numBox("ريحة +" + ar(counter(u, 0.3, d, 1, 10)), 470, 650, (u - 0.3) / 0.4, 26);
  return s;
});
// 9: الفرع اللي الأكل بتاعه خلص بيبهت ويختفي، وساعة بتجري
shot(9, camMove([340, 600, 1.05], [400, 640, 1.25]), function (u, d, t) {
  var fade = 1 - ease((u - 1.2) / (d - 1.6)), s = ground(t, {}) + trail(P_FN, 1, 1, t, 1.4);
  s += op(fade, trail(P_DEAD, 1, 1, t, 1.2)) + op(0.8, '<ellipse cx="520" cy="730" rx="34" ry="24" fill="none" stroke="' + INK + '" stroke-width="2" stroke-dasharray="5 5"/>') + op(ease((u - 1.8) / 0.4), crossMark(520, 730, 0.7, 1));
  for (var i = 0; i < 4; i++) { var p = (t * 0.05 + i / 4) % 1; s += antOn(P_FN, p, 1.0, t + i, {}, i % 2 === 0); }
  s += stopwatch(530, 470, 50, t * 3, (u - 0.4) / 0.4) + tag("بتطير", 530, 380, (u - 0.8) / 0.4, ORANGE, 24);
  for (var j = 0; j < 4; j++) { var q = (t * 0.5 + j / 4) % 1, pt = along(P_DEAD, 0.2 + j * 0.2); s += op(fade * Math.sin(q * 3.14), '<path d="M' + f(pt[0]) + ' ' + f(pt[1] - q * 60) + ' q8 -8 0 -16" stroke="' + PHER + '" stroke-width="3" fill="none"/>'); }
  return s;
});
// 10: طريقين: القصير بيخلص أسرع فريحته بتقوى ويكسب
shot(10, camMove([350, 600, 0.92], [350, 580, 0.95]), function (u, d, t) {
  var k = ease(u / d), s = ground(t, {});
  s += trail(P_LONG, 1, lerp(1, 0.25, k), t, lerp(1, 0.5, k)) + trail(P_FN, 1, 1, t, lerp(1, 2.3, k));
  for (var i = 0; i < 4; i++) { s += antOn(P_FN, (t * 0.09 + i / 4) % 1, 1.0, t + i, {}, i % 2 === 0); }
  for (var j = 0; j < 2; j++) { s += antOn(P_LONG, (t * 0.04 + j / 2) % 1, 1.0, t + j, {}, true); }
  s += tag("أقصر", 230, 520, (u - 0.6) / 0.4, OLIVE, 26) + tag("أطول", 600, 560, (u - 1.0) / 0.4, GREY, 22);
  s += G(330, 430, 0.8, check(0, 0, (u - 3.0) / 0.4));
  return s;
});
// 11: صف واحد على أقصر طريق، والكاميرا بتبعد
shot(11, camMove([330, 560, 1.15], [330, 540, 0.95]), function (u, d, t) {
  var s = ground(t, {}) + trail(P_FN, 1, 0.8, t, 1.6);
  for (var i = 0; i < 22; i++) { var p = (t * 0.035 + i / 22) % 1; s += antOn(P_FN, p, 0.85, t + i, { crumb: i % 2 }, i % 2 === 0); }
  s += tag("صف واحد", 470, 620, (u - 1.0) / 0.4, ORANGE, 28);
  return s;
});
// 12: الصحرا: رملة حامية، والريح بتمسح الخط الأخضر
shot(12, camMove([320, 620, 1.0], [340, 660, 1.15]), function (u, d, t) {
  var s = desert(t, { heat: ease(u / 0.8) }), wipe = ease((u - 1.0) / 2.0);
  for (var i = 0; i < 14; i++) { var x = 40 + i * 42; if (x / 600 > wipe) s += circle(x, DG + 4, 6, PHER, false, 1.2); }
  for (var j = 0; j < 6; j++) { var q = (t * 0.7 + j / 6) % 1; s += op(wipe > 0 ? 0.8 : 0, '<path d="M' + f(-40 + q * 720) + ' ' + f(DG - 30 - j * 14) + ' h40" stroke="' + SANDD + '" stroke-width="4" stroke-linecap="round"/>'); }
  s += antSide(420, DG + 4, 1.4, t, { col: DESC });
  s += tag("رملة حامية", 470, 470, (u - 0.4) / 0.4, ORANGE, 26);
  return s;
});
// 13: نملة الصحرا بتبص للشمس، والشمس بوصلة
shot(13, camMove([380, 560, 1.0], [400, 560, 1.05]), function (u, d, t) {
  var lk = ease((u - 0.4) / 0.6), s = desert(t, {});
  s += antSide(300, DG + 4, 2.0, t, { col: DESC, look: lk, stop: 1 });
  s += op(ease((u - 0.9) / 0.5), waveRay(500, 240, 395, DG - 82, t, "#e2a52b", 4, 40, 1, 3));
  var cmp = '<g>' + circle(0, 0, 70, "#f8f2e4", false, 3) + circle(0, 0, 56, "none", false, 1.4) + T("شمال", 0, -36, 16, INK, 800) + '<path d="M0 -44 L10 0 L0 44 L-10 0 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.6" transform="rotate(' + f(30 + Math.sin(t * 2) * 6) + ')"/>' + sunS(0, 0, 12, t) + '</g>';
  s += pbub(150, 400, (u - 2.0) / 0.4, cmp) + tag("بوصلة", 150, 520, (u - 2.4) / 0.4, OLIVE, 24);
  return s;
});
// 14: السحاب بيغطي الشمس، بس عينها شايفة نقش الضوء في السما
shot(14, camMove([400, 520, 1.0], [400, 520, 1.03]), function (u, d, t) {
  var cl = ease((u - 0.3) / 1.2), pol = ease((u - 2.0) / 1.0), s = desert(t, { cloud: cl, pol: pol });
  s += antSide(300, DG + 4, 2.0, t, { col: DESC, look: 1, stop: 1 });
  var eye = circle(0, 0, 90, "#2a2440", false, 0);
  for (var r = 20; r < 90; r += 18) for (var a = 0; a < 6.283; a += 0.5) { var tg = a + 1.57; eye += line(Math.cos(a) * r - Math.cos(tg) * 6, Math.sin(a) * r - Math.sin(tg) * 6, Math.cos(a) * r + Math.cos(tg) * 6, Math.sin(a) * r + Math.sin(tg) * 6, "#b59cf0", 3); }
  eye += circle(0, 0, 10, "#ffd76a", false, 1.4);
  s += inset(210, 420, 80, eye, ease((u - 2.6) / 0.5));
  s += tag("ضوء مش بنشوفه", 400, 620, (u - 2.2) / 0.4, BLUE, 22);
  return s;
});
// 15: بتعد خطواتها: عدّاد فوقها بيجري
shot(15, camMove([320, 640, 1.2], [300, 640, 1.25]), function (u, d, t) {
  var x = lerp(560, 120, u / d), s = desert(t, { nest: 0 }) + flip(x, antSide(x, DG + 4, 1.8, t, { col: DESC, sp: 12 }));
  s += counterBox(x, DG - 170, Math.floor(u * 6), (u - 0.2) / 0.3, 40);
  for (var i = 0; i < 8; i++) { var fx = x + 40 + i * 46; if (fx < 640) s += op(0.6, E(fx, DG + 10, 6, 3, SANDD, 1)); }
  s += tag("خطوة", x, DG - 250, (u - 0.6) / 0.4, ORANGE, 22);
  return s;
});
// 16: تجربة الرجلين: عادية بتقف عند البيت، الطويلة بتعدّيه، القصيرة بتقف قبله
shot(16, camMove([320, 560, 1.0], [320, 560, 1.0]), function (u, d, t) {
  var s = paper(), rows = [[1, 300, "عادية", INK], [1.6, 560, "رجلين أطول", ORANGE], [0.6, 820, "رجلين أقصر", BLUE]], nx = 260;
  var stopX = [nx, nx - 140, nx + 120];
  rows.forEach(function (r, i) {
    var y = r[1], k = ease((u - 0.3 - i * 0.6) / 2.6), x = lerp(600, stopX[i], k), moving = k < 1;
    s += R(-600, y, 1840, 16, SAND, 2) + E(nx, y + 4, 32, 8, "#2c211a", 1.8) + line(nx, y - 120, nx, y, GREY, 2, ' stroke-dasharray="6 6"');
    s += flip(x, antSide(x, y, 1.3, t, { col: DESC, leg: r[0], stop: !moving }));
    s += tag(r[2], 500, y - 140, (u - 0.2 - i * 0.6) / 0.4, r[3], 20);
    if (i === 1 && k >= 1) s += arrow(nx - 20, y - 60, x + 40, y - 60, ORANGE, 4, 1);
    if (i === 2 && k >= 1) s += arrow(x - 40, y - 50, nx + 20, y - 50, BLUE, 4, 1);
  });
  s += T("البيت", nx, 160, 26, OLIVE, 800) + line(nx, 172, nx, 200, OLIVE, 2);
  return s;
});
// 17: خريطة الصحرا: رايحة لف ودوران أكتر من ١٠٠ متر، وراجعة في خط مستقيم
shot(17, camMove([320, 580, 1.0], [320, 570, 1.02]), function (u, d, t) {
  var s = dmap(t), po = ease(u / 3.0), pr = ease((u - 3.6) / 1.8);
  var pp = partPts(P_OUT, po); s += '<path d="' + poly(pp) + '" stroke="' + INK + '" stroke-width="3" stroke-dasharray="7 7" fill="none"/>';
  if (pr > 0) s += line(DFOOD[0], DFOOD[1], lerp(DFOOD[0], DN2[0], pr), lerp(DFOOD[1], DN2[1], pr), ORANGE, 6);
  if (pr <= 0) s += antOn(P_OUT, Math.max(0.001, po), 1.2, t, { col: DESC }); else s += antTop(lerp(DFOOD[0], DN2[0], pr), lerp(DFOOD[1], DN2[1], pr), 1.2, Math.atan2(DN2[1] - DFOOD[1], DN2[0] - DFOOD[0]) * 180 / Math.PI, t, { col: DESC, crumb: 1 });
  s += numBox("+١٠٠ متر", 450, 160, (u - 1.6) / 0.4, 26) + tag("خط مستقيم", 400, 720, (u - 4.2) / 0.4, ORANGE, 24);
  return s;
});
// 18: قريب من البيت: الصخر والنباتات بتتحفظ كأنها صورة
shot(18, camMove([260, 640, 1.15], [260, 620, 1.1]), function (u, d, t) {
  var s = desert(t, { marks: 1 }), x = lerp(560, 330, ease(u / 2.5));
  s += flip(x, antSide(x, DG + 4, 1.5, t, { col: DESC, stop: u > 2.5 }));
  var fk = ease((u - 2.4) / 0.4); s += frameSnap(DNEST, DG - 70, 420, 220, fk);
  if (u > 2.4 && u < 2.7) s += op(1 - (u - 2.4) / 0.3, R(-600, -600, 1840, 2400, "#fff", 0));
  var pol = card(-100, -80, 200, 150, "#fff") + R(-84, -64, 168, 104, SKYC, 1.6) + G(0, 30, 0.35, rock(-200, 0, 1.1) + rock(150, 0, 0.8) + cactus(60, 0, 0.9, t) + shrub(-60, 0, 1, t) + E(0, 2, 50, 12, "#2c211a", 2));
  s += pbub(430, 380, (u - 2.9) / 0.4, pol) + tag("صورة", 430, 500, (u - 3.3) / 0.4, OLIVE, 22);
  return s;
});
// 19: الريحة بتخون: الخط بيلف على نفسه
shot(19, camMove([320, 600, 1.0], [330, 640, 1.1]), function (u, d, t) {
  var p = ease(u / d), s = ground(t, { food: 0.3 }) + trail(P_LOOP, p, 1, t, 1.3);
  s += antOn(P_LOOP, Math.max(0.002, p), 1.2, t, {});
  s += tag("بتخون!", 380, 400, (u - 0.8) / 0.4, ORANGE, 30);
  return s;
});
// 20: غابة جيانا ١٩٢١: العالم بالعدسة شايف دايرة نمل الجيش
shot(20, camMove([320, 560, 1.0], [340, 680, 1.12]), function (u, d, t) {
  var s = jungle(t);
  s += op(0.9, mill(420, 800, 150, 60, 30, t, { s: 0.42, scent: 0.6 }));
  var P = lerpPose(POSE.STAND, POSE.KNEEL, 0.4); P.ua1 = 30; P.fa1 = 20;
  s += person(140, 640 - 2, MS * 0.95, POSE.STAND, { who: "fikri" });
  var hw = jw(140, 640 - 2, MS * 0.95, POSE.STAND, "W1"); s += G(hw[0] + 30, hw[1] - 10, 1, line(-30, 10, 0, 0, "#6b4a2a", 8) + circle(22, -8, 26, "url(#glass)", false, 4), 0);
  s += numBox("١٩٢١", 470, 200, (u - 0.3) / 0.4, 36) + tag("غابات جيانا", 470, 300, (u - 1.4) / 0.4, OLIVE, 24) + tag("نمل الجيش", 470, 1000, (u - 3.0) / 0.4, ORANGE, 24);
  return s;
});
// 21: الدايرة من فوق: كل نملة ورا ريحة اللي قدامها، والمحيط ٣٦٠ متر
shot(21, camMove([320, 560, 1.15], [320, 560, 0.95]), function (u, d, t) {
  var s = soil() + mill(320, 560, 230, 230, 46, t, { s: 0.75, scent: 1, ph: t * 0.04 });
  s += mill(320, 560, 175, 175, 34, t, { s: 0.7, scent: 1, ph: -t * 0.0 + t * 0.05 + 0.3 });
  var a = ease((u - 2.6) / 1.4) * 6.283; s += '<path d="M' + f(320 + 290) + ' 560 A290 290 0 ' + (a > 3.14 ? 1 : 0) + ' 1 ' + f(320 + Math.cos(a) * 290) + ' ' + f(560 + Math.sin(a) * 290) + '" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-dasharray="12 8"/>';
  s += numBox("≈ ٣٦٠ متر", 320, 560, (u - 3.2) / 0.4, 30);
  s += tag("ورا الريحة", 320, 200, (u - 0.6) / 0.4, OLIVE, 24);
  return s;
});
// 22: فضلوا يلفوا يومين لحد ما أغلبهم مات: الدايرة بتبطّأ والنمل بيقع، وشمس وقمر بيتبادلوا
shot(22, camMove([320, 560, 0.95], [320, 580, 1.0]), function (u, d, t) {
  var k = clamp(u / d), dead = ease((u - 0.8) / (d - 1.0)) * 0.8, ph = (u * 0.06) * (1 - 0.5 * k) + 0.5;
  var s = soil() + mill(320, 600, 230, 230, 46, t, { s: 0.75, scent: 1 - dead, ph: ph, dead: dead, legSp: 14 * (1 - k * 0.7) }) + mill(320, 600, 175, 175, 34, t, { s: 0.7, scent: 1 - dead, ph: ph + 0.3, dead: dead, legSp: 14 * (1 - k * 0.7) });
  var night = Math.max(0, Math.sin(u * 2.4)) ; s += op(night * 0.35, R(-600, -600, 1840, 2400, "#1c2340", 0));
  s += pbub(320, 220, (u - 0.2) / 0.4, card(-150, -60, 300, 120) + (night > 0.3 ? '<circle cx="-100" cy="0" r="30" fill="#f4efe0" stroke="' + INK + '" stroke-width="2"/><circle cx="-88" cy="-8" r="26" fill="#f8f2e4"/>' : sunS(-100, 0, 26, t)) + T("يومين", 30, 16, 44, ORANGE, 900));
  s += tag("من التعب", 320, 960, (u - 2.0) / 0.4, ORANGE, 26);
  return s;
});
