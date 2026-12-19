// أوعا تلبّس طفلك الرضيع جزمة: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسمات مشتركة: قطاع جانبي لرجل البيبي footSec()، ورجل من فوق footTop() (جلد وصوابع)، وهيكل رجل كبير skelTop()، والأوضة room() بالست رقم ٢ mama() والبيبي.
function R2(x, y, w, h, fill, sw, rx, ex) { return R(x, y, w, h, fill, sw, rx, ex).replace(' stroke="' + INK + '" stroke-width="0"', ''); }
function mixC(c, k) { var a = parseInt(c.slice(1), 16), r = a >> 16, g = (a >> 8) & 255, b = a & 255; r = Math.round(r * k + 255 * (1 - k)); g = Math.round(g * k + 255 * (1 - k)); b = Math.round(b * k + 255 * (1 - k)); return "rgb(" + r + "," + g + "," + b + ")"; }
var CART = "#bfe0ec", CARTD = "#8fbfd3", NERV = "#f2c230", FATC = "#f3d77a", SHOEP = "#e98aa6", SHOEPD = "#c9637f", SOLE = "#f4efe0", SOCK = "#9fc6e8", SOCKD = "#7aa8d0", NAIL = "#f6e3da";
var PINK = "#e07fa0", BOYC = "#4f86c6", HAIRC = "#2f2a26";

// ── جزمة بيبي صغيرة (جنب) ──
function babyShoe(x, y, s, rot, o) {
  o = o || {}; var c = o.col || SHOEP, cd = o.colD || SHOEPD, g = "";
  g += shape("M-44 6 C-48 -16 -40 -34 -20 -38 L4 -40 C18 -40 26 -30 34 -22 C48 -14 58 -8 58 4 Z", c, true, 2.6);
  g += R(-48, 2, 110, 14, o.stiff ? "#6b5a45" : SOLE, 2.4, 7);
  g += '<path d="M-16 -36 C-12 -22 4 -20 10 -34" fill="none" stroke="' + cd + '" stroke-width="3"/>';
  for (var i = 0; i < 3; i++) g += line(-8 + i * 10, -30 + i * 4, 4 + i * 10, -24 + i * 4, "#fff", 2.6);
  g += circle(40, -6, 5, "#fff", false, 1.4) + '<path d="M-36 -20 q6 -8 14 -10" stroke="#fff" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/>';
  return G(x, y, s, g, rot || 0);
}
// جزمة صغيرة على رجل البيبي في الأوضة (فوق إليبس الرجل)
function shoeOnFoot(x, y, s, col) { return G(x, y, s, shape("M-18 6 C-20 -6 -14 -14 -4 -14 C8 -14 16 -8 22 -2 C26 2 24 8 20 8 Z", col || SHOEP, false, 2) + R(-20, 5, 46, 6, SOLE, 1.6, 3)); }
function sockOnFoot(x, y, s, col) { return G(x, y, s, shape("M-20 8 C-22 -6 -14 -14 -2 -14 C10 -14 18 -8 22 0 C24 6 20 10 14 10 L-18 10 Z", col || SOCK, false, 2) + R(-22, -22, 18, 14, col || SOCK, 1.8, 4) + line(-20, -18, -6, -18, "#fff", 2)); }
function footPos(x, y, s, P, which) { s *= BSC; var q = which === "B" ? P.ftB : P.ftF; return [x + (q[0] + 6) * s, y + (q[1] - 2) * s]; }

// ── قطاع جانبي لرجل البيبي (الكعب شمال، الصوابع يمين، النعل y=0) ──
// o: oss 0..1 (الغضروف بيتحول لعضم)، nerve 0..1، nervOff، mus 0..1، curl 0..1 (الصوابع بتمسك)، press 0..1 (جزمة ضاغطة)، shoe 0..1، stiff، arch 0..1 (القوس)، fat 0..1، glove 0..1، floor ("flat"|"rough"|"tilt")، grow
function footSec(x, y, s, t, o) {
  o = o || {}; var g = "", oss = clamp(o.oss || 0), ar_ = clamp(o.arch || 0), pr = clamp(o.press || 0);
  var lift = 34 * ar_, sq = 1 - 0.12 * pr;
  // الجلد: رجل بيبي مليانة
  var SK = "M-150 -300 L-150 -190 C-176 -160 -232 -120 -228 -60 C-226 -16 -200 4 -160 6 C-100 " + f(6 - lift * 0.3) + " -60 " + f(4 - lift) + " 20 " + f(4 - lift * 0.8) + " C80 4 140 4 " + f(200 * sq) + " 4 C" + f(232 * sq) + " 4 " + f(244 * sq) + " -10 " + f(240 * sq) + " -26 C" + f(234 * sq) + " -44 " + f(200 * sq) + " -50 150 -60 C80 -76 0 -110 -50 -170 L-50 -300 Z";
  g += '<path d="' + SK + '" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
  g += '<path d="M-150 -300 C-120 -292 -80 -308 -50 -300" stroke="' + INK + '" stroke-width="2" fill="none" stroke-dasharray="6 5"/>';
  // طبقة الدهن تحت القوس
  if ((o.fat || 0) > 0) g += op(o.fat, shape("M-150 0 C-110 " + f(-24 - 10 * o.fat) + " 20 " + f(-30 - 10 * o.fat) + " 120 0 C40 6 -100 6 -150 0 Z", FATC, true, 2));
  // العضم/الغضروف: [cx, cy, rx, ry, rot, نسبة العضم وقت الولادة]
  var B = [[-108, -232, 30, 66, 0, 0.55], [-112, -128, 44, 28, -10, 0.38], [-160, -58, 56, 38, -6, 0.42], [-46, -92, 24, 20, -20, 0], [4, -72, 24, 18, -18, 0], [-80, -40, 22, 18, 0, 0], [82, -46, 64, 15, -14, 0.5], [158, -30, 18, 11, -6, 0.3], [194, -26, 14, 10, -4, 0.25], [222, -22, 11, 9, 0, 0.2]];
  var curl = clamp(o.curl || 0) * 0.8 + pr * 0.5, tb = "";
  for (var i = 0; i < B.length; i++) {
    var b = B[i], toe = i >= 7, cx = b[0] * (toe ? sq : 1), cy = b[1] - (i >= 3 && i <= 6 ? lift * 0.7 : 0), rot = b[4];
    var cart = '<ellipse cx="0" cy="0" rx="' + b[2] + '" ry="' + b[3] + '" fill="' + CART + '" stroke="' + CARTD + '" stroke-width="2.2" opacity=".95"/>';
    var k = clamp(b[5] + (1 - b[5]) * clamp(oss * 1.25 - (b[5] ? 0 : 0.15 + i * 0.03)));
    var bone = k > 0.02 ? '<ellipse cx="0" cy="0" rx="' + f(b[2] * k) + '" ry="' + f(b[3] * k) + '" fill="' + BONE + '" stroke="' + INK + '" stroke-width="2"/><ellipse cx="0" cy="0" rx="' + f(b[2] * k) + '" ry="' + f(b[3] * k) + '" fill="url(#hatch)" opacity=".35"/>' : "";
    if (toe) tb += G(cx, cy, 1, (k < 0.99 ? cart : "") + bone, rot); else g += G(cx, cy, 1, (k < 0.99 ? cart : "") + bone, rot);
  }
  // الصوابع (جلد): صباع كبير وتحته باقي الصوابع، وبتتني لتحت لما تمسك
  var PX = 150 * sq, PY = -30, ang = curl * 26;
  var ts = E(186 * sq, -58, 26, 20, SKINS, 2.2) + E(214 * sq, -54, 24, 19, SKINS, 2.2) + E(240 * sq, -44, 20, 16, SKINS, 2.2) + E(200 * sq, -72, 7, 5, NAIL, 1.2) + E(228 * sq, -68, 7, 5, NAIL, 1.2) + E(252 * sq, -56, 6, 4, NAIL, 1.2);
  ts += E(222 * sq, -24, 44, 28, SKINB, 2.8) + E(254 * sq, -38, 13, 8, NAIL, 1.6) + '<path d="M' + f(196 * sq) + ' -4 q14 5 30 0 M' + f(190 * sq) + ' -40 q6 6 0 14" stroke="#e3a98a" stroke-width="1.8" fill="none"/>';
  g += '<g transform="rotate(' + f(ang) + ' ' + f(PX) + ' ' + PY + ')">' + ts + tb + '</g>';
  // الأعصاب تحت النعل
  var nv = clamp(o.nerve || 0);
  if (nv > 0) {
    var off = o.nervOff || 0, gl = (0.6 + 0.4 * Math.sin(t * 6)) * (1 - off), ns = "";
    ns += '<path d="M-100 -280 C-104 -200 -140 -120 -150 -30 M-150 -30 C-100 -16 40 -18 200 -14" stroke="' + mixCol(NERV, "#9a958c", off) + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
    for (var j = 0; j < 16; j++) { var nx = -190 + j * 25, ny = -16; ns += '<path d="M' + f(nx) + ' ' + f(ny) + ' l' + f(-6 + (j % 3) * 6) + ' 12 M' + f(nx) + ' ' + f(ny) + ' l' + f(6) + ' 10" stroke="' + mixCol(NERV, "#9a958c", off) + '" stroke-width="2.4" fill="none"/>'; if (gl > 0.05) ns += circle(nx, ny + 10, 4 + 3 * Math.sin(t * 7 + j), NERV, false, 0).replace("<circle", '<circle opacity="' + f(0.7 * gl) + '"'); }
    g += op(nv, ns);
  }
  // العضلات الصغيرة
  var mu = o.mus != null ? o.mus : 0;
  if (mu > 0) { var th = 6 + 8 * mu + 2 * Math.sin(t * 5) * (o.curl ? 1 : 0); g += '<path d="M-150 -24 C-80 -36 20 -40 160 -30" stroke="' + MUSC + '" stroke-width="' + f(th) + '" fill="none" stroke-linecap="round" opacity=".85"/><path d="M-130 -14 C-40 -26 60 -26 150 -20" stroke="#e07a6e" stroke-width="' + f(th * 0.7) + '" fill="none" stroke-linecap="round" opacity=".8"/>'; }
  // جزمة
  var sh = clamp(o.shoe || 0);
  if (sh > 0) {
    var dy = (1 - ease(sh)) * -260, col = o.stiff ? "#8a6a4a" : SHOEP, cd = o.stiff ? "#5e4630" : SHOEPD;
    var SH = "M-246 -150 C-252 -60 -246 10 -200 20 L" + f(250 * sq) + " 20 C" + f(272 * sq) + " 20 " + f(274 * sq) + " -20 " + f(256 * sq) + " -46 C" + f(226 * sq) + " -70 150 -80 70 -110 C20 -130 -20 -160 -40 -190 L-150 -196 C-200 -190 -240 -176 -246 -150 Z";
    g += G(0, dy, 1, op(o.see ? 0.55 : 0.92, '<path d="' + SH + '" fill="' + col + '" stroke="' + INK + '" stroke-width="3"/><path d="' + SH + '" fill="url(#hatch)" opacity=".3"/>') + R(-250, 14, 530 * sq, 26, o.stiff ? "#4a3a2a" : SOLE, 2.6, 10) + line(-30, -150, 60, -96, cd, 4) + line(-10, -168, 80, -112, cd, 4));
    if (pr > 0) for (var a = 0; a < 3; a++) { var p = Math.sin(t * 8 + a) * 4; g += arrow(330 * sq + p, -70 + a * 30, 255 * sq + p, -50 + a * 18, BLOOD, 5, pr); g += arrow(60 + a * 60, -190 + p, 60 + a * 60, -130 + a * 12 + p, BLOOD, 5, pr); }
  }
  // جوانتي على الرجل
  var gv = clamp(o.glove || 0);
  if (gv > 0) g += G(0, (1 - ease(gv)) * -300, 1, shape("M-250 -170 C-270 -60 -240 30 -170 30 L210 30 C290 30 300 -50 250 -90 C220 -116 150 -110 120 -100 C60 -140 0 -180 -40 -210 L-160 -214 C-220 -210 -244 -196 -250 -170 Z", "#c8323a", true, 3) + R(-170, -250, 140, 46, "#f4efe0", 2.6, 10) + '<path d="M-150 -60 q100 -30 200 0" stroke="#8f1f27" stroke-width="3" fill="none"/>');
  return G(x, y, s, g);
}
function mixCol(a, b, k) { var A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), r = Math.round(lerp(A >> 16, B >> 16, k)), g = Math.round(lerp((A >> 8) & 255, (B >> 8) & 255, k)), bl = Math.round(lerp(A & 255, B & 255, k)); return "rgb(" + r + "," + g + "," + bl + ")"; }
// أرضية تحت القطاع: ناعمة / خشنة / مايلة
function floorUnder(x, y, w, kind, t) {
  var s = "";
  if (kind === "rough") { var d = "M" + f(x - w / 2) + " " + f(y); for (var i = 0; i <= 24; i++) d += " L" + f(x - w / 2 + i * w / 24) + " " + f(y + (i % 2 ? 10 : 0)); s += '<path d="' + d + ' L' + f(x + w / 2) + ' ' + f(y + 60) + ' L' + f(x - w / 2) + ' ' + f(y + 60) + ' Z" fill="#c9b48c" stroke="' + INK + '" stroke-width="2.4"/>'; for (var j = 0; j < 14; j++) s += circle(x - w / 2 + hash(j) * w, y + 24 + hash(j + 9) * 26, 4, "#a8916a", false, 1); }
  else if (kind === "tilt") s += G(x, y, 1, R(-w / 2, 0, w, 60, "#d6c3a0", 2.4, 4) + '<rect x="' + f(-w / 2) + '" y="0" width="' + w + '" height="60" fill="url(#hatch)" opacity=".4"/>', -7);
  else s += R(x - w / 2, y, w, 60, "#e9e2d0", 2.4, 4) + line(x - w / 2 + 20, y + 14, x + w / 2 - 20, y + 14, "#fff", 3);
  return s;
}

// ── رجل البيبي من فوق: o.sq ضغط الصوابع (0..1)، o.red ضوافر حمرا، o.shoe [عرض, طول] حدود الجزمة، o.gap
function footTop(x, y, s, t, o) {
  o = o || {}; var g = "", q = clamp(o.sq || 0);
  g += shape("M-70 220 C-96 160 -96 40 -80 -40 C-70 -96 -40 -120 0 -124 C44 -124 76 -100 84 -40 C92 40 80 160 60 220 C40 250 -50 250 -70 220 Z", SKINB, false, 3);
  g += '<path d="M-60 180 q60 18 110 0" stroke="#e3a98a" stroke-width="2" fill="none"/>';
  // الصوابع: صباع كبير يمين (لرجل يمين شايفينها من فوق)
  var TO = [[54, -134, 32, 42], [10, -152, 23, 30], [-24, -146, 20, 27], [-52, -132, 18, 24], [-74, -112, 16, 21]];
  for (var i = 0; i < 5; i++) {
    var tt = TO[i], tx = lerp(tt[0], tt[0] * 0.62 + (i === 0 ? 4 : 0), q), ty = tt[1] + q * (i === 0 ? 4 : 10), rot = q * (i === 0 ? -14 : 10 + i * 4);
    var nc = o.red ? mixCol(NAIL, "#d9534a", clamp(o.red)) : NAIL;
    g += G(tx, ty, 1, E(0, 0, tt[2], tt[3], SKINB, 2.6) + E(0, -tt[3] * 0.42, tt[2] * 0.55, tt[3] * 0.38, nc, 1.6), rot);
  }
  if (o.red) g += op(o.red * (0.5 + 0.5 * Math.sin(t * 7)), circle(58, -160, 40, "none", false, 0).replace('stroke="' + INK + '" stroke-width="0"', 'stroke="#d9534a" stroke-width="4"'));
  return G(x, y, s, g);
}
// حدود الجزمة من فوق (حوالين رجل footTop عند نفس x,y)
function shoeTop(x, y, s, w, h, k, col) {
  k = clamp(k); if (k <= 0) return ""; var hw = w / 2;
  var d = "M" + f(-hw) + " 240 C" + f(-hw - 20) + " 100 " + f(-hw - 10) + " " + f(-h + 120) + " " + f(-hw * 0.7) + " " + f(-h + 40) + " C" + f(-hw * 0.3) + " " + f(-h) + " " + f(hw * 0.5) + " " + f(-h) + " " + f(hw * 0.8) + " " + f(-h + 50) + " C" + f(hw + 14) + " " + f(-h + 120) + " " + f(hw + 16) + " 100 " + f(hw) + " 240";
  return G(x, y, s, op(k, '<path d="' + d + '" stroke="' + (col || SHOEPD) + '" stroke-width="16" fill="none" stroke-linecap="round" opacity=".85"/><path d="' + d + '" stroke="' + INK + '" stroke-width="2.4" fill="none"/>'));
}

// ── رجل كبير حقيقية من فوق (الجلد شفاف والـ٢٦ عضمة جواها) ── n = عدد العضم الظاهر
function boneSeg(x1, y1, x2, y2, w) {
  var a = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(a), ny = Math.cos(a), r1 = w * 0.62, r2 = w * 0.55, sw = w * 0.34;
  var d = "M" + f(x1 + nx * sw) + " " + f(y1 + ny * sw) + " Q" + f((x1 + x2) / 2 + nx * sw * 0.7) + " " + f((y1 + y2) / 2 + ny * sw * 0.7) + " " + f(x2 + nx * sw) + " " + f(y2 + ny * sw) + " L" + f(x2 - nx * sw) + " " + f(y2 - ny * sw) + " Q" + f((x1 + x2) / 2 - nx * sw * 0.7) + " " + f((y1 + y2) / 2 - ny * sw * 0.7) + " " + f(x1 - nx * sw) + " " + f(y1 - ny * sw) + " Z";
  return E(x1, y1, r1, r1 * 0.85, BONE, 2) + E(x2, y2, r2, r2 * 0.9, BONE, 2) + '<path d="' + d + '" fill="' + BONE + '" stroke="' + INK + '" stroke-width="2"/>' + '<path d="' + d + '" fill="url(#hatch)" opacity=".25"/>';
}
var RAY = [   // [قاعدة المشط, راس المشط, مفاصل الصوابع...] (الصباع الكبير يمين)
  [[40, 2], [56, -122], [64, -170], [70, -214]],
  [[18, -4], [26, -134], [30, -170], [32, -196], [34, -216]],
  [[-2, -2], [0, -128], [0, -162], [0, -186], [0, -204]],
  [[-22, 4], [-26, -116], [-30, -148], [-33, -170], [-35, -188]],
  [[-42, 14], [-52, -98], [-58, -128], [-62, -148], [-64, -164]]
];
function skelTop(x, y, s, n, t) {
  var g = "";
  // الجلد: شكل رجل حقيقية (كعب ضيق، قدّام عريض، وصوابع منفصلة)
  var body = "M-40 262 C-70 236 -74 150 -78 60 C-82 -20 -86 -90 -80 -120 C-74 -142 70 -160 86 -138 C96 -96 84 -10 66 70 C56 130 54 200 42 246 C30 274 -16 280 -40 262 Z";
  var sk = '<path d="' + body + '" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.6"/>';
  var tw = [30, 21, 19, 18, 16];
  for (var i = 0; i < 5; i++) { var L_ = RAY[i][RAY[i].length - 1], M_ = RAY[i][1]; sk += '<path d="M' + f(M_[0] - tw[i]) + ' ' + f(M_[1] + 10) + ' L' + f(L_[0] - tw[i] * 0.9) + ' ' + f(L_[1] + 4) + ' A' + f(tw[i] * 0.95) + ' ' + f(tw[i]) + ' 0 0 1 ' + f(L_[0] + tw[i] * 0.9) + ' ' + f(L_[1] + 4) + ' L' + f(M_[0] + tw[i]) + ' ' + f(M_[1] + 10) + ' Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.4"/>' + E(L_[0], L_[1] - tw[i] * 0.35, tw[i] * 0.55, tw[i] * 0.5, NAIL, 1.4); }
  g += '<g opacity=".55">' + sk + '</g>' + '<path d="M-60 180 q40 20 90 0" stroke="#e3a98a" stroke-width="2" fill="none" opacity=".6"/>';
  // العضم بالترتيب: ٧ رسغ، ٥ مشط، ١٤ سلامية
  var B = [];
  B.push('<path d="M-30 250 C-58 236 -56 160 -38 136 C-20 120 22 120 36 138 C50 170 42 236 20 252 C8 262 -16 260 -30 250 Z" fill="' + BONE + '" stroke="' + INK + '" stroke-width="2.2"/>');   // العقب
  B.push('<path d="M-6 132 C-30 120 -30 84 -12 70 C6 58 40 62 50 80 C58 98 46 128 24 134 C14 136 4 136 -6 132 Z" fill="' + BONE + '" stroke="' + INK + '" stroke-width="2.2"/>');   // الكاحل (التالوس)
  B.push(E(42, 44, 24, 15, BONE, 2.2));   // الزورقي
  B.push('<path d="M-56 56 C-58 34 -46 18 -26 18 C-14 22 -10 48 -16 66 C-26 78 -50 76 -56 56 Z" fill="' + BONE + '" stroke="' + INK + '" stroke-width="2.2"/>');   // النردي
  B.push(E(42, 14, 13, 13, BONE, 2)); B.push(E(18, 12, 11, 12, BONE, 2)); B.push(E(-2, 16, 10, 12, BONE, 2));   // الإسفيني
  for (var r = 0; r < 5; r++) B.push(boneSeg(RAY[r][0][0], RAY[r][0][1] - 8, RAY[r][1][0], RAY[r][1][1], r ? 18 : 26));
  for (var q = 0; q < 5; q++) for (var k = 1; k < RAY[q].length - 1; k++) { var a = RAY[q][k], b = RAY[q][k + 1], w = (q ? 14 : 22) - (k - 1) * 2; B.push(boneSeg(a[0] + (b[0] - a[0]) * 0.18, a[1] + (b[1] - a[1]) * 0.18, b[0] - (b[0] - a[0]) * 0.12, b[1] - (b[1] - a[1]) * 0.12, w)); }
  for (var j = 0; j < Math.min(n, B.length); j++) g += B[j];
  if (n > 0 && n < B.length) g += '';
  return G(x, y, s, g);
}

function kid(x, y, s, girl, k, t) {
  k = pop(k); if (k <= 0) return ""; var c = girl ? PINK : BOYC, g = "";
  if (girl) g += shape("M-30 -6 C-36 40 -40 70 -44 90 L44 90 C40 70 36 40 30 -6 Z", c, true, 2.6) + '<path d="M-30 -80 C-50 -70 -50 -30 -40 -10 M30 -80 C50 -70 50 -30 40 -10" stroke="' + HAIRC + '" stroke-width="12" stroke-linecap="round" fill="none"/>';
  else g += R(-30, -8, 60, 70, c, 2.6, 10) + R(-26, 60, 22, 34, PANTS, 2.2, 4) + R(4, 60, 22, 34, PANTS, 2.2, 4);
  g += circle(0, -50, 34, SKINB, false, 2.6) + '<path d="M-34 -56 C-30 -90 30 -90 34 -56 C20 -70 -20 -70 -34 -56 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="2"/>' + circle(-11, -48, 3, INK, false, 0) + circle(11, -48, 3, INK, false, 0) + '<path d="M-9 -34 q9 7 18 0" stroke="' + INK + '" stroke-width="2.2" fill="none"/>';
  if (girl) g += G(28, -78, 1, shape("M0 0 L-14 -10 L-14 10 Z M0 0 L14 -10 L14 10 Z", ORANGE, false, 1.6));
  return G(x, y + Math.sin((t || 0) * 4 + x) * 3, k * s, g);
}
function calN(x, y, s, top, big, bot, col, k, flipK) {
  k = pop(k); if (k <= 0) return ""; var g = R(-110 + 6, -120 + 7, 220, 250, INK, 0, 14) + R(-110, -120, 220, 250, "#fff", 2.6, 14) + R(-110, -120, 220, 60, col || ORANGE, 2.6, 14) + R(-110, -80, 220, 20, col || ORANGE, 0, 0);
  g += circle(-60, -122, 8, PUTTY, false, 2) + circle(60, -122, 8, PUTTY, false, 2) + T(top, 0, -78, 28, "#fff", 900) + T(big, 0, 50, big.length > 3 ? 62 : 84, INK, 900) + T(bot, 0, 106, 24, GREY, 800);
  if (flipK) g += op(flipK, '<path d="M-110 -60 L110 -60 L110 ' + f(-60 + 180 * (1 - flipK)) + ' L-110 ' + f(-60 + 190 * (1 - flipK)) + ' Z" fill="#f4efe0" stroke="' + INK + '" stroke-width="2"/>');
  return G(x, y, k * s, g);
}
// ── الأوضة: الأم رقم ٣ والبيبي ──
function scene(t, o) {
  o = o || {}; var s = room(t);
  s += R(40, 300, 170, 200, "#cfe6f2", 3, 6) + line(125, 300, 125, 500, INK, 3) + line(40, 400, 210, 400, INK, 3) + R(30, 494, 190, 16, WOOD, 2.4, 4);
  if (o.snow) for (var i = 0; i < 8; i++) { var sy = wrap(t * 40 + i * 30, 300, 494); s += circle(52 + (i * 23) % 150, sy, 3, "#fff", false, 1); }
  return s;
}

var BSC = 0.85, baby0 = baby;
baby = function (x, y, s, P, t, o) { return baby0(x, y, s * BSC, P, t, o); };
// ── البيبي الجديد: شعر غامق كيرلي، بيبي أصفر مخطط، عيون أكبر ──
ONES = "#f2c14e"; ONESD = "#d4a23a"; HAIRB = "#3a2418"; DIAP = "#fbf6ea";
function babyHead(o, t) {
  var g = "";
  g += circle(-10, 4, 11, SKINB, false, 2);
  g += circle(0, 0, 44, SKINB, false, 2.4);
  g += '<path d="M-44 0 C-50 -40 -14 -56 16 -50 C36 -46 46 -32 42 -18 C30 -32 4 -36 -14 -28 C-28 -22 -36 -12 -44 0 Z" fill="' + HAIRB + '" stroke="' + INK + '" stroke-width="1.6"/>';
  g += '<path d="M-26 -42 q-6 -12 6 -14 q10 0 6 10 M-4 -50 q-4 -12 8 -12 q10 2 4 12 M18 -46 q2 -12 12 -8 q8 6 0 12" stroke="' + HAIRB + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
  g += circle(24, 16, 8, BLUSH, false, 0).replace("<circle", '<circle opacity=".75"');
  g += '<path d="M42 -2 q8 6 0 12" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2"/>';
  if (o.sleep) g += '<path d="M16 -8 q7 6 14 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  else { var bl = Math.abs(Math.sin(t * 0.9)) > 0.97 ? 0.2 : 1; g += E(24, -8, 6, 7.5 * bl, INK, 0) + circle(26, -11, 2.2, "#fff", false, 0) + line(18, -18, 30, -19, HAIRB, 2.4); }
  if (o.cry) g += E(32, 22, 7, 6 + 2 * Math.abs(Math.sin(t * 8)), "#7a3a30", 1.6);
  else if (o.smile) g += '<path d="M26 18 q8 8 14 -1" stroke="' + INK + '" stroke-width="2.4" fill="#c4535a" stroke-linecap="round"/>';
  else g += '<path d="M28 22 q6 2 10 -1" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  if (o.worry) g += line(16, -22, 30, -16, INK, 2.2);
  return g;
}

// ── بيبي واقف برجلين مليانين ورجل حقيقية من الجنب ──
var STAND2 = { hip: [0, -122], s1: [0, -154], s2: [0, -184], nk: [0, -212], hd: [4, -258], sh: [2, -200], elF: [14, -164], haF: [26, -132], elB: [-6, -164], haB: [-2, -130], knF: [16, -66], ftF: [22, -16], knB: [-14, -66], ftB: [-20, -16] };
function bareFoot(x, y, s, col) {   // رجل بيبي من الجنب، الصوابع ناحية +x، y = الأرض
  var g = shape("M-16 -22 C-24 -20 -26 -4 -20 0 L30 0 C38 0 40 -8 34 -12 C26 -16 14 -16 4 -22 C-2 -26 -10 -26 -16 -22 Z", col || SKINB, false, 2.2);
  g += '<path d="M22 -12 q4 -4 8 0 M14 -14 q4 -4 8 0" stroke="' + INK + '" stroke-width="1.4" fill="none"/>' + '<path d="M-14 -6 q10 4 24 2" stroke="#e3a98a" stroke-width="1.6" fill="none"/>';
  return G(x, y, s, g);
}
function babyStand(x, y, s, t, o) {
  var k = s * BSC, P = STAND2; o = o || {}; o.legW = 1.4; var g = baby(x, y, s, P, t, o);
  g += bareFoot(x + (P.ftB[0] - 2) * k, y, k * 1.05, SKINS) + bareFoot(x + (P.ftF[0] - 2) * k, y, k * 1.1);
  return g;
}
function standFoot(x, y, s, which) { var k = s * BSC, q = which === "B" ? STAND2.ftB : STAND2.ftF; return [x + (q[0] + 6) * k, y - 4]; }

// ════════════════ المشاهد ════════════════
// 0: أوعا تلبّس طفلك الرضيع جزمة… عارف ليه؟
shot(0, camMove([320, 600, 1.0], [320, 640, 1.12]), function (u, d, t) {
  // الأم قاعدة على رجليها شمال، والبيبي قدامها (وشه ليها) وهي بتلبسه الجزمة
  var s = scene(t), P = SIT, bx = 380, by = FL - 180, bs = 1.05, MXo = 150, MYo = FL + 10, MSc = 1.2;
  s += R(bx - 110, by - 6, 200, FL + 14 - by, "#c9b6d9", 2.6, 26) + '<rect x="' + (bx - 110) + '" y="' + (by - 6) + '" width="200" height="' + (FL + 14 - by) + '" rx="26" fill="url(#hatch)" opacity=".4"/>' + line(bx - 100, by + 30, bx + 80, by + 30, "#a993c4", 3);   // بوف قدام الأم
  var ft = footPos(bx, by, bs, P, "F"); ft = [2 * bx - ft[0], ft[1]];   // البيبي معكوس
  var p = ease((u - 0.2) / 1.0), tx = lerp(MXo + 100 * MSc, ft[0] + 4, p), ty = lerp(MYo - 230 * MSc, ft[1] - 8, p);
  s += flip(bx, baby(bx, by, bs, P, t, { smile: 1 }));
  s += mama(MXo, MYo, MSc, t, { smile: u < 1.4, hand: [(tx - 10 - MXo) / MSc, (ty + 6 - MYo) / MSc] });
  s += flip(tx, babyShoe(tx, ty, 0.62, 0));
  s += crossMark(ft[0], ft[1] - 20, 1.5, (u - 1.2) / 0.35) + tag("أوعا!", 320, 260, (u - 1.3) / 0.4, ORANGE, 40);
  s += qMark(500, 380, (u - 1.8) / 0.4, t, 0.6);
  return s;
});
// 1: طب جزمة صغيرة وشكلها حلو… ممكن تأذيه إزاي؟
shot(1, camMove([320, 560, 1.0], [320, 540, 1.08]), function (u, d, t) {
  var s = paper(), k = pop(u / 0.5);
  s += op(0.5, circle(320, 560, 190, "url(#glowO)", false, 0));
  s += babyShoe(320, 600 + Math.sin(t * 2) * 8, 3.2 * k, Math.sin(t * 1.5) * 6);
  s += sparkle(320, 560, t, ease((u - 0.3) / 0.4), 7, 230) + tag("صغيرة وحلوة", 320, 300, (u - 0.5) / 0.4, PINK, 30);
  s += qMark(470, 820, (u - 1.4) / 0.4, t, 0.9) + tag("تأذيه إزاي؟", 250, 860, (u - 1.6) / 0.4, ORANGE, 30);
  return s;
});
// 2: رجل الإنسان الكبير فيها ستة وعشرين عضمة
shot(2, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper(), n = Math.floor(clamp((u - 0.2) / 1.6) * 26 + 0.001);
  s += skelTop(300, 560, 1.45, n, t);
  s += numBox(ar(n) + " عضمة", 320, 975, (u - 0.1) / 0.3, 30) + (n >= 26 ? ring(300, 560, 250, t, ease((u - 1.9) / 0.5)) : "");
  s += label(300, 840, 470, 880, "الكعب", OLIVE, ease((u - 0.4) / 0.6)) + label(401, 252, 460, 200, "الصوابع", OLIVE, ease((u - 1.4) / 0.6));
  return s;
});
// 3: لكن البيبي لما بيتولد، أغلب رجله لسه غضروف طري مش عضم
shot(3, camMove([300, 560, 0.9], [320, 520, 1.05]), function (u, d, t) {
  var s = paper() + floorUnder(320, 668, 560, "flat", t), w = 1 + 0.02 * Math.sin(t * 6);
  s += footSec(310, 660, 1.15 * w, t, { oss: 0 });
  s += label(370, 568, 470, 380, "غضروف طري", BLUE, ease((u - 0.8) / 0.6)) + label(120, 593, 120, 830, "عضم", GREY, ease((u - 1.8) / 0.6));
  s += tag("بيبي حديث الولادة", 320, 230, (u - 0.2) / 0.4, INK, 26);
  return s;
});
// 4: والغضروف ده بيفضل يقسى ويتحول لعضم لحد ما الطفل يقرّب على تمنتاشر سنة
shot(4, camMove([320, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var s = paper() + floorUnder(320, 668, 560, "flat", t), k = clamp((u - 0.5) / (d - 1.0)), yr = Math.round(k * 18);
  s += footSec(310, 660, 1.15, t, { oss: k });
  s += numBox(ar(yr) + " سنة", 320, 250, (u - 0.2) / 0.3, 32) + hourBar(120, 860, 400, k, OLIVE, "", "");
  s += T("ولادة", 500, 940, 22, GREY, 800) + T("١٨ سنة", 140, 940, 22, OLIVE, 800);
  return s;
});
// 5: يعني أي ضغط مستمر على رجل طرية كده، ممكن يغيّر شكلها وهي بتكبر
shot(5, camMove([320, 560, 1.0], [360, 540, 1.1]), function (u, d, t) {
  var s = paper() + floorUnder(320, 690, 600, "flat", t), sh = ease((u - 0.2) / 0.8), pr = clamp((u - 1.0) / 1.6);
  s += footSec(300, 660, 1.05, t, { oss: 0, shoe: sh, see: 1, press: pr });
  s += tag("ضغط مستمر", 320, 240, (u - 1.0) / 0.4, BLOOD, 30) + tag("الشكل بيتغير", 320, 900, (u - 2.6) / 0.4, ORANGE, 28);
  return s;
});
// 6: والجزمة الضيقة بتلزق الصوابع في بعض وبتزنق الضوافر
shot(6, camMove([320, 520, 1.0], [320, 420, 1.3]), function (u, d, t) {
  var s = paper(), q = ease((u - 0.6) / 1.0), w = lerp(260, 170, q);
  s += footTop(320, 600, 1.3, t, { sq: q, red: clamp((u - 1.8) / 0.6) });
  s += shoeTop(320, 600, 1.3, w, 230, (u - 0.2) / 0.4);
  s += arrow(80, 420, 170, 420, BLOOD, 6, q) + arrow(560, 420, 470, 420, BLOOD, 6, q);
  s += label(320, 410, 470, 260, "الصوابع", OLIVE, ease((u - 1.0) / 0.6)) + label(300, 400, 470, 560, "الضوافر", BLOOD, ease((u - 2.0) / 0.6));
  return s;
});
// 7: والمشكلة إن البيبي مش هيقدر يقولك إن الجزمة ضيقة عليه
shot(7, camMove([320, 600, 1.0], [320, 620, 1.1]), function (u, d, t) {
  // نفس مشهد ٠: الأم قاعدة على رجليها، والبيبي قدامها على البوف لابس الجزمة ومضايق
  var s = scene(t), P = SIT, bx = 380, by = FL - 180, bs = 1.05, MXo = 150, MYo = FL + 10, MSc = 1.2;
  s += R(bx - 110, by - 6, 200, FL + 14 - by, "#c9b6d9", 2.6, 26) + '<rect x="' + (bx - 110) + '" y="' + (by - 6) + '" width="200" height="' + (FL + 14 - by) + '" rx="26" fill="url(#hatch)" opacity=".4"/>' + line(bx - 100, by + 30, bx + 80, by + 30, "#a993c4", 3);
  var a = footPos(bx, by, bs, P, "F"), b = footPos(bx, by, bs, P, "B"); a = [2 * bx - a[0], a[1]]; b = [2 * bx - b[0], b[1]];
  var kick = Math.sin(t * 9) * 3 * ease((u - 0.4) / 0.4);
  s += flip(bx, baby(bx, by + kick * 0.3, bs, P, t, { worry: 1, cry: u > 1.0 && Math.sin(t * 2) > 0 }));
  s += flip(b[0], shoeOnFoot(b[0], b[1], bs * BSC, SHOEPD)) + flip(a[0], shoeOnFoot(a[0], a[1] + kick, bs * BSC));
  s += cry(a[0] - 4, a[1] - 6, ease((u - 0.5) / 0.4), t);
  s += mama(MXo, MYo, MSc, t, { smile: 1, hand: [(a[0] - 40 - MXo) / MSc, (a[1] + 30 - MYo) / MSc] });
  s += pbub(540, 360, (u - 0.8) / 0.4, card(-60, -40, 120, 80) + T(Math.floor(t * 3) % 2 ? "…" : "؟", 0, 16, 46, GREY, 900));
  s += tag("مش هيقدر يقولك", 320, 260, (u - 1.2) / 0.4, ORANGE, 28);
  return s;
});
// 8: ورجله بتكبر بسرعة جدًا… ممكن تكبر نص مقاس كل شهرين تلاتة
shot(8, camMove([320, 540, 1.0], [320, 540, 1.04]), function (u, d, t) {
  var s = paper(), k = ease((u - 0.3) / (d - 0.8)), sc = lerp(0.5, 1.15, k);
  s += R(110, 260, 40, 600, "#f2d08a", 2.6, 4); for (var i = 0; i <= 20; i++) s += line(150, 860 - i * 30, i % 5 ? 132 : 122, 860 - i * 30, INK, 1.8);
  s += footTop(310, 860 - 250 * sc, sc, t, {});
  s += line(150, 860 - 250 * sc - 170 * sc, 420, 860 - 250 * sc - 170 * sc, ORANGE, 2.4, ' stroke-dasharray="8 6"');
  s += calN(530, 270, 0.6, "كل", u > 1.8 ? "٣" : "٢", "شهور", BLUE, (u - 0.2) / 0.4);
  s += tag("+ نص مقاس", 470, 870, (u - 2.2) / 0.4, ORANGE, 28);
  return s;
});
// 9: فالجزمة اللي كانت مظبوطة الشهر اللي فات، ممكن تكون النهارده ضيقة
shot(9, camMove([320, 540, 1.0], [320, 470, 1.12]), function (u, d, t) {
  var s = paper(), k = ease((u - 1.2) / 1.0), sc = lerp(1.0, 1.18, k);
  s += footTop(320, 640 - 30 * k, 1.1 * sc, t, { sq: k * 0.6, red: clamp((u - 2.2) / 0.5) });
  s += shoeTop(320, 640, 1.1, 250, 230, 1, SHOEPD);
  s += calN(150, 250, 0.55, "الشهر", "فات", "مظبوطة", OLIVE, (u - 0.1) / 0.4) + calN(490, 250, 0.55, "النهارده", "!", "ضيقة", BLOOD, (u - 1.4) / 0.4);
  s += (u < 1.3 ? check(150, 430, (u - 0.6) / 0.4) : crossMark(490, 430, 1, (u - 2.0) / 0.4));
  return s;
});
// 10: وكمان رجل البيبي هي اللي بيحس بيها الأرض
shot(10, camMove([320, 600, 1.0], [300, 700, 1.25]), function (u, d, t) {
  var s = scene(t), bx = 300, by = FL + 30, bs = 1.3;
  s += babyStand(bx, by, bs, t, { smile: 1 });
  var a = standFoot(bx, by, bs, "F"), b = standFoot(bx, by, bs, "B");
  for (var i = 0; i < 3; i++) { var p = wrap(t * 0.8 + i / 3, 0, 1); s += op(ease((u - 0.4) / 0.4) * (1 - p), E((a[0] + b[0]) / 2, a[1] + 14, 30 + p * 110, 6 + p * 20, "none", 0).replace('stroke="' + INK + '" stroke-width="0"', 'stroke="' + NERV + '" stroke-width="4"')); }
  s += tag("بيحس بالأرض", 450, 330, (u - 0.8) / 0.4, OLIVE, 30);
  return s;
});
// 11: تحت الرجل آلاف النهايات العصبية اللي بتعرف الأرض ناعمة ولا خشنة، مستوية ولا مايلة
shot(11, camMove([320, 600, 1.0], [320, 620, 1.04]), function (u, d, t) {
  var ph = u < 2.6 ? 0 : u < 4.2 ? 1 : 2, kind = ["flat", "rough", "tilt"][ph], s = paper() + floorUnder(320, 692, 600, kind, t);
  s += G(0, 0, 1, footSec(310, 680 - (ph === 1 ? 8 : 0), 1.05, t, { oss: 0, nerve: ease((u - 0.2) / 0.8) }), ph === 2 ? -7 : 0);
  s += label(340, 660, 470, 420, "نهايات عصبية", NERV === "#f2c230" ? ORANGE : NERV, ease((u - 0.6) / 0.6));
  s += tag(["ناعمة", "خشنة", "مايلة"][ph], 320, 900, pop((u - [1.6, 2.7, 4.3][ph]) / 0.35), BLUE, 30);
  s += numBox("آلاف", 160, 260, (u - 1.0) / 0.3, 26);
  return s;
});
// 12: والمخ بياخد الإحساس ده ويتعلم منه التوازن
shot(12, camMove([320, 560, 1.0], [320, 520, 1.04]), function (u, d, t) {
  var s = scene(t), bx = 260, by = FL + 10, bs = 1.3, P = STAND2;
  var lean = Math.sin(t * 3) * 6 * (1 - ease((u - 1.4) / 1.2));
  s += G(bx, by, 1, babyStand(0, 0, bs, t, { smile: u > 1.8 }), lean);
  var a = standFoot(bx, by, bs, "F"), hd = [bx + P.hd[0] * bs * BSC, by + P.hd[1] * bs * BSC];
  var path = [[a[0], a[1] - 4], [bx + 16, by - 120], [bx + 10, by - 260], [hd[0], hd[1]]];
  s += op(ease((u - 0.2) / 0.4), '<path d="' + smooth(path) + '" stroke="' + NERV + '" stroke-width="4" fill="none" stroke-dasharray="8 8"/>' + flow(path, t, 5, NERV, 0.6, 7));
  s += pbub(hd[0] + 90, hd[1] - 70, (u - 0.6) / 0.4, E(0, 0, 34, 26, "#f2b8c6", 2.2) + '<path d="M-24 -4 q8 -10 16 0 q8 -10 16 0 q8 -10 14 0" stroke="#b86a80" stroke-width="2" fill="none"/>' + circle(0, 0, 40, "none", false, 0).replace('stroke="' + INK + '" stroke-width="0"', 'stroke="' + NERV + '" stroke-width="' + f(2 + 2 * Math.sin(t * 6)) + '"'));
  s += seesaw(480, 600, 150, Math.sin(t * 3) * (1 - ease((u - 1.4) / 1.2)), t) + tag("التوازن", 480, 720, (u - 1.4) / 0.4, OLIVE, 30);
  return s;
});
// 13: والصوابع بتمسك في الأرض، فالعضلات الصغيرة اللي في القدم بتقوى
shot(13, camMove([390, 620, 1.3], [440, 630, 1.55]), function (u, d, t) {
  var s = paper() + floorUnder(320, 692, 600, "rough", t), c = 0.5 + 0.5 * Math.sin(t * 3.4);
  s += footSec(300, 680, 1.05, t, { oss: 0.1, curl: c * ease(u / 0.6), mus: ease((u - 1.4) / 1.4), curlOn: 1 });
  s += label(530, 650, 470, 470, "الصوابع بتمسك", BLUE, ease((u - 0.3) / 0.6)) + label(380, 655, 410, 760, "العضلات", BLOOD, ease((u - 1.6) / 0.6));
  s += tag("بتقوى 💪", 520, 840, (u - 2.4) / 0.4, OLIVE, 28);
  return s;
});
// 14: لكن الجزمة الجامدة بتعزل ده كله، كأنه بيتعلم المشي وهو لابس جوانتي في رجله
shot(14, camMove([320, 600, 1.0], [320, 590, 1.06]), function (u, d, t) {
  var s = paper() + floorUnder(320, 720, 620, "rough", t), sh = ease((u - 0.2) / 0.7), off = ease((u - 0.8) / 0.8), gl = ease((u - 2.6) / 0.6);
  s += footSec(300, 680, 1.0, t, { oss: 0, nerve: 1, nervOff: off, mus: 0.25, shoe: sh * (1 - gl), stiff: 1 });
  if (gl > 0) s += footSec(300, 680, 1.0, t, { oss: 0, glove: gl });
  s += tag("جزمة جامدة", 320, 230, (u - 0.3) / 0.4, "#6b5a45", 28) + tag("جوانتي!", 320, 900, (u - 2.9) / 0.4, ORANGE, 32);
  return s;
});
// 15: عشان كده أطباء الأطفال بيقولوا إن البيبي اللي لسه مابيمشيش مش محتاج جزمة خالص
shot(15, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = room(t), bx = 200, by = FL + 10, bs = 1.15;
  s += person(500, FL - 240, 2.4, POSE.STAND, { who: "fikri", coat: 1, flip: 1 });
  s += baby(bx, by, bs, SIT, t, { smile: 1 });
  s += pbub(220, 330, (u - 0.4) / 0.4, card(-120, -100, 240, 200) + babyShoe(0, 20, 1.6, 0) + '<path d="M-70 -70 L70 70 M70 -70 L-70 70" stroke="' + ORANGE + '" stroke-width="12" stroke-linecap="round"/>');
  s += tag("مش محتاج جزمة", 320, 950, (u - 1.6) / 0.4, ORANGE, 30) + tag("دكتور أطفال", 500, 230, (u - 0.2) / 0.4, BLUE, 24);
  return s;
});
// 16: ولو خايف عليه من البرد، شراب أو بوت قماش طري كفاية
shot(16, camMove([300, 620, 1.0], [270, 660, 1.2]), function (u, d, t) {
  var s = scene(t, { snow: 1 }), bx = 300, by = FL + 10, bs = 1.3, P = SIT;
  s += baby(bx, by, bs, P, t, { smile: 1 });
  var a = footPos(bx, by, bs, P, "F"), b = footPos(bx, by, bs, P, "B"), k = ease((u - 0.8) / 0.6);
  if (k > 0) s += op(k, sockOnFoot(b[0], b[1] - (1 - k) * 60, bs * BSC, SOCKD) + sockOnFoot(a[0], a[1] - (1 - k) * 60, bs * BSC));
  s += tag("❄ برد", 125, 260, (u - 0.1) / 0.4, BLUE, 24) + tag("شراب", 470, 380, (u - 1.0) / 0.4, BLUE, 28) + tag("بوت قماش طري", 440, 470, (u - 1.9) / 0.4, OLIVE, 26);
  s += sparkle(a[0], a[1] - 10, t, ease((u - 1.3) / 0.4), 5, 70);
  return s;
});
// 17: ولما يبدأ يمشي برة البيت، اختار جزمة نعلها طري وبيتني بسهولة
shot(17, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper(), b = 0.5 + 0.5 * Math.sin(t * 3.2), on = ease((u - 0.8) / 0.4);
  // جزمة طرية بتتني
  var soft = G(190, 520, 2.2, babyShoe(0, 0, 1, 0, { col: "#8fbfa0", colD: "#5f8f70" }), 0);
  s += '<g transform="translate(190 540) rotate(' + f(-18 * b * on) + ' 40 0) translate(-190 -540)">' + soft + '</g>';
  s += '<path d="M120 640 Q190 ' + f(690 - 30 * b * on) + ' 260 640" stroke="' + OLIVE + '" stroke-width="5" fill="none"/>' + arrow(250, 650, 270, 620, OLIVE, 5, on);
  s += G(470, 520, 2.2, babyShoe(0, 0, 1, 0, { col: "#a08060", colD: "#6b5a45", stiff: 1 }));
  s += check(190, 760, (u - 1.4) / 0.4) + crossMark(470, 760, 1.1, (u - 1.8) / 0.4);
  s += tag("نعل طري", 190, 340, (u - 0.6) / 0.4, OLIVE, 26) + tag("نعل جامد", 470, 340, (u - 1.6) / 0.4, "#6b5a45", 26);
  return s;
});
// 18: وسيب قدام صباعه الكبير مسافة قد عرض صباعك
shot(18, camMove([320, 560, 1.0], [360, 380, 1.35]), function (u, d, t) {
  var s = paper(), fp = ease((u - 0.8) / 0.8);
  s += footTop(320, 660, 1.1, t, {});
  s += shoeTop(320, 640, 1.1, 260, 290, 1, OLIVE);
  // صباع الأم (أفقي) داخل الفراغ
  var fx = lerp(620, 400, fp);
  if (fp > 0) s += shape("M" + f(fx) + " 370 L" + f(fx + 220) + " 370 L" + f(fx + 220) + " 410 L" + f(fx) + " 410 C" + f(fx - 22) + " 410 " + f(fx - 22) + " 370 " + f(fx) + " 370 Z", "#e9b48f", false, 2.6) + E(fx + 10, 390, 12, 14, NAIL, 1.6);
  s += line(270, 360, 270, 420, ORANGE, 3) + op(fp, arrow(250, 360, 250, 420, ORANGE, 4, 1) + arrow(250, 420, 250, 360, ORANGE, 4, 1));
  s += tag("≈ ١ سم", 190, 300, (u - 1.6) / 0.4, ORANGE, 26) + tag("قد عرض صباعك", 320, 900, (u - 1.8) / 0.4, OLIVE, 28);
  return s;
});
// 19: ولو لقيت رجله شكلها مفلطحة، ما تقلقش
shot(19, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper(), k = ease(u / 0.8);
  var FP = "M-60 200 C-80 130 -84 20 -76 -50 C-70 -110 -40 -130 0 -130 C46 -130 74 -104 80 -50 C88 20 84 130 64 200 C40 236 -40 236 -60 200 Z";
  s += G(320, 600, 1.4, op(k, '<path d="' + FP + '" fill="#d9a98a" opacity=".8" stroke="' + INK + '" stroke-width="2.4" stroke-dasharray="7 6"/>'));
  var TP = [[50, -158, 24], [14, -172, 17], [-14, -168, 15], [-40, -158, 13], [-62, -142, 11]]; for (var i = 0; i < 5; i++) s += G(320, 600, 1.4, op(k * 0.8, circle(TP[i][0], TP[i][1], TP[i][2], "#d9a98a", false, 0)));
  s += label(320, 640, 470, 840, "مفلطحة", BLUE, ease((u - 0.6) / 0.6)) + check(480, 300, (u - 1.4) / 0.4) + tag("ما تقلقش", 200, 300, (u - 1.5) / 0.4, OLIVE, 30);
  return s;
});
// 20: البيبي عنده طبقة دهن تحت قوس الرجل بتداريه، والقوس بيبان مع السنين
shot(20, camMove([320, 600, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var s = paper() + floorUnder(320, 668, 560, "flat", t), k = ease((u - 2.0) / 1.6);
  s += footSec(310, 660, 1.1, t, { oss: k * 0.7, fat: 1 - k, arch: k });
  s += label(290, 640, 200, 860, "طبقة دهن", ORANGE, ease((u - 0.5) / 0.6) * (1 - k));
  s += op(k, label(320, 624, 470, 860, "القوس", OLIVE, 1));
  s += numBox(ar(Math.round(1 + k * 5)) + " سنين", 320, 250, (u - 1.8) / 0.3, 28);
  return s;
});
// 21: وفي دراسة في الهند على أكتر من ألفين طفل…
shot(21, camMove([320, 540, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper();
  s += mapIndia(320, 400, 1.6, (u - 0.1) / 0.5);
  for (var i = 0; i < 10; i++) { var x = 100 + (i % 5) * 110, y = 760 + Math.floor(i / 5) * 140; s += kid(x, y, 0.75, i % 2, (u - 0.6 - i * 0.1) / 0.3, t); }
  s += numBox("+٢٠٠٠ طفل", 320, 620, (u - 1.6) / 0.3, 28) + tag("الهند", 470, 220, (u - 0.4) / 0.4, ORANGE, 26);
  return s;
});
// 22: اللي لبسوا جزم من صغرهم، الفلات فوت كان عندهم تلات أضعاف اللي كانوا بيمشوا حافيين
shot(22, camMove([320, 560, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var s = paper(), base = 820;
  s += line(80, base, 560, base, INK, 3);
  s += barC(200, base, 130, 450, "#c98a6a", ease((u - 0.3) / 1.0)) + barC(440, base, 130, 150, OLIVE, ease((u - 1.8) / 0.8));
  s += babyShoe(200, base + 60, 0.9, 0) + G(440, base + 70, 0.5, footTop(0, 0, 1, t, {}));
  s += T("بجزمة", 200, base + 130, 26, INK, 900) + T("حافي", 440, base + 130, 26, INK, 900);
  s += numBox("٨٫٦٪", 200, base - 480, (u - 1.3) / 0.3, 24) + numBox("٢٫٨٪", 440, base - 180, (u - 2.6) / 0.3, 24);
  s += tag("× ٣", 440, 400, (u - 3.4) / 0.4, ORANGE, 46) + tag("فلات فوت", 320, 200, (u - 0.2) / 0.4, BLUE, 28);
  return s;
});
// 23: «ولو وصلت لحد هنا متنساش تدوس لايك وتابعنا»: كارت الصفحة، ولايك، والإيد بتدوس «متابعة»
shot(23, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.0, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.0) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.1) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
