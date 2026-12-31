// ══ رسومات «قشرة المهد»: بيبي بشعر خفيف وقشرة صفرا، قطاع فروة الراس scalp()، قشور، زيت، فرشة، شامبو، رغوة، ورق شجر ══
RM = "#7fb0d0"; RMD = "#5b8cb0"; RML = "#b4d3e6";   // أفرول أزرق
var CRK = 1, CROIL = 0, CRHAIR = 1, FL = ["#f3d97c", "#e9c45c", "#f8e8a8", "#deb14a"], FLO = ["#e3ad3a", "#d69a2a", "#eec25a", "#c98a20"], HORM = "#9a62b8", OILC = "#f2b93a", BHAIR = "#a9794f";
function head0(k, oil, hair) { CRK = k == null ? 1 : k; CROIL = oil || 0; CRHAIR = hair == null ? 1 : hair; }
function poly7(r, sd) { var s = "", i; for (i = 0; i < 7; i++) { var a = i / 7 * 6.283 + sd, q = r * (.72 + .42 * hash(sd * 7 + i * 3.1)); s += (i ? " L" : "M") + f(Math.cos(a) * q) + " " + f(Math.sin(a) * q * .82); } return s + " Z"; }
function flk(x, y, r, i, o) { o = o || {}; var c = o.oil > .02 ? mix(FL[i % 4], FLO[i % 4], o.oil) : FL[i % 4], d = poly7(r, i * 1.37); return GG(x, y, 1, '<path d="' + d + '" transform="translate(2 3)" fill="#8a6420" opacity=".45"/><path d="' + d + '" fill="' + c + '" stroke="#8a6420" stroke-width="' + f(Math.max(1.3, r * .07)) + '" stroke-linejoin="round"/>' + P_("M" + f(-r * .45) + " " + f(-r * .2) + " Q" + f(-r * .1) + " " + f(-r * .5) + " " + f(r * .35) + " " + f(-r * .3), "#fff8da", Math.max(1.4, r * .1), ' opacity="' + f(.75 + .25 * (o.oil || 0)) + '"'), o.rot || 0); }
// بقعة قشور بيضاوية. k نسبة اللي موجود، gone(x,y,i) => 0..1 بتطير، fly اتجاه الطيران
function crust(cx, cy, rx, ry, r, n, k, o) {
  o = o || {}; var s = "", i; for (i = n - 1; i >= 0; i--) {
    if (o.seq ? i > k * n : hash(i * 3.7 + 1) > k) continue; var a = i * 2.39996, q = Math.sqrt((i + .5) / n), x = cx + Math.cos(a) * q * rx, y = cy + Math.sin(a) * q * ry, z = o.gone ? clamp(o.gone(x, y, i)) : 0;
    if (z >= 1) continue; s += z > 0 ? op(1 - z * z, GG(x + (o.fx || 60) * z * (.5 + hash(i)), y - 90 * z * hash(i + 4) + 130 * z * z, 1, flk(0, 0, r * (.8 + .4 * hash(i + 2)), i, o), 200 * z * (hash(i) - .5))) : flk(x, y, r * (.8 + .4 * hash(i + 2)), i, o);
  } return s;
}
function wisps(cx, cy, rx, ry, n, L, w) { var s = "", i; for (i = 0; i < n; i++) { var a = i * 2.39996 + .4, q = Math.sqrt((i + .5) / n), x = cx + Math.cos(a) * q * rx, y = cy + Math.sin(a) * q * ry; s += "M" + f(x) + " " + f(y) + " q" + f((x - cx) * .08 + 3) + " " + f(-L * .5) + " " + f((x - cx) / rx * L * .7 + 3) + " " + f(-L * .8 + Math.abs(y - cy) * .05) + " "; } return P_(s, BHAIR, w, ' opacity=".8"'); }

// ── نفس الرؤوس القديمة بس بشعر خفيف وقشرة ──
var headS0 = headS;
headS = function (t, k, m, o) {
  var D = mp(HSR, HSF, k), s = headS0(t, k, m, o), a = s.indexOf("<clipPath"), g = PF(D, SKINB, 2.4) + hat(D, .2) + '<path d="' + D + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>', e = s.indexOf('<path d="M-14 -44');
  return g + clipD(D, wisps(-22, -96, 62, 44, 34 + 40 * (CRHAIR - 1), 15, 2.2)) + crust(-6, -132, 50, 17, 11, 34, CRK, { oil: CROIL }) + s.slice(e).split(HRFL).join(BHAIR);
};
var FC2 = "M0 -172 C86 -172 130 -104 121 -26 C124 2 126 22 118 46 C104 92 58 118 0 118 C-58 118 -104 92 -118 46 C-126 22 -124 2 -121 -26 C-130 -104 -86 -172 0 -172 Z", faceF0 = faceF;
faceF = function (t, o) {
  o = o || {}; var fc = FC; FC = FC2; var s = faceF0(t, o); FC = fc;
  var a = s.indexOf('<path d="M-160 -180'), b = s.indexOf("</g>", a); s = s.slice(0, a) + wisps((o.turn || 0) * 20, -92, 104, 74, 46 + Math.round(60 * (CRHAIR - 1)), 24, 2.8) + s.slice(b); s = s.split(HRFL).join(BHAIR);
  return s + (o.nocr ? "" : crust((o.turn || 0) * 24, -122, 86, 48, 17, 60, CRK, { oil: CROIL, gone: o.gone, fx: o.fx }) + (o.spread ? crust(-52, -34, 26, 9, 8, 9, 1) + crust(52, -34, 26, 9, 8, 9, 1) + crust(74, 44, 24, 18, 9, 14, 1) + crust(-76, 40, 24, 18, 9, 14, 1) : ""));
};
// راس من فوق: جلد وشعر خفيف وقشرة. o: k، gone، fx، red، oil، hairL
function topH(x, y, s, t, o) {
  o = o || {}; var D = TR0, g = E(-160, -26, 20, 36, SKINB, 3) + E(160, -26, 20, 36, SKINB, 3) + P_("M-166 -44 q-8 18 2 36 M166 -44 q8 18 -2 36", "#b5765a", 3) + PF("M-24 -172 C-20 -216 20 -216 24 -172 Z", SKINB, 3) + PF(D, SKINB, 3.6) + hat(D, .2), h = "", i, HL = o.hairL || 1;
  g += clipD(D, '<ellipse cx="60" cy="120" rx="130" ry="90" fill="#dd9f7c" opacity=".28"/>');
  for (i = 0; i < 130; i++) { var a = i * 2.39996, q = Math.sqrt((i + 1) / 130), hx = Math.cos(a) * q * 146, hy = 24 + Math.sin(a) * q * 158, L = 24 * HL; if (hy < -128) continue; h += "M" + f(hx) + " " + f(hy) + " q" + f(-Math.sin(a) * L * .5 + Math.cos(a) * L * .4) + " " + f(Math.cos(a) * L * .5 + Math.sin(a) * L * .4) + " " + f(-Math.sin(a) * L * .6 + Math.cos(a) * L) + " " + f(Math.cos(a) * L * .6 + Math.sin(a) * L) + " "; }
  g += clipD(D, P_(h, BHAIR, 3 + (HL - 1) * 1.4, ' opacity=".85"'));
  if (o.red) g += clipD(D, glowC(0, 26, 168 + 8 * Math.sin(t * 6), "gR", o.red));
  g += crust(0, 28, 106 * (o.rk || 1), 112 * (o.rk || 1), 24, 74, o.k == null ? 1 : o.k, { oil: o.oil || 0, gone: o.gone, fx: o.fx, seq: o.seq });
  return GG(x, y, s, g + (o.over || ""), o.rot || 0);
}

// ── قطاع فروة الراس: 3 بصيلات كبار بغدد دهنية ──
var SY = 560, SX = [88, 320, 552];
function plate(x, y, w, h, rot, i, oil) { var c = mix(FL[i % 4], FLO[i % 4], oil || 0), D = "M" + -w + " 0 C" + f(-w * .5) + " " + -h + " " + f(w * .4) + " " + f(-h * 1.1) + " " + w + " -2 L" + f(w * .92) + " 8 C" + f(w * .4) + " " + f(-h * 1.1 + 13) + " " + f(-w * .4) + " " + f(-h + 13) + " " + f(-w * .94) + " 9 Z"; return GG(x, y, 1, '<path d="' + D + '" fill="' + c + '" stroke="#7a5818" stroke-width="2.4" stroke-linejoin="round"/>' + P_("M" + f(-w * .6) + " " + f(-h * .48) + " Q" + f(-w * .1) + " " + f(-h * 1.0) + " " + f(w * .4) + " " + f(-h * .7), "#fff8da", 2.4), rot); }
function hormD(x, y, r) { return circle(x, y, r, HORM, false, 2.2) + circle(x - r * .3, y - r * .3, r * .28, "#ecd6f7", false, 0).replace("/>", ' style="stroke:none"/>'); }
function gland(x, y, d, k, glow, t, i) { var g = "", P = [[0, 0, 27], [32, -16, 24], [34, 22, 25], [62, 2, 24], [10, 38, 22], [58, 38, 20], [12, -34, 19]]; if (glow > 0) g += '<circle cx="34" cy="4" r="' + f(92 + 7 * Math.sin(t * 6)) + '" fill="url(#glowO)" opacity="' + f(glow) + '"/>'; g += P_("M-6 -6 Q-30 -34 -46 -58", INK, 21) + P_("M-6 -6 Q-30 -34 -46 -58", "#f2c94e", 14); P.forEach(function (p, j) { g += circle(p[0], p[1], p[2] * (1 + .03 * Math.sin(t * 5 + j + i)), "#f5cf57", false, 2.8) + P_("M" + f(p[0] - p[2] * .5) + " " + f(p[1] - p[2] * .25) + " q" + f(p[2] * .3) + " " + f(-p[2] * .4) + " " + f(p[2] * .7) + " " + f(-p[2] * .35), "#fff3bf", 3.4); }); return GG(x, y, k, g, 0, d); }
// o: gl حجم الغدة، glow، horm نقط الهرمون 0..1، oil زيت طالع 0..1، pool طبقة دهون على السطح 0..1، lay عدد الطبقات، fly خلايا بتطير، stuck شد ولزق، soak زيت أطفال نازل، soft القشور لانت، noh
function scalp(t, o) {
  o = o || {}; var s = xpaper(o.bg || "#cfe0e8"), i, j, gl = o.gl || .85, W = "M-300 " + SY + " H940";
  s += R(-300, SY + 60, 1240, 1200, "#f4bda6", 0) + '<rect x="-300" y="' + (SY + 60) + '" width="1240" height="800" fill="url(#hatch)" opacity=".3"/>';
  for (i = 0; i < 26; i++) s += P_("M" + f(-60 + hash(i) * 760) + " " + f(SY + 90 + hash(i + 30) * 280) + " q18 -8 36 0 t36 0", "#dd957d", 3, ' opacity=".7"');
  s += PF("M-300 960 C-100 935 120 975 320 950 S760 940 940 965 V1700 H-300 Z", "#f6dc94", 2.8); for (i = 0; i < 30; i++) s += circle(-20 + (i * 71) % 700, 1000 + Math.floor(i / 10) * 46, 21 + 7 * hash(i), "#fae9b5", false, 2);
  var V = [[-60, 920], [90, 905], [230, 925], [380, 900], [540, 922], [700, 905]]; s += P_(smooth(V), INK, 31) + P_(smooth(V), "#d8574a", 25) + P_(smooth(V), "#ee8b7c", 8);
  for (i = 0; i < 9; i++) { var vp = along(V, wrap(i / 9 + t * .09, 0, 1)); s += E(vp[0], vp[1], 9, 6, "#b5382f", 1.4); }
  // بشرة
  s += R(-300, SY, 1240, 62, "#f7cdb6", 0) + P_("M-300 " + (SY + 62) + " q20 -14 40 0" + " t40 0".repeat(30), "#c9826c", 3.4); for (i = 0; i < 60; i++) s += E(-30 + (i % 20) * 36 + (Math.floor(i / 20) % 2) * 18, SY + 15 + Math.floor(i / 20) * 15, 8, 4, "#e9a88f", 0);
  s += P_(W, INK, 13) + P_(W, "#fbe3d0", 8);
  if (o.pool > 0) { var py = 15 * o.pool, wv = "M-300 " + (SY + 2); for (i = -300; i <= 940; i += 40) wv += " L" + i + " " + f(SY - py - 4 * Math.sin(i * .03 + t * 2) * o.pool); s += '<path d="' + wv + " L940 " + (SY + 2) + ' Z" fill="' + OILC + '" stroke="#a8741a" stroke-width="3"/>' + P_("M20 " + f(SY - py + 6) + " h60 M210 " + f(SY - py + 6) + " h70 M430 " + f(SY - py + 6) + " h60", "#fff1c0", 4); }
  // البصيلات
  SX.forEach(function (x, i) {
    s += gland(x + 66, 740, 1, gl, o.glow || 0, t, i) + gland(x - 66, 740, -1, gl, o.glow || 0, t, i + 2);
    s += PF("M" + (x - 21) + " " + (SY - 2) + " L" + (x - 19) + " 850 C" + (x - 46) + " 862 " + (x - 42) + " 912 " + x + " 914 C" + (x + 42) + " 912 " + (x + 46) + " 862 " + (x + 19) + " 850 L" + (x + 21) + " " + (SY - 2) + " Z", "#fbdcc6", 3) + E(x, 890, 17, 14, "#e0776a", 2.2);
    if (o.oil > 0) { var top = lerp(690, SY - 4, clamp(o.oil * 1.4)); s += P_("M" + (x - 14) + " 690 V" + f(top) + " M" + (x + 14) + " 690 V" + f(top), "#a8741a", 12) + P_("M" + (x - 14) + " 690 V" + f(top) + " M" + (x + 14) + " 690 V" + f(top), OILC, 8); for (j = 0; j < 4; j++) { var q = wrap(t * .5 + j / 4 + i * .13, 0, 1); s += op(clamp(o.oil * 2), circle(x + (j % 2 ? 14 : -14), lerp(690, SY, q), 5.5, "#ffe08a", false, 1.4)); } }
  });
  var hair = SX.map(function (x, i) { var w = 7 * Math.sin(t * 1.4 + i), d = "M" + x + " 884 L" + x + " " + SY + " C" + x + " 440 " + f(x + 12 + w * .4) + " 330 " + f(x + 46 + w) + " 190"; return P_(d, INK, 15) + P_(d, BHAIR, 10) + P_(d, "#d3a87e", 3, ' transform="translate(-2 0)"'); }).join(""), fl = "", n = o.lay || 0, r, c;
  for (r = 0; r < Math.ceil(n); r++) for (c = 0; c < 6; c++) { var a = clamp((n - r) * 1.6 - c * .1); if (a <= 0) continue; var id = r * 6 + c, sf = o.soft || 0, px = -20 + c * 132 + (r % 2) * 62 + 8 * hash(id), py2 = SY - 18 - r * 25 - (o.pool || 0) * 5 - 5 * hash(id + 9) - sf * (r + 1) * 9 * (.6 + .4 * Math.sin(t * 1.6 + id)), tug = o.stuck ? 13 * Math.pow(Math.max(0, Math.sin(t * 3.4 + id * 1.3)), 2) : 0;
    if (o.stuck && tug > 2) fl += [-34, 0, 32].map(function (z) { return P_("M" + f(px + z - 5) + " " + (SY - 8) + " Q" + f(px + z) + " " + f(py2 - tug * .4 + 8) + " " + f(px + z - 7) + " " + f(py2 - tug + 7) + " M" + f(px + z + 5) + " " + (SY - 8) + " Q" + f(px + z) + " " + f(py2 - tug * .4 + 8) + " " + f(px + z + 7) + " " + f(py2 - tug + 7), OILC, 7); }).join("");
    fl += plate(px, lerp(py2 - 130, py2 - tug, ease(a)), 82, 14 + 8 * hash(id + 4) - sf * 5, (hash(id + 2) - .5) * 9 + (tug ? 4 * Math.sin(t * 9 + id) : 0) + sf * 5 * Math.sin(t * 2 + id), id, sf); }
  if (o.fly) for (i = 0; i < 9; i++) { var z = wrap(t * .33 + i / 9, 0, 1), up = ease(clamp((z - .25) / .75)); fl += op(z > .8 ? (1 - z) * 5 : 1, plate(20 + (i * 137) % 600 + up * 120, SY - 12 - up * 330, 58, 17, up * 48 * (i % 2 ? 1 : -1), i, 0)); }
  s += fl + hair;
  if (o.horm > 0) for (i = 0; i < 18; i++) { var g = i % 6, gx = SX[g >> 1] + (g % 2 ? 1 : -1) * 98, v0 = wrap(t * .32 + i / 18, 0, 1), PP = [[gx - 150, 915], [gx - 40, 912], [gx, 880], [gx + 4, 800], [gx, 748]], e = along(PP, v0); s += op(o.horm * Math.min(1, (1 - v0) * 5, v0 * 6), hormD(e[0], e[1], 12)); }
  if (o.soak > 0) for (i = 0; i < 16; i++) { var k2 = wrap(t * .4 + i / 16, 0, 1), dx = 10 + (i * 83) % 620; s += op(o.soak * Math.min(1, (1 - k2) * 4), GG(dx, lerp(230, SY - 14, k2), .42, warnDrop("#ffd66b"))); }
  return s + (o.ex || "");
}
// ── أدوات ──
function oilB(x, y, s, rot, txt) { return GG(x, y, s, PF("M-20 -150 H20 V-122 C54 -112 62 -90 62 -60 V84 Q62 100 46 100 H-46 Q-62 100 -62 84 V-60 C-62 -90 -54 -112 -20 -122 Z", "#fff6df", 3.6) + clipD("M-58 -60 H58 V84 Q58 96 46 96 H-46 Q-58 96 -58 84 Z", R(-70, -30, 140, 140, "#f7cf62", 0)) + R(-26, -178, 52, 34, "#e07f5f", 3.2, 6) + R(-50, -14, 100, 76, "#fffdf5", 2.6, 8) + T(txt || "زيت", 0, 17, 30, INK, 900) + T("أطفال", 0, 46, 25, ORANGE, 900) + P_("M-46 -66 q4 -22 20 -28", "#fff", 7), rot || 0); }
function vasJ(x, y, s) { return GG(x, y, s, R(-66, -40, 132, 100, "#fbf0c4", 3.6, 14) + R(-72, -74, 144, 40, "#5b9fc4", 3.6, 8) + R(-54, -16, 108, 54, "#fffdf5", 2.6, 6) + T("فازلين", 0, 22, 29, INK, 900) + P_("M-56 -64 h40", "#cfe6f2", 6)); }
function shamB(x, y, s, rot, big) { var c = big ? "#4b5563" : "#9fd3c4"; return GG(x, y, s, R(-14, -168, 28, 34, big ? "#2d3440" : "#f0a48e", 3, 4) + PF("M-46 -176 H22 V-160 H-46 Z", big ? "#2d3440" : "#f0a48e", 3) + PF("M-40 -134 H40 Q62 -128 62 -100 V84 Q62 100 46 100 H-46 Q-62 100 -62 84 V-100 Q-62 -128 -40 -134 Z", c, 3.6) + R(-50, -76, 100, 124, big ? "#d9dde2" : "#fffdf5", 2.6, 10) + T("شامبو", 0, -34, 30, INK, 900) + T(big ? "كبار" : "أطفال", 0, 4, 30, big ? RED : "#3c8247", 900) + (big ? P_("M-26 28 h52", INK, 5) : heart(0, 26, .5, "#e88a80")) + P_("M-52 -96 v70", "#fff", 5, ' opacity=".7"'), rot || 0); }
function soapB(x, y, s) { return GG(x, y, s, R(-86, -44, 172, 88, "#f2b7c6", 3.6, 30) + R(-62, -26, 124, 52, "#f8d2dc", 2.6, 20) + T("صابون", 0, 11, 32, INK, 900) + circle(-84, -56, 15, "#fff", false, 2.4) + circle(-58, -70, 22, "#fff", false, 2.4) + circle(-28, -60, 14, "#fff", false, 2.4)); }
// فرشة أطفال من الجنب: طرف الشعر عند y=0
function brushB(x, y, s, rot, o) { o = o || {}; var g = "", i; for (i = 0; i < 27; i++) g += "M" + (-88 + i * 6.8) + " -46 L" + f(-88 + i * 6.8 + (o.bend || 0) + 2 * hash(i)) + " " + f(-3 * hash(i + 3)); g = P_(g, INK, 6.4, ' opacity=".55"') + P_(g, "#fdfbf2", 4); if (o.hairs) g += op(o.hairs, P_("M-70 -10 q30 26 70 6 q30 -14 60 10 M-40 -24 q40 34 100 6 M-60 4 q20 -30 60 -14 q30 10 40 -10", BHAIR, 3.6)); return GG(x, y, s, g + PF("M-104 -50 C-108 -84 -60 -92 10 -90 C70 -88 110 -82 150 -84 C230 -90 330 -100 352 -84 C364 -68 340 -58 280 -58 C200 -56 150 -52 100 -46 H-96 Z", "#d9a766", 3.8) + P_("M-80 -74 C-30 -84 60 -82 120 -76 M180 -76 q70 -8 140 -4", "#f0cd98", 5), rot || 0); }
function foam(cx, cy, rx, ry, n, k, t) { var s = "", i; for (i = 0; i < n; i++) { if (i > k * n) break; var a = i * 2.39996, q = Math.sqrt((i + .5) / n); s += circle(cx + Math.cos(a) * q * rx + 2 * Math.sin(t * 3 + i), cy + Math.sin(a) * q * ry + 2 * Math.cos(t * 2.6 + i), 15 + 17 * hash(i), i % 5 ? "#ffffff" : "#e6f4fa", false, 2.2) + (i % 3 ? "" : P_("M" + f(cx + Math.cos(a) * q * rx - 8) + " " + f(cy + Math.sin(a) * q * ry - 4) + " q4 -8 11 -8", "#b9dcea", 2.6)); } return s; }
function germ(x, y, s, t, i) { var g = "", j; for (j = 0; j < 9; j++) { var a = j / 9 * 6.283 + t; g += "M0 0 L" + f(Math.cos(a) * 42) + " " + f(Math.sin(a) * 42); } return GG(x, y, s, P_(g, "#4f7a36", 7) + circle(0, 0, 29, "#8fbf5a", false, 3) + circle(-9, -5, 6, "#fff", false, 1.6) + circle(10, -5, 6, "#fff", false, 1.6) + circle(-8, -4, 2.6, INK, false, 0) + circle(11, -4, 2.6, INK, false, 0) + P_("M-9 11 q9 -7 18 0", INK, 3), 8 * Math.sin(t * 5 + i)); }
function leaf(x, y, s, rot, c) { return GG(x, y, s, PF("M0 -70 C40 -46 48 10 0 62 C-48 10 -40 -46 0 -70 Z", c, 3.2) + P_("M0 -56 V92 M0 -24 L20 -40 M0 -24 L-20 -40 M0 4 L27 -14 M0 4 L-27 -14 M0 32 L20 16 M0 32 L-20 16", "#7a3f1c", 3.4), rot); }
// إيد الأم ماسكة بصباعين: المسك عند (0,0) والكم على +x (من فيديو الشعرة البيضا)
function pinchH(x, y, s, rot, slv, sx) {
  var g = "", i; for (i = 0; i < 3; i++) g += tube([[196, -62 + i * 30], [132 + i * 8, -50 + i * 27], [116 + i * 10, -22 + i * 22]], 30, "#e4aa86");
  g += tube([[8, -8], [44, -62], [108, -96], [196, -84]], 34, SKINB) + tube([[8, 8], [62, 34], [128, 40], [210, 30]], 34, SKINB) + shape("M168 -104 C230 -118 290 -96 370 -92 L370 66 C300 74 240 78 186 50 C164 30 150 -80 168 -104 Z", SKINB, false, 3.2) + P_("M150 -88 L190 -84", SKINB, 30) + P_("M168 34 L200 30", SKINB, 30) + P_("M196 -50 q22 40 0 74 M236 -78 q-16 8 -24 20", "#c98a6a", 3.4);
  g += E(20, -24, 8, 15, "#e58ba0", 2.2, ' transform="rotate(32 20 -24)"') + E(24, 13, 8, 13, "#e58ba0", 2.2, ' transform="rotate(-62 24 13)"') + shape("M352 -104 L1000 -130 V120 L352 78 Z", slv || SWT, true, 3.2) + R(344, -108, 40, 190, SWTD, 3, 8);
  return GG(x, y, s, g, rot || 0, sx);
}
// صباع الأم من فوق (بيدهن أو بيلمس): الطرف عند (0,0) والإيد على +x
function fingM(x, y, s, rot, sx) { var g = tube([[300, 60], [190, 74], [140, 60]], 40, "#e4aa86") + tube([[300, 30], [180, 44], [116, 34]], 40, "#e4aa86"); g += PF("M230 -60 C290 -76 360 -70 420 -66 L420 92 C350 100 280 96 236 74 Z", SKINB, 3.2) + tube([[14, 4], [90, -26], [180, -36], [270, -20]], 38, SKINB) + P_("M226 -34 L300 -20", SKINB, 34) + E(10, -5, 14, 9, "#e58ba0", 2.2, ' transform="rotate(-20 10 -5)"') + P_("M104 -44 q8 14 4 28 M180 -52 q8 14 2 30", "#c98a6a", 3) + shape("M410 -74 L1100 -110 V140 L410 100 Z", SWT, true, 3.2) + R(402, -78, 40, 184, SWTD, 3, 8); return GG(x, y, s, g, rot || 0, sx); }
function lensC(x, y, r, inner, rot) { return G(x, y, 1, G(0, 0, 1, line(r * .72, r * .72, r * 1.6, r * 1.6, INK, 38) + line(r * .78, r * .78, r * 1.58, r * 1.58, "#b98a4e", 29), rot || 0) + circle(0, 0, r + 11, "#4a5360", false, 4) + circle(0, 0, r, "#f8f2e4", false, 2) + clipD("M" + -r + " 0 A" + r + " " + r + " 0 1 0 " + r + " 0 A" + r + " " + r + " 0 1 0 " + -r + " 0 Z", inner) + P_("M" + f(-r * .75) + " " + f(-r * .3) + " a" + f(r * .8) + " " + f(r * .8) + " 0 0 1 " + f(r * .4) + " " + f(-r * .42), "#fff", 9, ' opacity=".85"')); }
// الأم الحامل: قطاع momS بشعر الست رقم ٣
function momC(t, o) { return momS(t, o).split(HAIRS).join(HR4).split(HAIRS2).join(HR4D); }
