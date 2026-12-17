
// إزاي البيضة بتتكون جوه الفرخة: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// الرسمة المشتركة: الفرخة من الجنب بالأشعة henSec()، جواها المبيض وقناة البيض بمحطاتها الخمسة، والبيضة ماشية فيها eggAt().
var YOLK = "#f2b632", YOLKD = "#d9932a", ALB = "#eef3f1", SHELLW = "#f6efe0", SHELLB = "#c98a55", COMB = "#d23b33", BEAK = "#e8b13a", LEGC = "#e0a43a";
var HENB = "#b8743a", HENBD = "#8f5528", HENW = "#f4efe4", HENWD = "#d9d2c2", STRAW = "#e2c36e", STRAWD = "#c4a24c";
var C_INF = "#e9a3a8", C_MAG = "#f3c6a0", C_IST = "#cdb3dc", C_SG = "#ef9f86", C_VAG = "#c98b8b", CAL = "#9fc3d8";
function hx2rgb(h) { return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]; }
function mixC(a, b, k) { k = clamp(k); var A = hx2rgb(a), B = hx2rgb(b); return "rgb(" + A.map(function (v, i) { return Math.round(lerp(v, B[i], k)); }).join(",") + ")"; }
function wallClock(x, y, r, t, sp) { var s = circle(x, y, r, "#f8f2e4", false, 3); for (var i = 0; i < 12; i++) { var b = i / 12 * 6.283; s += line(x + Math.cos(b) * r * 0.8, y + Math.sin(b) * r * 0.8, x + Math.cos(b) * r * 0.92, y + Math.sin(b) * r * 0.92, INK, 3); } var a1 = t * sp - 1.57, a2 = t * sp / 12 - 1.57; return s + line(x, y, x + Math.cos(a2) * r * 0.5, y + Math.sin(a2) * r * 0.5, INK, 6) + line(x, y, x + Math.cos(a1) * r * 0.78, y + Math.sin(a1) * r * 0.78, ORANGE, 4) + circle(x, y, 7, INK, false, 0); }
function hand(x, y, s, rot) { return G(x, y, s, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), rot); }

// ══ شكل البيضة: الطرف المدبب ناحية +x. sz نص الطول ══
function eggD(sz, wk) { var P = [], w = sz * (wk || 0.74); for (var i = 0; i < 48; i++) { var a = i / 48 * 6.2832; P.push([sz * Math.cos(a), w * Math.sin(a) * (1 - 0.16 * Math.cos(a))]); } return poly(P) + " Z"; }
// بيضة كاملة من برا (لون القشرة col)
function eggOut(x, y, sz, rot, col, t) { return G(x, y, 1, shape(eggD(sz), col || SHELLW, false, 2.4) + '<path d="M' + f(-sz * 0.45) + ' ' + f(-sz * 0.42) + ' q' + f(sz * 0.2) + ' ' + f(-sz * 0.18) + ' ' + f(sz * 0.45) + ' ' + f(-sz * 0.12) + '" stroke="#fff" stroke-width="' + f(Math.max(2, sz * 0.08)) + '" fill="none" stroke-linecap="round" opacity=".8"/>', rot || 0); }
// البيضة وهي بتتكون (قطاع): st = {white, chal, mem, plump, shell, color, cut}، chalT لفة الحبلين
function eggAt(x, y, sz, rot, st, t) {
  st = st || {}; var g = "", wh = clamp(st.white || 0), yr = sz * 0.42;
  var es = lerp(0.5, 1, clamp(st.plump == null ? 1 : st.plump) * 0.6 + 0.4 * (st.plump == null ? 1 : 0));
  var bs = lerp(yr / sz, 1, wh);   // حجم البياض (نسبة من البيضة الكاملة)
  if (wh > 0.01) {
    var pl = clamp(st.plump == null ? 1 : st.plump), sc = bs * lerp(0.9, 1, pl), wk = lerp(0.66, 0.74, pl);
    g += G(0, 0, sc, '<path d="' + eggD(sz, wk) + '" fill="' + ALB + '" stroke="' + INK + '" stroke-width="' + f(1.6 / sc) + '" opacity=".95"/>' + '<path d="' + eggD(sz * 0.8, wk) + '" fill="none" stroke="#cfdcd8" stroke-width="' + f(1.4 / sc) + '" stroke-dasharray="4 4"/>');
  }
  var ch = clamp(st.chal || 0);
  if (ch > 0.01) { var tw = (st.chalT || 0); for (var sd = -1; sd <= 1; sd += 2) { var d = "M" + f(sd * yr) + " 0"; for (var j = 1; j <= 8; j++) { var xx = sd * (yr + j / 8 * sz * 0.42 * ch); d += " L" + f(xx) + " " + f(Math.sin(j * 1.7 + tw * sd) * sz * 0.06); } g += '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(sz * 0.07 + 3) + '" fill="none" stroke-linecap="round" opacity=".9"/><path d="' + d + '" stroke="#fdfdf8" stroke-width="' + f(sz * 0.07) + '" fill="none" stroke-linecap="round"/>'; } }
  g += circle(0, 0, yr, YOLK, false, 2) + '<path d="M' + f(-yr * 0.5) + ' ' + f(-yr * 0.45) + ' q' + f(yr * 0.3) + ' ' + f(-yr * 0.25) + ' ' + f(yr * 0.65) + ' ' + f(-yr * 0.2) + '" stroke="#fbe2a0" stroke-width="' + f(Math.max(1.5, yr * 0.14)) + '" fill="none" stroke-linecap="round"/>';
  g += circle(0, -yr * 0.62, yr * 0.17, "#fff8e6", false, 1.2);   // القرص الجرثومي
  var mem = clamp(st.mem || 0);
  if (mem > 0.01) { var L0 = sz * 6.0; g += '<path d="' + eggD(sz * 1.03) + '" fill="none" stroke="#a7b8b3" stroke-width="' + f(Math.max(1.6, sz * 0.05)) + '" stroke-dasharray="' + f(L0 * mem) + ' ' + f(L0) + '"/>' + '<path d="' + eggD(sz * 1.08) + '" fill="none" stroke="#8fa19c" stroke-width="' + f(Math.max(1.4, sz * 0.04)) + '" stroke-dasharray="' + f(L0 * clamp(mem * 1.4 - 0.4)) + ' ' + f(L0) + '"/>'; }
  var sh = clamp(st.shell || 0);
  if (sh > 0.01) { var sc2 = mixC("#f8f4ea", SHELLB, st.color || 0), w0 = Math.max(2, sz * 0.18 * sh);
    g += '<path d="' + eggD(sz * 1.08 + w0 / 2) + '" fill="none" stroke="' + INK + '" stroke-width="' + f(w0 + 3) + '"/><path d="' + eggD(sz * 1.08 + w0 / 2) + '" fill="none" stroke="' + sc2 + '" stroke-width="' + f(w0) + '"/>'; }
  var cu = clamp(st.cut || 0);
  if (cu > 0.01) g += op(cu * (0.6 + 0.3 * Math.sin(t * 5)), '<path d="' + eggD(sz * 1.08 + Math.max(2, sz * 0.18) + 3) + '" fill="none" stroke="#9fd3ea" stroke-width="' + f(Math.max(2, sz * 0.06)) + '"/>');
  return G(x, y, 1, g, rot || 0);
}
// حالة البيضة حسب مكانها في القناة p (0..1)
var S_INF = 0.08, S_MAG = 0.45, S_IST = 0.58, S_SG = 0.86;
function eggState(p) { return { white: ease((p - S_INF) / (S_MAG - S_INF)), chal: ease((p - 0.16) / 0.26), mem: ease((p - S_MAG) / (S_IST - S_MAG)), plump: ease((p - S_IST) / 0.07), shell: ease((p - 0.64) / 0.16), color: ease((p - 0.78) / 0.05), cut: ease((p - 0.83) / 0.03), chalT: p * 30 }; }
function eggSz(p) { return lerp(7, 16, ease((p - S_INF) / (S_MAG - S_INF))); }

// ══ الفرخة من الجنب: (x, y) عند رجليها على الأرض، وشها لليمين ══
// o: col/colD لون الريش، xr (0..1 أشعة)، inner (رسم جوه الجسم بنفس الإحداثيات)، peck، rooster، sit، jungle، bones، wingUp
function hen(x, y, s, t, o) {
  o = o || {}; var col = o.col || HENB, colD = o.colD || HENBD, xr = clamp(o.xr || 0), g = "", b = Math.sin(t * 2.4) * 1.5, pk = o.peck ? Math.max(0, Math.sin(t * 5)) : 0;
  if (o.jungle) { col = "#a8492c"; colD = "#7a3420"; }
  var dy = o.sit ? 48 : 0;
  // الرجلين
  if (!o.sit) { [[-8, 0], [22, 0]].forEach(function (q, i) { var sw = Math.sin(t * 2 + i * 3) * 2; g += line(q[0], -64, q[0] + sw, -4, INK, 9) + line(q[0], -64, q[0] + sw, -4, LEGC, 5.5) + line(q[0] + sw, -3, q[0] + sw + 18, -1, INK, 4) + line(q[0] + sw, -3, q[0] + sw - 12, 0, INK, 4) + line(q[0] + sw, -3, q[0] + sw + 8, 3, INK, 4); }); }
  var body = "";
  // الديل
  var tl = o.rooster || o.jungle ? "#2e4a3c" : colD;
  if (o.rooster || o.jungle) { body += shape("M-118 -170 C-170 -200 -205 -260 -190 -320 C-170 -270 -150 -240 -110 -205 Z", tl, false, 2.2) + shape("M-120 -160 C-190 -170 -225 -220 -228 -270 C-200 -230 -165 -205 -115 -190 Z", "#3d5f4c", false, 2.2) + shape("M-125 -150 C-190 -140 -220 -170 -235 -200 C-200 -185 -160 -175 -120 -172 Z", tl, false, 2.2); }
  else body += shape("M-120 -170 C-160 -200 -170 -250 -150 -282 C-130 -245 -105 -222 -92 -206 Z", colD, true, 2.2) + shape("M-128 -160 C-172 -170 -186 -210 -180 -244 C-150 -210 -125 -195 -104 -190 Z", col, false, 2.2);
  // الجسم
  var BD = "M-140 -168 C-150 -232 -60 -252 40 -226 C72 -218 92 -200 102 -170 C116 -120 82 -70 10 -62 C-62 -55 -132 -90 -140 -168 Z";
  body += '<path d="' + BD + '" fill="' + col + '" stroke="' + INK + '" stroke-width="2.4" opacity="' + f(1 - 0.62 * xr) + '"/>';
  if (xr < 0.5) body += op(1 - xr * 2, '<path d="' + BD + '" fill="url(#hatch)" opacity=".35"/>');
  else body += '<path d="' + BD + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  if (o.inner) body += o.inner;
  // الجناح
  if (xr < 0.98) body += op(1 - xr, shape("M-86 -178 C-40 -214 52 -204 64 -166 C46 -120 -36 -118 -88 -148 Z", colD, true, 2.2) + '<path d="M-60 -150 q30 8 60 -4 M-50 -134 q30 6 56 -6" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".5"/>');
  // الرقبة والراس
  var hy = -pk * 26, hx = pk * 16;
  var neck = shape("M46 -222 C56 -262 " + f(78 + hx) + " " + f(-300 + hy) + " " + f(108 + hx) + " " + f(-306 + hy) + " C" + f(140 + hx) + " " + f(-308 + hy) + " " + f(152 + hx) + " " + f(-282 + hy) + " " + f(140 + hx) + " " + f(-262 + hy) + " C128 -240 112 -210 100 -178 Z", o.jungle ? "#d9892e" : col, false, 2.4);
  body += op(1 - 0.5 * xr, neck);
  var hd = "";
  hd += circle(0, 0, 27, o.jungle ? "#d9892e" : col, false, 2.4);
  var cb = o.rooster || o.jungle ? 1.6 : 1;
  hd += G(-8, -22, cb, shape("M-14 2 q2 -22 12 -10 q4 -20 14 -6 q8 -16 14 2 q6 -6 6 6 Z", COMB, false, 2));
  hd += shape("M24 -6 L48 3 L24 12 Z", BEAK, false, 2) + line(24, 3, 44, 3, INK, 1.4);
  hd += E(18, 24, 7 * (o.rooster ? 1.5 : 1), 11 * (o.rooster ? 1.6 : 1), COMB, 2);
  hd += circle(10, -4, 5, "#fff", false, 1.4) + circle(11, -4, 3, INK, false, 0) + E(-6, 6, 6, 5, "#e88a7a", 1.2);
  body += G(122 + hx, -286 + hy + b, 1, hd);
  if (o.bones) body += o.bones;
  g += '<g transform="translate(0 ' + dy + ')">' + body + '</g>';
  if (o.sit) g += E(-20, -10, 150, 20, "none", 0);
  return G(x, y, s, g);
}

// ══ القناة جوه الفرخة (إحداثيات الفرخة) ══
var OV = [[58, -178], [70, -150], [54, -124], [22, -116], [0, -138], [12, -166], [-18, -190], [-52, -176], [-46, -144], [-18, -116], [-44, -96], [-80, -104], [-98, -132], [-116, -128], [-134, -120]];
var OVS = crPts(OV, 10);
function ovAt(p) { return along(OVS, p); }
function ovAng(p) { var a = ovAt(Math.max(0, p - 0.01)), b = ovAt(Math.min(1, p + 0.01)); return Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.3; }
function sub(p0, p1) { var a = Math.floor(p0 * (OVS.length - 1)), b = Math.ceil(p1 * (OVS.length - 1)); return OVS.slice(a, b + 1); }
// k: قد إيه القناة مرسومة (0..1)، hl: المحطة المنوّرة (0..4)، o.egg: مكان البيضة p، o.ovary
function oviduct(t, k, hl, o) {
  o = o || {}; var s = "", segs = [[0, S_INF, C_INF], [S_INF, S_MAG, C_MAG], [S_MAG, S_IST, C_IST], [S_IST, S_SG, C_SG], [S_SG, 1, C_VAG]];
  k = k == null ? 1 : k;
  // المبيض: عنقود صفارات
  var ov = o.ovary == null ? 1 : o.ovary, Y = [[40, -206, 9], [52, -198, 6], [30, -196, 6], [46, -214, 5], [60, -210, 4], [34, -212, 4], [24, -206, 3.5], [56, -190, 3.5], [44, -190, 4]];
  if (ov > 0) { s += line(40, -224, 40, -212, INK, 1.4); Y.forEach(function (q, i) { var r = q[2] * (1 + 0.05 * Math.sin(t * 3 + i)); s += G(q[0], q[1], ov, circle(0, 0, r, i === 0 && o.ripe ? "#f7c64a" : YOLK, false, 1.2)); }); }
  if (k <= 0) return s;
  var kk = Math.max(0.02, k);
  segs.forEach(function (sg, i) { if (sg[0] >= kk) return; var P = sub(sg[0], Math.min(sg[1], kk)); if (P.length < 2) return; var w = i === 3 ? 22 : i === 1 ? 14 : 11; s += tube(P, w, sg[2]); if (hl === i) s += '<path d="' + smooth(P) + '" stroke="' + ORANGE + '" stroke-width="' + f(w + 10 + 2 * Math.sin(t * 5)) + '" fill="none" stroke-linecap="round" opacity=".28"/>'; });
  // القمع: بوق مفتوح ناحية المبيض
  s += op(clamp(k * 10), G(58, -180, 1, shape("M-14 -16 C-6 -6 -2 0 0 6 L10 4 C10 -4 12 -12 20 -20 Z", C_INF, true, 1.8), -10));
  // الخرج
  if (k > 0.98) s += circle(-136, -120, 4, C_VAG, false, 1.4);
  return s;
}
// الفرخة بالأشعة كاملة في مكانها
var HX = 330, HY = 930, HS = 2.05;
function W(q) { return [HX + q[0] * HS, HY + q[1] * HS]; }
function barn(t) { var s = paper() + R(-600, HY - 4, 1840, 700, "#e9d9b0", 0) + '<rect x="-600" y="' + (HY - 4) + '" width="1840" height="700" fill="url(#hatch)" opacity=".4"/>' + line(-600, HY - 4, 1240, HY - 4, INK, 3); for (var i = 0; i < 26; i++) { var x = -200 + i * 43, a = Math.sin(i * 2.3) * 0.6; s += line(x, HY + 6 + (i % 3) * 10, x + Math.cos(a) * 30, HY + 6 + (i % 3) * 10 + Math.sin(a) * 8, STRAWD, 3); } return s; }
// o: k (رسم القناة)، hl، egg (p أو null)، xr، eggRot، extra (رسم زيادة بإحداثيات الفرخة)، ovary، ripe، bones
function henSec(t, o) {
  o = o || {}; var inner = oviduct(t, o.k, o.hl, o);
  if (o.egg != null) { var q = ovAt(o.egg), st = eggState(o.egg); inner += (o.egg > S_INF ? E(q[0], q[1], eggSz(o.egg) * 1.25 + 4, eggSz(o.egg) * 0.95 + 4, "rgba(240,160,140,.55)", 1.6, ' transform="rotate(' + f(ovAng(o.egg) + (o.eggRot || 0)) + ' ' + f(q[0]) + ' ' + f(q[1]) + ')"') : "") + eggAt(q[0], q[1], eggSz(o.egg), ovAng(o.egg) + (o.eggRot || 0), st, t); }
  if (o.extra) inner += o.extra;
  return barn(t) + hen(HX, HY, HS, t, { xr: o.xr == null ? 1 : o.xr, inner: inner, bones: o.bones, peck: o.peck });
}
// مكان نقطة من القناة في العالم (للكاميرا)
function OW(p) { return W(ovAt(p)); }
function camOn(p, z0, z1, dx, dy) { var q = OW(p); return camMove([q[0] + (dx || 0), q[1] + (dy || 0), z0], [q[0] + (dx || 0), q[1] + (dy || 0), z1]); }
// اسم المحطة جنب الحتة بتاعتها (إحداثيات العالم)
function stTag(text, x, y, k, col) { return tag(text, x, y, k, col || INK, 12); }
function sperm(x, y, a, t, i) { var d = "M0 0"; for (var j = 1; j <= 6; j++) d += " L" + f(-j * 5) + " " + f(Math.sin(t * 12 + j + i) * 3); return G(x, y, 1, '<path d="' + d + '" stroke="' + INK + '" stroke-width="1.6" fill="none"/>' + E(2, 0, 4, 3, "#fff", 1.2), a); }
// تقويم صغير
function calendar(x, y, n, k) { return pbub(x, y, k, card(-70, -80, 140, 160, "#fff") + R(-70, -80, 140, 40, ORANGE, 2.6, 0) + T("يوم", 0, -50, 22, "#fff", 800) + T(ar(n), 0, 40, 64, INK, 900)); }
function grain(x, y, r) { return E(x, y, r * 1.4, r, "#e0b860", 1.2); }
function nest(x, y, s) { var g = E(0, 0, 150, 40, STRAW, 2.6) + '<ellipse cx="0" cy="0" rx="150" ry="40" fill="url(#hatch)" opacity=".5"/>'; for (var i = 0; i < 16; i++) { var a = i / 16 * 6.28; g += line(Math.cos(a) * 140, Math.sin(a) * 34, Math.cos(a + 0.5) * 120, Math.sin(a + 0.5) * 30 - 10, STRAWD, 3); } return G(x, y, s || 1, g); }
function tree(x, y, s, t) { var sw = Math.sin(t * 1.2 + x) * 4; return G(x, y, s, R(-14, -160, 28, 160, "#8a5a34", 2.4) + circle(sw, -200, 80, "#6f8f4c", true, 2.4) + circle(-60 + sw, -160, 55, "#7da055", false, 2.2) + circle(60 + sw, -170, 60, "#5f7f40", true, 2.2)); }
function fern(x, y, s, t) { var g = ""; for (var i = 0; i < 5; i++) { var a = -150 + i * 30 + Math.sin(t * 1.5 + i) * 4; g += G(0, 0, 1, shape("M0 0 C20 -30 60 -40 90 -30 C60 -20 30 -10 0 0 Z", i % 2 ? "#6f9a52" : "#5a8442", false, 1.8), a); } return G(x, y, s, g); }
function bigClock(x, y, r, t, sp, k) { return pbub(x, y, k, wallClock(0, 0, r, t, sp)); }

// ══════════════ المشاهد ══════════════
// 0: طبق بيض مقلي على الترابيزة، والفرخة بتظهر جنبه
function kitchen(t) { var s = paper() + R(-600, -600, 1840, 1300, "#efe3c8", 0) + '<rect x="-600" y="-600" width="1840" height="1300" fill="url(#hatch)" opacity=".15"/>'; s += R(-600, 700, 1840, 40, "#9a6a3e", 2.6) + R(-600, 740, 1840, 600, "#c79a6a", 0) + '<rect x="-600" y="740" width="1840" height="600" fill="url(#hatch)" opacity=".4"/>'; s += R(420, 220, 160, 180, "#cfe3ee", 3, 6) + line(500, 220, 500, 400, INK, 3) + line(420, 310, 580, 310, INK, 3); return s; }
function friedEgg(x, y, s, t) { return G(x, y, s, shape("M-80 0 C-90 -40 -40 -60 0 -50 C40 -70 95 -40 85 0 C95 40 40 55 0 45 C-50 60 -95 30 -80 0 Z", "#fdfcf6", false, 2.4) + circle(6, -2, 30, YOLK, false, 2.2) + '<path d="M-6 -16 q10 -8 22 -4" stroke="#fbe2a0" stroke-width="5" fill="none" stroke-linecap="round"/>'); }
function plate(x, y, s) { return G(x, y, s, E(0, 0, 170, 52, "#f8f6f0", 2.6) + E(0, -4, 120, 34, "none", 1.6)); }
function steam(x, y, t, k) { var s = ""; for (var i = 0; i < 3; i++) { var p = (t * 0.5 + i / 3) % 1; s += op(k * Math.sin(p * Math.PI) * 0.8, '<path d="M' + f(x + (i - 1) * 40) + ' ' + f(y - p * 90) + ' q12 -16 0 -32 q-12 -16 0 -32" stroke="' + GREY + '" stroke-width="3" fill="none" stroke-linecap="round"/>'); } return s; }
shot(0, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = kitchen(t) + plate(220, 690, 1) + friedEgg(220, 676, 1, t) + steam(220, 620, t, 1);
  s += eggOut(380, 668, 40, -15, SHELLB, t);
  var k = pop((u - 0.6) / 0.5);
  if (k > 0) s += G(520, 700, k, hen(0, 0, 0.75, t, {}));
  s += op(ease((u - 1.2) / 0.5), arrow(470, 560, 260, 600, ORANGE, 4, ease((u - 1.2) / 0.6)));
  s += tag("جوه الفرخة؟", 300, 470, (u - 1.6) / 0.4, ORANGE, 30);
  return s;
});
// 1: بيضة في قطاع: صفار وبياض سايحين، والقشرة متقطعة بعلامة استفهام
shot(1, camMove([320, 560, 1.0], [320, 540, 1.12]), function (u, d, t) {
  var s = paper(), wob = Math.sin(t * 4) * 4;
  s += G(320, 600, 1, eggAt(0, wob * 0.3, 150, -90, { white: 1, chal: 0, plump: 1 }, t));
  var L0 = 1000, k = ease((u - 1.2) / 1.2);
  s += G(320, 600, 1, '<path d="' + eggD(166) + '" fill="none" stroke="' + INK + '" stroke-width="16" stroke-dasharray="14 14" opacity=".5" transform="rotate(-90)"/>' + '<path d="' + eggD(166) + '" fill="none" stroke="' + SHELLW + '" stroke-width="10" stroke-dasharray="' + f(L0 * k) + ' ' + L0 + '" transform="rotate(-90)"/>');
  s += label(320, 600, 520, 330, "سايل", BLUE, ease((u - 0.5) / 0.6), 26) + label(440, 470, 120, 300, "قشرة ناشفة", OLIVE, ease((u - 1.4) / 0.6), 26);
  s += qMark(320, 880, (u - 2.2) / 0.4, t, 0.8);
  return s;
});
// 2: الفرخة من برا، وبعدين أشعة: مبيضين، واحد شغال وواحد ضامر
shot(2, camMove([330, 560, 1.0], [360, 540, 1.15]), function (u, d, t) {
  var xr = ease((u - 0.4) / 0.8), s = henSec(t, { k: 0, xr: xr, ovary: ease((u - 0.9) / 0.5) });
  // المبيض التاني الضامر
  var q2 = W([10, -212]); s += op(ease((u - 1.2) / 0.5), circle(q2[0], q2[1], 10, "#e9d6a8", false, 1.6) + circle(q2[0] + 10, q2[1] + 6, 5, "#e9d6a8", false, 1.2));
  var q1 = W([42, -204]);
  s += label(q1[0], q1[1] - 10, 520, 250, "الشمال ✓", OLIVE, ease((u - 1.6) / 0.6), 28);
  s += label(q2[0], q2[1], 230, 260, "اليمين", GREY, ease((u - 2.6) / 0.6), 26) + crossMark(230, 320, 0.6, (u - 3.0) / 0.4);
  var ck = pop((u - 3.6) / 0.4); if (ck > 0) s += G(160, 820, ck, E(0, 0, 34, 28, "#f6dd76", 2.2) + circle(22, -26, 18, "#f6dd76", false, 2.2) + shape("M38 -28 L50 -24 L38 -20 Z", BEAK, false, 1.4) + circle(26, -30, 2.5, INK, false, 0)) + tag("وهي كتكوتة", 300, 840, (u - 3.8) / 0.4, BLUE, 24);
  return s;
});
// 3: تقريب على المبيض: عنقود صفارات، وجنبه عنقود عنب
var OVW = W([42, -204]);
shot(3, camMove([OVW[0], OVW[1] + 40, 2.2], [OVW[0], OVW[1] + 30, 2.5]), function (u, d, t) {
  var s = henSec(t, { k: 0.06, ovary: 1 });
  var g = ""; for (var i = 0; i < 9; i++) { var a = i * 0.9, r = 13 - (i % 3) * 2; g += circle(Math.cos(a) * 18 * (1 + i * 0.08), 10 + i * 6 + Math.sin(a) * 6, r, "#8a5fa8", false, 1.6); } g = line(0, -30, 0, 0, "#5a8442", 4) + shape("M0 -20 C16 -34 30 -30 34 -20 C22 -18 10 -16 0 -20 Z", "#6f9a52", false, 1.4) + g;
  s += pbub(OVW[0] - 80, OVW[1] + 70, (u - 1.2) / 0.4, G(0, 0, 0.7, g)) + op(ease((u - 1.5) / 0.4), T("=", OVW[0] - 40, OVW[1] + 80, 24, INK, 900));
  s += label(OVW[0], OVW[1] - 10, OVW[0] + 20, OVW[1] - 80, "المبيض", OLIVE, ease((u - 0.3) / 0.6), 13);
  for (var j = 0; j < 4; j++) s += op(0.4 + 0.4 * Math.sin(t * 4 + j), circle(OVW[0] - 20 + j * 14, OVW[1] - 30 - (t * 10 + j * 7) % 20, 1.6, ORANGE, false, 0));
  return s;
});
// 4: صفارة واحدة كبيرة بعدسة مكبرة: خلية واحدة
shot(4, camMove([320, 560, 1.0], [320, 560, 1.1]), function (u, d, t) {
  var s = paper(), r = 150 + 4 * Math.sin(t * 2);
  s += circle(320, 600, r, YOLK, false, 3) + '<circle cx="320" cy="600" r="' + f(r) + '" fill="url(#hatch)" opacity=".18"/>';
  for (var i = 0; i < 4; i++) s += circle(320, 600, r * (0.3 + i * 0.17), "none", false, 1.2);
  s += circle(320, 600 - r * 0.72, 22, "#fff8e6", false, 2) + circle(320, 600 - r * 0.72, 8, "#e9d6a8", false, 1);
  s += label(320, 600 - r * 0.72, 500, 330, "النواة", BLUE, ease((u - 1.6) / 0.6), 24);
  s += tag("خلية واحدة", 320, 900, (u - 0.8) / 0.4, ORANGE, 32);
  var mx = lerp(150, 470, (Math.sin(t * 0.8) + 1) / 2), my = 640;
  s += op(ease((u - 0.2) / 0.4), circle(mx, my, 60, "rgba(220,235,240,.35)", false, 5) + line(mx + 42, my + 42, mx + 100, my + 100, INK, 12));
  return s;
});
// 5: الصفارة بتكبر عشر أيام: تقويم وحلقات بتتزوّد
shot(5, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper(), n = counter(u, 0.2, d - 0.4, 1, 10), r = lerp(30, 140, (n - 1) / 9);
  s += circle(260, 620, r, YOLK, false, 3);
  for (var i = 1; i < n; i++) s += circle(260, 620, lerp(30, 140, i / 9) * 0.98, "none", false, 1, "");
  s += calendar(510, 380, n, 1);
  s += tag("بتستوي", 260, 870, (u - 1.6) / 0.4, OLIVE, 28);
  return s;
});
// 6: القناة كلها بتترسم، ومسطرة ستين سنتي
shot(6, camMove([300, 600, 1.15], [300, 600, 1.0]), function (u, d, t) {
  var k = ease((u - 0.2) / 2.0), s = henSec(t, { k: k, ovary: 1, egg: lerp(-0.02, 0.02, ease((u - 0.2) / 1.5)) < 0 ? null : 0.0 });
  s += label(OW(0.3)[0], OW(0.3)[1], 470, 260, "قناة البيض", OLIVE, ease((u - 1.0) / 0.6), 28);
  var rk = ease((u - 2.4) / 0.8); s += op(rk, R(80, 990, 480 * rk, 30, "#f6e7a8", 2.4, 4)); for (var i = 0; i <= 6; i++) if (i / 6 <= rk) s += line(80 + i * 80, 990, 80 + i * 80, 1006, INK, 2);
  s += numBox("٦٠ سم", 320, 960, (u - 3.0) / 0.4, 24);
  return s;
});
// 7: القمع: الصفارة بتقع فيه، وساعة ربع ساعة، وحيوانات منوية
shot(7, camOn(0.02, 2.4, 2.7, -10, 10), function (u, d, t) {
  var p = lerp(0, S_INF * 0.9, ease((u - 0.3) / 2.0)), s = henSec(t, { hl: 0, egg: p, ovary: 1 });
  var q = OW(S_INF * 0.4);
  s += stTag("القمع", q[0] + 30, q[1] - 70, (u - 0.4) / 0.4, OLIVE);
  s += bigClock(q[0] - 80, q[1] + 20, 22, t, 1.5, (u - 1.2) / 0.4) + op(ease((u - 1.4) / 0.3), T("١٥ د", q[0] - 80, q[1] + 54, 12, INK, 900));
  var sk = ease((u - 2.4) / 0.5); if (sk > 0) { var e = OW(p); for (var i = 0; i < 5; i++) { var a = (i - 2) * 0.5 + 3.4, rr = lerp(60, 14, ease((u - 2.4 - i * 0.08) / 1.2)); s += op(sk, sperm(e[0] + Math.cos(a) * rr, e[1] + Math.sin(a) * rr, a * 57.3 + 180, t, i)); } s += op(ease((u - 3.4) / 0.3) * (0.6 + 0.4 * Math.sin(t * 8)), circle(e[0], e[1], 22, "none", false, 2.4).replace(INK, ORANGE)); }
  s += stTag("التلقيح هنا", q[0] + 10, q[1] + 90, (u - 3.0) / 0.4, ORANGE);
  return s;
});
// 8: الماجنوم: البياض بيتلف، تلات ساعات
shot(8, camMove([OW(0.2)[0], OW(0.2)[1] + 10, 2.0], [OW(0.3)[0], OW(0.3)[1] + 10, 2.1]), function (u, d, t) {
  var p = lerp(S_INF, S_MAG - 0.04, ease((u - 0.2) / (d - 0.6))), s = henSec(t, { hl: 1, egg: p, ovary: 1 });
  var q = OW(0.25);
  s += stTag("الماجنوم", q[0] + 20, q[1] - 90, (u - 0.3) / 0.4, OLIVE);
  s += bigClock(q[0] + 110, q[1] - 30, 24, t, 3, (u - 1.6) / 0.4) + op(ease((u - 1.8) / 0.3), T("٣ ساعات", q[0] + 110, q[1] + 10, 12, INK, 900));
  var e = OW(p); s += label(e[0], e[1] + 8, q[0] + 20, q[1] + 100, "البياض", BLUE, ease((u - 1.0) / 0.6), 14);
  return s;
});
// 9: دايرة تكبير: البيضة بتلف والحبلين بيتبرموا
shot(9, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = henSec(t, { hl: 1, egg: 0.38, ovary: 1 }) + '<rect x="-600" y="-600" width="1840" height="2000" fill="' + PAPER + '" opacity=".55"/>';
  var rot = u * 160, inner = paper() + eggAt(0, 0, 150, rot * 0.25, { white: 1, chal: ease((u - 0.6) / 1.4), plump: 0.6, chalT: u * 4 }, t);
  for (var i = 0; i < 3; i++) { var a = (t * 1.6 + i * 2.1); inner += '<path d="M' + f(Math.cos(a) * 190) + ' ' + f(Math.sin(a) * 190) + ' A190 190 0 0 1 ' + f(Math.cos(a + 0.6) * 190) + ' ' + f(Math.sin(a + 0.6) * 190) + '" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-linecap="round"/>'; }
  s += inset(320, 600, 230, inner, (u - 0.1) / 0.4);
  s += label(320 + 110, 600, 200, 330, "حبلين", OLIVE, ease((u - 2.4) / 0.6), 28) + tag("الصفار في النص", 320, 920, (u - 3.2) / 0.4, BLUE, 26);
  return s;
});
// 10: البرزخ: غشاءين بيتلفوا
shot(10, camMove([OW(0.5)[0], OW(0.5)[1], 2.4], [OW(0.52)[0], OW(0.52)[1], 2.6]), function (u, d, t) {
  var p = lerp(S_MAG, S_IST - 0.01, ease((u - 0.2) / (d - 0.5))), s = henSec(t, { hl: 2, egg: p, ovary: 1 });
  var q = OW(0.51);
  s += stTag("البرزخ", q[0], q[1] - 70, (u - 0.3) / 0.4, OLIVE);
  var e = OW(p); s += label(e[0] + 10, e[1] - 20, q[0] + 40, q[1] + 70, "غشاءين", BLUE, ease((u - 1.8) / 0.6), 13);
  s += bigClock(q[0] - 80, q[1] + 50, 18, t, 2, (u - 3.0) / 0.4) + op(ease((u - 3.2) / 0.3), T("ساعة", q[0] - 80, q[1] + 82, 11, INK, 900));
  return s;
});
// 11: غدة القشرة: أطول محطة، ساعة بتجري عشرين ساعة
var SGQ = OW(0.7);
shot(11, camMove([SGQ[0], SGQ[1], 1.7], [SGQ[0], SGQ[1], 2.1]), function (u, d, t) {
  var p = lerp(S_IST, 0.63, ease((u - 0.1) / 1.5)), s = henSec(t, { hl: 3, egg: p, ovary: 1 });
  s += stTag("غدة القشرة", SGQ[0] + 10, SGQ[1] - 80, (u - 0.4) / 0.4, OLIVE);
  s += bigClock(SGQ[0] + 100, SGQ[1] + 30, 32, t, 6, (u - 1.4) / 0.4) + numBox("٢٠ ساعة", SGQ[0] + 100, SGQ[1] + 90, (u - 1.8) / 0.4, 9);
  return s;
});
// 12: الماية بتدخل والبيضة بتتنفخ
shot(12, camMove([SGQ[0], SGQ[1], 2.6], [SGQ[0], SGQ[1], 2.9]), function (u, d, t) {
  var pl = ease((u - 0.4) / 2.2), p = 0.63, q = OW(p), s = henSec(t, { hl: 3, egg: null, ovary: 1 });
  var st = eggState(p); st.plump = pl; st.shell = 0; st.color = 0; st.cut = 0;
  s += E(q[0], q[1], 46, 36, "rgba(240,160,140,.55)", 1.6, ' transform="rotate(' + f(ovAng(p)) + ' ' + f(q[0]) + ' ' + f(q[1]) + ')"') + eggAt(q[0], q[1], 32 * lerp(0.92, 1.0, pl), ovAng(p), st, t);
  for (var i = 0; i < 8; i++) { var a = i / 8 * 6.28 + 0.3, ph = (t * 0.8 + i / 8) % 1, rr = lerp(70, 34, ph); s += op(Math.sin(ph * Math.PI), dropS(q[0] + Math.cos(a) * rr, q[1] + Math.sin(a) * rr, 0.22, "#bfe0f0")); }
  s += stTag("ماية", q[0] - 50, q[1] - 60, (u - 0.3) / 0.4, BLUE);
  return s;
});
// 13: الكالسيوم بيترسب طبقة ورا طبقة (دايرة تكبير على القشرة)
shot(13, camMove([SGQ[0], SGQ[1], 2.6], [SGQ[0], SGQ[1], 2.4]), function (u, d, t) {
  var p = lerp(0.64, 0.79, ease((u - 0.2) / (d - 0.4))), s = henSec(t, { hl: 3, egg: p, ovary: 1 });
  var q = OW(p);
  for (var i = 0; i < 10; i++) { var a = i / 10 * 6.28, ph = (t * 0.9 + i / 10) % 1, rr = lerp(60, 36, ph); s += op(Math.sin(ph * Math.PI), R(q[0] + Math.cos(a) * rr - 2.5, q[1] + Math.sin(a) * rr - 2.5, 5, 5, "#fff", 1)); }
  var k = ease((u - 0.2) / (d - 0.6)), inner = paper() + R(-140, 40, 280, 120, ALB, 0) + line(-140, 40, 140, 40, "#8fa19c", 3);
  for (var j = 0; j < 6; j++) { var h = clamp(k * 6 - j); if (h > 0) inner += R(-140, 30 - j * 22 - 22 * h, 280, 22 * h, j % 2 ? "#f4efe2" : "#e8e1d0", 1.4); }
  for (var c = 0; c < 6; c++) { var ph2 = (t * 0.7 + c / 6) % 1; inner += op(1 - ph2, R(-110 + c * 44, -140 + ph2 * 100, 10, 10, "#fff", 1.2)); }
  s += inset(q[0] + 10, q[1] - 100, 62, G(0, 0, 0.4, inner), (u - 0.6) / 0.4) + stTag("كربونات الكالسيوم", q[0] + 10, q[1] - 178, (u - 0.8) / 0.4, BLUE);
  return s;
});
// 14: الكالسيوم من الأكل ومن العضم
shot(14, camMove([340, 600, 1.0], [340, 600, 1.04]), function (u, d, t) {
  var bones = "";
  var bk = ease((u - 2.2) / 0.5);
  [[-8, 0], [22, 0]].forEach(function (q) { bones += op(bk, line(q[0], -62, q[0] + 6, -10, "#fff", 8) + line(q[0], -62, q[0], -110, "#fff", 10)); });
  bones += op(bk * (0.5 + 0.5 * Math.sin(t * 6)), circle(4, -90, 26, "none", false, 0) + '<circle cx="4" cy="-90" r="30" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="5 5"/>');
  var path1 = [[150, -280], [110, -240], [80, -200], [40, -170], [-30, -120], [-60, -104]], path2 = [[4, -100], [-20, -100], [-50, -100]];
  var fl = op(ease((u - 0.6) / 0.5), flow(path1, t, 6, CAL, 0.5, 3.4)) + op(bk, flow(path2, t, 4, "#fff", 0.6, 3.4, 1, ORANGE));
  var s = henSec(t, { hl: 3, egg: 0.75, ovary: 1, extra: fl, bones: "", peck: true });
  // العضم فوق الفرخة (بنفس إحداثياتها)
  s += G(HX, HY, HS, bones);
  // طبق الأكل
  s += E(640, HY - 10, 80, 18, "#9a6a3e", 2.4); for (var i = 0; i < 9; i++) s += grain(590 + i * 12, HY - 22 + Math.sin(i) * 3, 5);
  s += label(620, HY - 30, 540, 300, "أكلها", OLIVE, ease((u - 0.8) / 0.6), 28) + label(HX + 4 * HS, HY - 90 * HS, 270, 300, "عضمها", ORANGE, ease((u - 2.4) / 0.6), 28);
  return s;
});
// 15: المسام: دايرة تكبير على القشرة وفقاعات هوا بتعدي
shot(15, camMove([320, 560, 1.0], [320, 560, 1.08]), function (u, d, t) {
  var s = paper() + eggOut(320, 760, 130, -90, SHELLW, t);
  var inner = paper() + R(-200, -200, 400, 400, "#f4efe2", 0);
  for (var i = 0; i < 7; i++) { var x = -150 + i * 50; inner += R(x - 5, -200, 10, 400, "#cdbf9f", 1.2); }
  inner += R(-200, 60, 400, 200, "#e4f0ee", 1.6);
  for (var j = 0; j < 7; j++) { var ph = (t * 0.6 + j / 7) % 1, x2 = -150 + j * 50; inner += op(Math.sin(ph * Math.PI), circle(x2, lerp(-180, 160, ph), 7, "#cfe7f2", false, 1.4)); }
  s += inset(320, 420, 170, inner, (u - 0.2) / 0.4) + line(320, 590, 320, 650, INK, 2.4);
  s += numBox("آلاف المسام", 320, 200, (u - 1.0) / 0.4, 22);
  s += op(ease((u - 2.4) / 0.5), G(320, 770, 0.9, E(0, 10, 50, 40, "#f6dd76", 2) + circle(30, -24, 26, "#f6dd76", false, 2) + shape("M54 -26 L68 -22 L54 -18 Z", BEAK, false, 1.4) + circle(36, -30, 3, INK, false, 0)));
  return s;
});
// 16: اللون: بيضة بتتلوّن بني، وجنبها فرخة بيضا وبيضتها
shot(16, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = barn(t), ck = ease((u - 0.3) / 1.4);
  s += hen(170, HY, 1.0, t, { col: HENW, colD: HENWD }) + hen(470, HY, 1.0, t, {});
  s += eggOut(170, 520, 70, -90, SHELLW, t) + eggOut(470, 520, 70, -90, mixC(SHELLW, SHELLB, ck), t);
  if (ck < 1) { var bx = 470 + Math.sin(t * 6) * 40, by = lerp(600, 450, ck); s += G(bx, by, 1, R(-6, 0, 12, 70, "#9a6a3e", 2) + shape("M-10 0 L10 0 L6 -22 L-6 -22 Z", SHELLB, false, 1.8), 20); }
  s += tag("أبيض", 170, 360, (u - 1.8) / 0.4, GREY, 26) + tag("بني", 470, 360, (u - 1.4) / 0.4, ORANGE, 26);
  return s;
});
// 17: طبقة الورنيش، والميكروبات بتخبط وترجع
shot(17, camMove([320, 560, 1.0], [320, 560, 1.08]), function (u, d, t) {
  var s = paper(), k = ease((u - 0.3) / 1.0), sz = 170;
  s += eggOut(320, 600, sz, -90, SHELLB, t);
  s += G(320, 600, 1, '<path d="' + eggD(sz + 8) + '" fill="none" stroke="#9fd3ea" stroke-width="10" stroke-dasharray="' + f(1200 * k) + ' 1200" opacity=".8"/>', -90);
  s += op(k * (0.5 + 0.5 * Math.sin(t * 3)), G(320, 600, 1, '<path d="M-110 -40 q20 -40 70 -50" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/>', -90));
  var gk = ease((u - 1.4) / 0.4);
  for (var i = 0; i < 5; i++) { var a = i / 5 * 6.28 + 0.4, ph = Math.abs(Math.sin(t * 1.6 + i)), rr = lerp(310, 240, ph); s += op(gk, germ(320 + Math.cos(a) * rr * 0.8, 600 + Math.sin(a) * rr, 16, t, ["#6b7d3c", "#46698a", "#8a5fa8"][i % 3], i % 2 ? "b" : "v")); }
  s += label(320 + 150, 600 - 60, 540, 250, "الورنيش", BLUE, ease((u - 0.8) / 0.6), 26);
  return s;
});
// 18: البيضة نازلة بالطرف المدبب، وبعدين بتلف وتطلع بالعريض
var VQ = OW(0.93);
shot(18, camMove([VQ[0] + 30, VQ[1], 2.0], [VQ[0] + 10, VQ[1] + 10, 2.1]), function (u, d, t) {
  var p = lerp(0.84, 0.95, ease((u - 0.2) / 1.6)), rot = 180 * ease((u - 2.4) / 1.0), s = henSec(t, { hl: 4, egg: p, eggRot: rot, ovary: 1 });
  var e = OW(p);
  if (u < 2.3) s += op(ease((u - 0.3) / 0.4), circle(e[0] + Math.cos(ovAng(p) / 57.3) * 36, e[1] + Math.sin(ovAng(p) / 57.3) * 36, 12, "none", false, 0) + '<circle cx="' + f(e[0] + Math.cos(ovAng(p) / 57.3) * 34) + '" cy="' + f(e[1] + Math.sin(ovAng(p) / 57.3) * 34) + '" r="12" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>') + stTag("المدبب", e[0] + 10, e[1] - 60, (u - 0.4) / 0.4, ORANGE);
  else s += op(ease((u - 2.4) / 0.4), '<path d="M' + f(e[0] - 50) + ' ' + f(e[1]) + ' A50 50 0 1 1 ' + f(e[0]) + ' ' + f(e[1] + 50) + '" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-dasharray="8 6"/>') + stTag("العريض", e[0] - 10, e[1] - 64, (u - 3.4) / 0.4, OLIVE);
  return s;
});
// 19: الرحلة كلها ٢٥ ساعة، والبيضة نزلت في العش وصفارة جديدة بتنزل
shot(19, camMove([290, 600, 0.95], [290, 600, 0.98]), function (u, d, t) {
  var p2 = lerp(0, S_INF * 0.8, ease((u - 2.6) / 2.0)), s = henSec(t, { egg: u > 2.4 ? p2 : null, ovary: 1, xr: 1 });
  var ek = ease((u - 0.2) / 0.8), eq = W([-140, -120]);
  s += eggOut(lerp(eq[0], eq[0] - 40, ek), lerp(eq[1], HY - 30, ek), 34, lerp(180, 160, ek), SHELLB, t);
  s += numBox("٢٥ ساعة", 320, 230, (u - 0.8) / 0.4, 26) + bigClock(130, 230, 40, t, 8, (u - 0.6) / 0.4);
  s += tag("صفارة جديدة", 480, 330, (u - 3.0) / 0.4, OLIVE, 24);
  return s;
});
// 20: فرخة قاعدة على البيض لوحدها، والديك عليه ✗
shot(20, camMove([320, 560, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var s = barn(t) + nest(200, HY - 20, 1);
  for (var i = 0; i < 3; i++) s += eggOut(150 + i * 50, HY - 40, 22, -80 + i * 20, SHELLB, t);
  s += hen(220, HY - 40, 1.0, t, { sit: 1 });
  var rk = pop((u - 0.8) / 0.4); if (rk > 0) s += G(500, HY, rk, hen(0, 0, 0.95, t, { rooster: 1, col: "#c56a2c", colD: "#8f4a1e" }));
  s += crossMark(500, HY - 200, 1.4, (u - 1.6) / 0.4);
  s += tag("مش ملقّح", 320, 300, (u - 3.0) / 0.4, ORANGE, 30);
  return s;
});
// 21: الفرخة البرية في غابة في آسيا، وعدد قليل من البيض
shot(21, camMove([320, 560, 1.0], [320, 580, 1.08]), function (u, d, t) {
  var s = paper() + R(-600, -600, 1840, 1530, "#dfe8cf", 0) + R(-600, 930, 1840, 600, "#9fae7a", 0) + '<rect x="-600" y="930" width="1840" height="600" fill="url(#hatch)" opacity=".4"/>' + line(-600, 930, 1240, 930, INK, 3);
  s += tree(80, 930, 1.3, t) + tree(560, 930, 1.5, t) + tree(330, 930, 1.0, t) + fern(40, 940, 1.2, t) + fern(600, 945, 1.1, t);
  s += hen(300, 930, 1.05, t, { jungle: 1, peck: u > 2 });
  var n = counter(u, 1.2, 3.0, 0, 15), ek = ease((u - 1.0) / 1.0);
  for (var i = 0; i < 4; i++) s += op(ek, eggOut(470 + i * 34, 920, 16, -80, "#f1e2c8", t));
  s += numBox("١٠ - ١٥ بيضة في السنة", 320, 250, (u - 2.0) / 0.4, 22) + tag("آسيا", 120, 360, (u - 0.5) / 0.4, OLIVE, 26);
  return s;
});
// 22: فرخة البيض النهاردة: البيض بيتكوّم والعداد بيوصل تلتمية
shot(22, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = barn(t) + hen(140, HY, 1.0, t, { col: HENW, colD: HENWD }), n = counter(u, 0.3, d - 0.6, 0, 300), m = Math.ceil(n / 300 * 60);
  for (var i = 0; i < m; i++) { var row = Math.floor(i / 10), col = i % 10; s += eggOut(300 + col * 30 + (row % 2) * 15, HY - 20 - row * 34, 15, -90, i % 3 ? SHELLB : SHELLW, t); }
  s += numBox(ar(n) + " بيضة في السنة", 320, 250, 1, 26);
  return s;
});
// 23: مشهد المتابعة: كارت الصفحة، لايك وبعدين متابعة
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.0, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.0) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.1) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
function germ(x, y, r, t, col, kind, k) {
  k = k == null ? 1 : pop(k); if (k <= 0) return ""; var g = "", a = t * 40;
  if (kind === "b") { g = '<rect x="' + f(-r * 1.6) + '" y="' + f(-r * 0.7) + '" width="' + f(r * 3.2) + '" height="' + f(r * 1.4) + '" rx="' + f(r * 0.7) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="2"/>'; for (var i = 0; i < 3; i++) g += '<path d="M' + f(-r * 1.6) + ' ' + f(-r * 0.3 + i * r * 0.3) + ' q' + f(-r * 0.5) + ' ' + f(r * 0.2 * Math.sin(t * 6 + i)) + ' ' + f(-r) + ' 0" stroke="' + INK + '" stroke-width="1.4" fill="none"/>'; return G(x, y, k, g, Math.sin(t * 2 + x) * 15); }
  if (kind === "c") { for (var j = 0; j < 4; j++) g += circle((j - 1.5) * r * 1.5, Math.sin(j * 1.3 + t * 3) * r * 0.25, r * 0.8, col, false, 1.6); return G(x, y, k, g, Math.sin(t + y) * 20); }
  for (var q = 0; q < 10; q++) { var b = q * 36 * Math.PI / 180; g += line(Math.cos(b) * r, Math.sin(b) * r, Math.cos(b) * r * 1.4, Math.sin(b) * r * 1.4, INK, 2) + circle(Math.cos(b) * r * 1.45, Math.sin(b) * r * 1.45, r * 0.16, col, false, 1.2); }
  g += circle(0, 0, r, col, false, 2.2) + circle(0, 0, r * 0.55, "none", false, 1.2) + '<path d="M' + f(-r * 0.5) + ' ' + f(-r * 0.2) + ' q' + f(r * 0.5) + ' ' + f(-r * 0.4) + ' ' + f(r) + ' 0" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>';
  return G(x, y, k, g, a);
}
