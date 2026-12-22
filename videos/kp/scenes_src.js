
// ══ أدوات فيديو جلد الوزة ═══════════════════════════════════
var KER = "#ecd27a", KERD = "#c9a94a", BUMP = "#f0b39a", WARM = "#f2a33a";
var KX = [80, 200, 320, 440, 560];   // البصيلات في القطاع
// الست رقم ٢ بألوان تانية: o.old شعر رمادي (مامتها)، o.coat بلوزة بيضا (دكتورة)
function mamaV(x, t, o) {
  o = o || {}; var h1 = HAIRS, h2 = HAIRS2, b1 = BLOUSE, b2 = BLOUSED;
  if (o.old) { HAIRS = "#a39b92"; HAIRS2 = "#837b72"; BLOUSE = "#8f8fb8"; BLOUSED = "#6f6f98"; }
  if (o.coat) { BLOUSE = "#f7f7f2"; BLOUSED = "#d9d9d2"; }
  var s = stand(x, t, o);
  HAIRS = h1; HAIRS2 = h2; BLOUSE = b1; BLOUSED = b2;
  return s;
}
function circD(cx, cy, r) { return "M" + f(cx - r) + " " + f(cy) + " A" + f(r) + " " + f(r) + " 0 1 0 " + f(cx + r) + " " + f(cy) + " A" + f(r) + " " + f(r) + " 0 1 0 " + f(cx - r) + " " + f(cy) + " Z"; }
// حباية واحدة على سطح الجلد من بره: قبة وردي وفي نصها نقطة كيراتين
function bumpDot(x, y, k, red) { if (k <= 0) return ""; var s = ""; if (red) s += E(x, y, 15 * k, 12 * k, RED, 0, ' opacity="' + f(0.45 * red) + '"'); return s + E(x, y, 8 * k, 7 * k, BUMP, 1.4) + circle(x - 1, y - 1, 2.6 * k, KERD, false, 0); }
// دايرة جلد من بره (عدسة): n حباية، k نسبة الظاهر منهم، red احمرار
function patch(x, y, r, n, t, o) {
  o = o || {}; var k = o.k == null ? 1 : o.k, inner = '<rect x="' + f(x - r) + '" y="' + f(y - r) + '" width="' + f(2 * r) + '" height="' + f(2 * r) + '" fill="' + SKINB + '"/>';
  inner += '<path d="M' + f(x - r) + ' ' + f(y + r * 0.6) + ' Q' + f(x) + ' ' + f(y + r * 0.45) + ' ' + f(x + r) + ' ' + f(y + r * 0.7) + ' L' + f(x + r) + ' ' + f(y + r) + ' L' + f(x - r) + ' ' + f(y + r) + ' Z" fill="' + SKINS + '" opacity=".35"/>';
  for (var i = 0; i < n; i++) { var a = hsh(i + 3) * 6.283, d = Math.sqrt(hsh(i + 11)) * r * 0.85, bx = x + Math.cos(a) * d, by = y + Math.sin(a) * d; inner += bumpDot(bx, by, clamp(k * n - i) * (o.s || 1.4) * (1 + 0.04 * Math.sin(t * 3 + i)), o.red || 0); if (o.hair) inner += line(bx + 3, by - 2, bx + 9, by - 10, HAIRC, 1.6); }
  return clipD(circD(x, y, r), inner) + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
}
// عدسة مكبرة بإيد
function lens(x, y, r, t) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r + 8) + '" fill="none" stroke="' + INK + '" stroke-width="10"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r + 8) + '" fill="none" stroke="#9aa3ad" stroke-width="5"/>' + line(x + r * 0.72, y + r * 0.72, x + r * 1.25, y + r * 1.25, INK, 18) + line(x + r * 0.74, y + r * 0.74, x + r * 1.22, y + r * 1.22, "#7b5b3a", 11); }
// قطاع الجلد بالتقرن: o.ker كيراتين زيادة، o.plug سدادة، o.bump قبة، o.red احمرار، o.spots بقع غامقة، o.cream كريم، o.coil(j) شعرة ملفوفة، o.only رقم بصيلة واحدة بس عليها السدادة
function skinK(t, o) {
  o = o || {}; var s = paper(), red = clamp(o.red || 0), ker = clamp(o.ker || 0), EP = 44;
  s += R(-300, SK + EP, 1240, 200, DERM, 0, 0) + '<rect x="-300" y="' + (SK + EP) + '" width="1240" height="200" fill="url(#hatch)" opacity=".16"/>';
  s += R(-300, SK + 236, 1240, 320, FAT, 0, 0);
  for (var i = 0; i < 16; i++) s += E(-260 + i * 72 + (i % 2) * 20, SK + 284 + (i % 3) * 40, 34, 22, "#f7e6a8", 1.4);
  s += R(-300, SK, 1240, EP, EPI, 0, 0) + R(-300, SK, 1240, 9, "#e9ae8c", 0, 0);
  s += '<path d="M-300 ' + (SK + 130) + ' C0 ' + (SK + 110) + ' 300 ' + (SK + 150) + ' 940 ' + (SK + 120) + '" stroke="#c4544a" stroke-width="' + f(4 + red * 4) + '" fill="none" opacity=".75"/>';
  // حبيبات الكيراتين بتطلع لفوق في البشرة
  var nk = Math.round(10 + ker * 46);
  for (var q = 0; q < nk; q++) { var gx = -240 + hsh(q + 1) * 1120, gy = SK + EP - 4 - ((t * 7 + hsh(q + 7) * EP) % (EP - 8)); s += circle(gx, gy, 4.2 + 2 * hsh(q + 2), KER, false, 1.2); }
  s += line(-300, SK, 940, SK, INK, 2.6) + line(-300, SK + EP, 940, SK + EP, INK, 1.2, ' opacity=".5"');
  if (o.spots > 0) for (var m = 0; m < 6; m++) s += E(30 + m * 110 + hsh(m) * 30, SK + 14, 26 * clamp(o.spots * 1.3 - m * 0.08), 8, MEL, 0, ' opacity=".8"');
  for (var j = 0; j < KX.length; j++) {
    var x = KX[j], pl = (o.only == null || o.only === j) ? clamp(o.plug || 0) : 0, bp = o.bump == null ? clamp(pl * 2 - 1) : ((o.only == null || o.only === j) ? clamp(o.bump) : 0);
    if (red > 0) s += E(x, SK + 30, 70, 46, RED, 0, ' opacity="' + f(red * 0.5 * (0.5 + 0.5 * bp)) + '"');
    // البصيلة: قمع فوق، وماسورة لتحت، وبصلة
    s += '<path d="M' + f(x - 30) + ' ' + SK + ' L' + f(x - 12) + ' ' + (SK + 52) + ' L' + f(x - 12) + ' 800 L' + f(x + 12) + ' 800 L' + f(x + 12) + ' ' + (SK + 52) + ' L' + f(x + 30) + ' ' + SK + ' Z" fill="' + SHEATH + '" stroke="' + INK + '" stroke-width="1.6"/>';
    s += E(x, 815, 19, 21, BULB, 2) + E(x, 826, 8, 7, "#b8483e", 1.4);
    var coil = o.coil ? o.coil(j) : 0;
    if (coil) {   // شعرة ملفوفة زي الزنبرك تحت السدادة، بتزق لفوق
      var jig = Math.sin(t * 9) * 3 * coil, top = SK + 58 + jig, bot = 790;
      s += hairRoot(x, 806, 4.5) + line(x, 800, x, bot - 60, HAIRC, 4.5);
      var P = [], N = 70; for (var c = 0; c <= N; c++) { var a = c / N * 6.283 * 4.5, yy = lerp(bot - 60, top, c / N); P.push([x + Math.sin(a) * 9, yy + Math.cos(a) * 3]); }
      s += '<path d="' + smooth(P) + '" stroke="' + HAIRC + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
    } else if (!o.noHair) {
      var len = o.len == null ? 60 : o.len, tipY = pl > 0.5 ? SK + 10 : SK - len;
      s += hairRoot(x, 806, 4.5) + '<path d="M' + x + ' 806 L' + x + ' ' + f(tipY) + '" stroke="' + HAIRC + '" stroke-width="4.5" fill="none" stroke-linecap="round"/>';
    }
    // السدادة: بتتملى من تحت لفوق جوه القمع
    if (pl > 0) {
      var fy = SK + 52 - 52 * clamp(pl * 1.6), wl = lerp(12, 30, (SK + 52 - fy) / 52);
      s += '<path d="M' + f(x - wl) + ' ' + f(fy) + ' L' + f(x - 12) + ' ' + (SK + 52) + ' L' + f(x + 12) + ' ' + (SK + 52) + ' L' + f(x + wl) + ' ' + f(fy) + ' Z" fill="' + KER + '" stroke="' + KERD + '" stroke-width="1.6"/>';
      s += '<path d="M' + f(x - wl) + ' ' + f(fy) + ' L' + f(x - 12) + ' ' + (SK + 52) + ' L' + f(x + 12) + ' ' + (SK + 52) + ' L' + f(x + wl) + ' ' + f(fy) + ' Z" fill="url(#hatch)" opacity=".35"/>';
    }
    // القبة الخشنة فوق السطح
    if (bp > 0) {
      var bh = 26 * bp;
      s += '<path d="M' + f(x - 44) + ' ' + SK + ' C' + f(x - 34) + ' ' + f(SK - bh * 1.3) + ' ' + f(x + 34) + ' ' + f(SK - bh * 1.3) + ' ' + f(x + 44) + ' ' + SK + ' Z" fill="' + EPI + '" stroke="' + INK + '" stroke-width="2.2"/>';
      s += '<path d="M' + f(x - 20) + ' ' + f(SK - bh * 0.55) + ' C' + f(x - 14) + ' ' + f(SK - bh * 1.05) + ' ' + f(x + 14) + ' ' + f(SK - bh * 1.05) + ' ' + f(x + 20) + ' ' + f(SK - bh * 0.55) + ' L' + f(x + 30) + ' ' + SK + ' L' + f(x - 30) + ' ' + SK + ' Z" fill="' + KER + '" stroke="' + KERD + '" stroke-width="1.4"/>';
      for (var z = 0; z < 5; z++) { var zx = x - 16 + z * 8, zy = SK - bh * (0.85 + 0.12 * Math.sin(z * 2)); s += line(zx, zy, zx + 2, zy - 5 * bp, KERD, 1.6); }
    }
  }
  if (o.cream > 0) { var cw = ""; for (var w = -300; w <= 940; w += 20) cw += (w === -300 ? "M" : "L") + w + " " + f(SK - 14 - 4 * Math.sin(w * 0.05 + t * 2)); s += op(o.cream, '<path d="' + cw + ' L940 ' + SK + ' L-300 ' + SK + ' Z" fill="#fbfaf2" stroke="' + INK + '" stroke-width="1.6" opacity=".92"/>'); }
  return s;
}
function goose(x, y, s, t) {
  var b = Math.sin(t * 3) * 5, d = "";
  d += line(-14, 30, -20, 96, ORANGE, 6) + line(14, 30, 10, 96, ORANGE, 6) + shape("M-34 96 L-6 96 L-20 88 Z", ORANGE, false, 2) + shape("M-4 96 L24 96 L10 88 Z", ORANGE, false, 2);
  d += shape("M-96 -10 L-130 -30 L-110 4 Z", "#fbfaf2", false, 2.4);
  d += E(0, 0, 100, 52, "#fbfaf2", 2.6) + '<path d="M-60 -10 C-20 -40 40 -30 60 0 C30 10 -20 14 -60 -10 Z" fill="#e7e2d4" stroke="' + INK + '" stroke-width="2"/>';
  d += '<path d="M70 -20 C96 -60 84 -110 ' + f(100 + b) + ' -150" stroke="' + INK + '" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M70 -20 C96 -60 84 -110 ' + f(100 + b) + ' -150" stroke="#fbfaf2" stroke-width="24" fill="none" stroke-linecap="round"/>';
  d += circle(104 + b, -158, 22, "#fbfaf2", false, 2.4) + shape("M120 -164 L156 -154 L120 -146 Z", ORANGE, false, 2.2) + circle(110 + b, -164, 3.5, INK, false, 0);
  return G(x, y, s, d);
}
function goosePimple(x, y, s, t) { var d = ""; for (var i = 0; i < 9; i++) { var px = -60 + (i % 3) * 60, py = -60 + Math.floor(i / 3) * 60; d += bumpDot(px, py, 1.6 + 0.08 * Math.sin(t * 3 + i), 0); } return G(x, y, s, d); }
function balance(x, y, tilt, t, L, Rr) {
  var a = tilt * 0.35 + Math.sin(t * 2) * 0.02, dx = Math.cos(a) * 170, dy = Math.sin(a) * 170, d = "";
  d += shape("M-60 230 L60 230 L16 200 L16 0 L-16 0 L-16 200 Z", "#b98a54", true, 2.4) + circle(0, 0, 14, GOLD, false, 2.4);
  d += line(-dx, -dy, dx, dy, INK, 9) + line(-dx, -dy, dx, dy, GOLD, 5);
  [[-dx, -dy, L], [dx, dy, Rr]].forEach(function (p) { d += line(p[0], p[1], p[0] - 60, p[1] + 110, INK, 2) + line(p[0], p[1], p[0] + 60, p[1] + 110, INK, 2) + '<path d="M' + f(p[0] - 80) + ' ' + f(p[1] + 110) + ' Q' + f(p[0]) + ' ' + f(p[1] + 150) + ' ' + f(p[0] + 80) + ' ' + f(p[1] + 110) + ' Z" fill="' + METAL + '" stroke="' + INK + '" stroke-width="2.4"/>' + G(p[0], p[1] + 108, 1, p[2]); });
  return G(x, y, 1, d);
}
function womanI(s, col) { return G(0, 0, s, shape("M-34 0 L-14 -80 L14 -80 L34 0 Z", col, true, 2.4) + circle(0, -104, 22, SKINB, false, 2.4) + '<path d="M-24 -104 C-26 -140 26 -140 24 -104 L28 -70 L18 -80 L14 -110 C0 -120 -14 -112 -18 -96 L-22 -70 Z" fill="' + HAIRS + '" stroke="' + INK + '" stroke-width="1.8"/>'); }
function manI(s, col) { return G(0, 0, s, R(-26, -80, 52, 80, col, 2.4, 8) + circle(0, -104, 22, SKINB, false, 2.4) + '<path d="M-22 -110 C-20 -132 20 -132 22 -110 C10 -118 -10 -118 -22 -110 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.8"/>'); }
function dna(x, y, h, t, k) { if (k <= 0) return ""; var a = "", b = "", r = ""; for (var i = 0; i <= 40; i++) { var yy = y - h / 2 + h * i / 40 * clamp(k), ph = i * 0.42 + t * 2.2, x1 = x + Math.sin(ph) * 34, x2 = x - Math.sin(ph) * 34; a += (i ? "L" : "M") + f(x1) + " " + f(yy); b += (i ? "L" : "M") + f(x2) + " " + f(yy); if (i % 3 === 0) r += line(x1, yy, x2, yy, i % 2 ? ORANGE : BLUE, 3); } return r + '<path d="' + a + '" stroke="' + INK + '" stroke-width="5" fill="none"/><path d="' + b + '" stroke="' + INK + '" stroke-width="5" fill="none"/>'; }
function snow(x0, x1, y0, y1, t, n) { var s = ""; for (var i = 0; i < n; i++) { var x = x0 + hsh(i) * (x1 - x0) + Math.sin(t * 1.5 + i) * 10, y = y0 + ((t * 40 + hsh(i + 9) * (y1 - y0)) % (y1 - y0)); s += T("❄", x, y, 22, "#7fb6dc", 700); } return s; }
function hexM(x, y, r, col, rot) { var P = []; for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3 + (rot || 0); P.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); } return shape(poly(P) + " Z", col, false, 2.2); }
function germ(x, y, s, t) { var d = ""; for (var i = 0; i < 10; i++) { var a = i * 0.628 + t * 0.4; d += line(Math.cos(a) * 40, Math.sin(a) * 40, Math.cos(a) * 60, Math.sin(a) * 60, OLIVE, 4) + circle(Math.cos(a) * 62, Math.sin(a) * 62, 6, OLIVE, false, 2); } d += circle(0, 0, 44, "#a9c46a", true, 2.6) + circle(-12, -8, 7, "#7d9a42", false, 0) + circle(14, 10, 9, "#7d9a42", false, 0); return G(x, y, s, d, Math.sin(t * 2) * 8); }
function soap(x, y, s, t) { var d = R(-70, -34, 140, 68, "#bfe3f0", 2.6, 24) + '<rect x="-70" y="-34" width="140" height="68" rx="24" fill="url(#hatch)" opacity=".2"/>' + T("SOAP", 0, 10, 26, BLUE, 900); for (var i = 0; i < 5; i++) { var q = (t * 0.6 + i / 5) % 1; d += op(1 - q, '<circle cx="' + f(-40 + i * 20) + '" cy="' + f(-44 - q * 90) + '" r="' + f(8 + i % 3 * 3) + '" fill="#fff" stroke="' + BLUE + '" stroke-width="1.6" opacity=".8"/>'); } return G(x, y, s, d); }
function clock(x, y, r, t, sp) { var a = t * (sp || 2), d = circle(0, 0, r, "#fff", false, 3); for (var i = 0; i < 12; i++) { var b = i * Math.PI / 6; d += line(Math.cos(b) * r * 0.82, Math.sin(b) * r * 0.82, Math.cos(b) * r * 0.94, Math.sin(b) * r * 0.94, INK, 3); } d += line(0, 0, Math.sin(a) * r * 0.75, -Math.cos(a) * r * 0.75, ORANGE, 5) + line(0, 0, Math.sin(a / 12) * r * 0.5, -Math.cos(a / 12) * r * 0.5, INK, 6) + circle(0, 0, 6, INK, false, 0); return G(x, y, 1, d); }
function thermoM(x, y, k, lvl, col) { k = pop(k); if (k <= 0) return ""; var h = 200 * lvl, d = R(-16, -230, 32, 240, "#fff", 2.4, 16) + circle(0, 20, 28, col, false, 2.4) + R(-8, 10 - h, 16, h + 10, col, 0, 6); for (var i = 0; i < 5; i++) d += line(16, -190 + i * 45, 28, -190 + i * 45, INK, 2); return G(x, y, k, d); }
function bottle(x, y, s, col, txt, rot) { var d = R(-34, -90, 68, 150, "#fbfaf2", 2.6, 12) + R(-18, -118, 36, 30, col, 2.4, 4) + R(-34, -50, 68, 64, col, 2, 4) + T(txt, 0, -10, 13, "#fff", 900); return G(x, y, s, d, rot); }
function dropsOn(x0, x1, y0, y1, t, n, k) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < n; i++) s += op(k, dropS(x0 + hsh(i + 4) * (x1 - x0), y0 + hsh(i + 8) * (y1 - y0) + Math.sin(t * 2 + i) * 2, 0.32, "#cfe8f6")); return s; }
function handTap(x, y, s, rot) { return G(x, y, s, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), rot); }

// ══ المشاهد ═════════════════════════════════════════════════
// 0: الست قدام المراية رافعة دراعها، وعدسة على ضهر دراعها فيها الحبوب
shot(0, camMove([320, 600, 1.0], [320, 610, 1.08]), function (u, d, t) {
  var s = room(t) + R(60, 380, 150, 420, "#dfeaf0", 3, 70) + '<rect x="60" y="380" width="150" height="420" rx="70" fill="url(#glass)" opacity=".5"/>' + line(90, 440, 120, 410, "#fff", 6, ' opacity=".7"');
  s += stand(260, t, { hand: [20 + Math.sin(t * 2) * 4, -420] });
  var ex = 260 + 10, ey = FL - 470;
  s += op(ease((u - 0.6) / 0.4), line(ex, ey, 420, 470, INK, 2, ' stroke-dasharray="8 6"'));
  s += pbub(490, 450, (u - 0.7) / 0.4, patch(0, 0, 100, 22, t, { hair: 1 }));
  return s + tag("جلد الوزة", 490, 620, (u - 2.2) / 0.3, ORANGE, 28) + qMark(150, 300, (u - 3.4) / 0.4, t, 0.6);
});
// 1: الليفة بتدعك والحبوب لسه موجودة
shot(1, camMove([320, 620, 1.05], [320, 620, 1.12]), function (u, d, t) {
  var s = paper() + armSide(t, { bump: 1, red: 0.25 + 0.2 * Math.sin(t * 6) });
  s += loofah(260 + Math.sin(u * 7) * 150, 600, 1.1, t);
  return s + pbub(470, 360, (u - 0.6) / 0.3, patch(0, 0, 90, 16, t, { red: 0.3 })) + qMark(170, 360, (u - 1.2) / 0.4, t, 0.7);
});
// 2: اسمها التقرن الشعري: وزة، وجلد بحبوب
shot(2, camMove([320, 600, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var s = paper() + nb("التقرن الشعري", 320, 300, (u - 0.2) / 0.3, 30);
  s += pbub(190, 620, (u - 1.6) / 0.4, goose(0, 0, 0.95, t)) + pbub(470, 600, (u - 2.0) / 0.4, patch(0, 0, 100, 20, t, {}));
  return s + tag("جلد الوزة", 190, 800, (u - 2.0) / 0.3, ORANGE, 26) + tag("جلد الفرخة", 470, 800, (u - 3.0) / 0.3, ORANGE, 26);
});
// 3: ٤ من كل ١٠ كبار
shot(3, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = paper(), k = counter(u, 1.0, 2.6, 0, 4);
  for (var i = 0; i < 10; i++) { var x = 120 + (i % 5) * 100, y = 560 + Math.floor(i / 5) * 200, on = i < k; s += pbub(x, y, (u - 0.1 - i * 0.06) / 0.3, figure(0, 0, 0.9, t + i, on ? ORANGE : PUTTY)); }
  return s + numBox(ar(k * 10) + "٪", 320, 320, (u - 0.8) / 0.3, 34) + tag("من الكبار", 320, 900, (u - 2.4) / 0.3, BLUE, 26);
});
// 4: الستات أكتر: الميزان بيميل ناحية الست
shot(4, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var tl = -ease((u - 0.3) / 0.8);
  return paper() + balance(320, 460, tl, t, womanI(0.9, BLOUSE), manI(0.9, "#5b7fa3")) + tag("الستات", 150, 330, (u - 0.4) / 0.3, ORANGE, 26) + tag("الرجالة", 490, 330, (u - 0.8) / 0.3, BLUE, 26);
});
// 5: ندخل جوه الجلد: دايرة بتكبر من الدراع لحد القطاع
shot(5, camMove([320, 620, 1.0], [320, 680, 1.15]), function (u, d, t) {
  var r = lerp(30, 900, ease((u - 0.2) / 0.9)), s = paper() + armSide(t, { bump: 1 });
  s += clipD(circD(320, 640, r), skinK(t, { plug: 1, only: 2 }));
  if (r < 860) s += '<circle cx="320" cy="640" r="' + f(r) + '" fill="none" stroke="' + INK + '" stroke-width="5"/>';
  return s + tag("جوه الجلد", 320, 400, (u - 0.5) / 0.3, BLUE, 28);
});
// 6: كل شعراية طالعة من البصيلة
shot(6, camMove([320, 640, 1.05], [320, 720, 1.3]), function (u, d, t) {
  var s = skinK(t, {}) + ring(320, 740, 70, t, ease((u - 1.0) / 0.8));
  return s + label(332, 812, 210, 930, "البصيلة", OLIVE, ease((u - 1.4) / 0.5), 22) + label(326, SK - 40, 420, 470, "شعراية", INK, ease((u - 0.3) / 0.5), 24);
});
// 7: البشرة بتعمل كيراتين يحميها
shot(7, camMove([320, 640, 1.3], [320, 650, 1.45]), function (u, d, t) {
  var s = skinK(t, { ker: 0.35 });
  var sh = pbub(500, 500, (u - 1.8) / 0.4, shape("M0 -56 L44 -40 C44 10 24 40 0 56 C-24 40 -44 10 -44 -40 Z", OLIVE, true, 2.6) + '<path d="M-16 0 L-4 14 L18 -14" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>');
  return s + sh + label(180, SK + 26, 170, 500, "الكيراتين", WARM, ease((u - 0.8) / 0.5), 26);
});
// 8: الكيراتين بيتعمل زيادة
shot(8, camMove([320, 650, 1.4], [320, 650, 1.3]), function (u, d, t) {
  var k = ease((u - 0.6) / 1.8), s = skinK(t, { ker: 0.35 + 0.65 * k });
  s += op(k, arrows(t, 470, SK + 20, 470, SK - 140, 3, WARM, 50));
  return s + tag("زيادة", 470, 470, (u - 1.6) / 0.3, ORANGE, 30);
});
// 9: الكيراتين بيتجمع ويسد فتحة البصيلة
shot(9, camMove([320, 660, 1.3], [320, 680, 1.75]), function (u, d, t) {
  var p = ease((u - 0.4) / 2.0), s = skinK(t, { ker: 1, plug: p * 0.62, bump: 0, only: 2 });
  for (var i = 0; i < 8; i++) { var q = wrap(t * 0.6 + i / 8, 0, 1), sx = i % 2 ? 150 : 490, gx = lerp(sx, 320 + (i % 2 ? -8 : 8), q), gy = lerp(SK + 22, SK + 30, q); s += op(1 - p * 0.8, circle(gx, gy, 4.5, KER, false, 1.2)); }
  return s + label(320, SK + 20, 400, 560, "سدادة", WARM, ease((u - 2.0) / 0.5), 22);
});
// 10: السدادة بتعمل حباية خشنة، وحواليها احمرار
shot(10, camMove([320, 640, 1.55], [320, 620, 1.2]), function (u, d, t) {
  var b = ease((u - 0.2) / 1.2), rd = ease((u - 2.2) / 1.0), s = skinK(t, { ker: 0.8, plug: lerp(0.62, 1, b), bump: b, red: rd });
  return s + label(320, SK - 30, 350, 470, "حباية خشنة", ORANGE, ease((u - 1.0) / 0.5), 20) + tag("احمرار", 220, 470, (u - 2.6) / 0.3, BEAM, 26);
});
// 11: وراثي: الست ومامتها، وبينهم DNA
shot(11, camMove([320, 620, 1.0], [320, 620, 1.05]), function (u, d, t) {
  var s = room(t) + mamaV(150, t, { old: 1, smile: 1, hand: [60, -200] }) + flip(470, mamaV(470, t, { smile: 1, hand: [60, -200] }));
  s += dna(320, 560, 300, t, ease((u - 0.6) / 1.0));
  s += pbub(150, 280, (u - 1.6) / 0.3, patch(0, 0, 50, 8, t, {})) + pbub(470, 280, (u - 2.0) / 0.3, patch(0, 0, 50, 8, t, {}));
  return s + tag("وراثي", 320, 360, (u - 0.4) / 0.3, ORANGE, 30);
});
// 12: الشتا ناشف بيزوده، والصيف بيهديه
shot(12, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = paper() + R(-300, 200, 620, 900, "#e4eef4", 0, 0) + R(320, 200, 620, 900, "#fbefd6", 0, 0) + line(320, 200, 320, 1045, INK, 3);
  s += snow(20, 300, 220, 980, t, 14) + sunS(470, 340, 52, t);
  var w = ease((u - 0.4) / 1.4), su = ease((u - 1.4) / 0.8);
  s += patch(165, 640, 110, 22, t, { k: 0.4 + 0.6 * w, red: 0.35 * w }) + patch(475, 640, 110, 22, t, { k: 1 - 0.75 * su });
  return s + tag("الشتا", 165, 300, (u - 0.2) / 0.3, BLUE, 28) + tag("ناشف", 165, 850, (u - 1.2) / 0.3, ORANGE, 26) + tag("الصيف", 475, 850, (u - 1.4) / 0.3, OLIVE, 28);
});
// 13: الهرمونات: البلوغ والحمل
shot(13, camMove([320, 620, 1.0], [320, 620, 1.05]), function (u, d, t) {
  var s = room(t) + stand(200, t, { hand: [70, -210] });
  for (var i = 0; i < 7; i++) { var a = t * 0.7 + i * 0.9, x = 220 + Math.cos(a) * 150, y = 480 + Math.sin(a * 1.3) * 160; s += op(ease((u - 0.3 - i * 0.1) / 0.3), hexM(x, y, 18, i % 2 ? "#e7a0b4" : "#c9a7e0", t + i)); }
  s += pbub(470, 640, (u - 1.0) / 0.3, patch(0, 0, 90, 18, t, { k: 0.3 + 0.7 * ease((u - 1.4) / 1.4) }));
  return s + tag("الهرمونات", 220, 300, (u - 0.2) / 0.3, BLUE, 26) + tag("البلوغ", 470, 470, (u - 1.6) / 0.3, ORANGE, 24) + tag("الحمل", 470, 820, (u - 2.2) / 0.3, ORANGE, 24);
});
// 14: مش عدوى ومش من قلة النضافة
shot(14, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = paper() + germ(180, 520, 1.3, t) + crossMark(180, 520, 1.6, (u - 0.6) / 0.3) + soap(470, 560, 1.3, t) + crossMark(470, 540, 1.6, (u - 1.6) / 0.3);
  return s + tag("مش عدوى", 180, 760, (u - 0.6) / 0.3, OLIVE, 26) + tag("مش وساخة", 470, 760, (u - 1.6) / 0.3, BLUE, 26);
});
// 15: الليفة الخشنة بتجرح الحبوب وبتسيب بقع غامقة
shot(15, camMove([320, 600, 1.1], [320, 620, 1.2]), function (u, d, t) {
  var r = ease((u - 0.4) / 1.4), sp = ease((u - 2.4) / 1.2), s = skinK(t, { ker: 0.7, plug: 1, red: 0.3 + 0.6 * r, spots: sp });
  s += loofah(320 + Math.sin(u * 6) * 220, SK - 50, 1.0, t) + crossMark(320, 400, 1.2, (u - 1.0) / 0.3);
  return s + tag("الليفة الخشنة", 320, 300, (u - 0.2) / 0.3, ORANGE, 26) + label(140, SK + 14, 170, 920, "بقع غامقة", MEL, ease((u - 2.8) / 0.5), 24);
});
// 16: شاور مية فاترة، ومدته قصيرة
shot(16, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = paper() + shower(170, 700, 2.0, t) + thermoM(430, 620, (u - 0.3) / 0.3, 0.45, WARM) + clock(430, 840, 70, t, 3);
  return s + tag("فاترة", 520, 380, (u - 0.6) / 0.3, WARM, 26) + crossMark(560, 470, 0.6, (u - 1.4) / 0.3) + T("سخنة", 560, 530, 22, BEAM, 800) + tag("قصيرة", 430, 960, (u - 2.0) / 0.3, BLUE, 26);
});
// 17: أول ٣ دقايق والجلد رطب: المرطب
shot(17, camMove([320, 620, 1.0], [320, 620, 1.06]), function (u, d, t) {
  var c = ease((u - 1.6) / 1.4), s = paper() + armSide(t, { bump: 1 }) + dropsOn(-60, 600, 560, 690, t, 10, 1 - c);
  s += op(c, E(260, 620, 60 + 200 * c, 30, "#fbfaf2", 1.6, ' opacity=".85"'));
  s += tubeC(lerp(560, 300, ease((u - 1.0) / 0.6)), 430, 0.8, "#7fb0d0", "CREAM", 60);
  var sec = Math.max(0, 180 - Math.floor(u * 40)), mm = Math.floor(sec / 60), ss = sec % 60;
  return s + numBox(ar(mm) + ":" + ar(ss < 10 ? "0" + ss : ss), 150, 330, (u - 0.2) / 0.3, 30) + tag("لسه رطب", 470, 860, (u - 0.6) / 0.3, BLUE, 26);
});
// 18: كريم يوريا ١٠–٢٠٪، أو لاكتيك أو سالسيليك
shot(18, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = paper() + pbub(190, 600, (u - 0.2) / 0.3, tubeC(0, 0, 1.4, "#5b9bd5", "UREA", -6)) + numBox("١٠–٢٠٪", 190, 860, (u - 1.0) / 0.3, 28);
  s += pbub(450, 470, (u - 2.4) / 0.3, bottle(0, 0, 1.2, "#e8a0b4", "LACTIC", 6)) + pbub(450, 760, (u - 3.2) / 0.3, bottle(0, 0, 1.2, "#7fae52", "SALICYLIC", -6));
  return s + tag("يوريا", 190, 330, (u - 0.4) / 0.3, BLUE, 26);
});
// 19: الكريم بيدوّب السدادة بالراحة
shot(19, camMove([320, 640, 1.2], [320, 660, 1.4]), function (u, d, t) {
  var p = ease((u - 0.6) / 1.8), s = skinK(t, { ker: 0.5, plug: 1 - p, bump: 1 - p, cream: 1, len: 50 * p });
  return s + label(320, SK - 10, 420, 470, "بيدوّبوا", BLUE, ease((u - 0.4) / 0.5), 26) + check(200, 480, (u - 2.4) / 0.3);
});
// 20: أربع أسابيع والجلد بينعم، ولو وقفتي بيرجع
shot(20, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var w = counter(u, 0.3, 2.0, 1, 4), back = ease((u - 2.6) / 0.8), k = 1 - ease((u - 0.3) / 1.8) + back;
  var s = paper() + cal2(320, 330, "أسبوع " + ar(w), (u - 0.1) / 0.3, 30) + patch(320, 640, 150, 26, t, { k: clamp(k) });
  s += op(back, arrow(500, 560, 520, 740, ORANGE, 6, 1)) + op(1 - back, check(500, 520, (u - 1.6) / 0.3));
  return s + tag("لو وقفتي", 320, 900, (u - 2.4) / 0.3, ORANGE, 26);
});
// 21: الدكتورة الجلدية: كريم ريتينويد أو ليزر للاحمرار
shot(21, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = room(t) + mamaV(150, t, { coat: 1, smile: 1, hand: [80, -240] }) + pbub(330, 300, (u - 0.3) / 0.3, G(0, 0, 0.7, medCard(0, 0, 1)));
  s += pbub(460, 450, (u - 1.4) / 0.3, bottle(0, 0, 1.3, "#c98ad6", "RETINOID", 0));
  var k = ease((u - 2.6) / 0.4); s += patch(460, 820, 90, 16, t, { red: 0.6 * (1 - ease((u - 3.0) / 1.0)) }) + beam(560, 660, 780, k, t, 20) + op(k, handpiece(560, 660, 0.6, 0, k, t));
  return s + tag("دكتورة جلدية", 150, 250, (u - 0.2) / 0.3, BLUE, 22);
});
// 22: جوه الحباية: شعرة ملفوفة زي الزنبرك ومحبوسة
shot(22, camMove([320, 640, 1.1], [320, 720, 2.0]), function (u, d, t) {
  var s = skinK(t, { ker: 0.6, plug: 1, coil: function (j) { return j === 2 ? 1 : 0; } });
  return s + label(330, 720, 250, 860, "ملفوفة زي الزنبرك", ORANGE, ease((u - 2.0) / 0.6), 18) + label(330, SK + 20, 250, 600, "محبوسة", BEAM, ease((u - 4.2) / 0.5), 18);
});
// 23: مشهد المتابعة: لايك، وبعدين متابعة
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.1, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35));
  var hp = ease((u - (tap - 0.7)) / 0.6) - ease((u - (tap + 0.3)) / 0.5), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += handTap(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.3) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.4) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
