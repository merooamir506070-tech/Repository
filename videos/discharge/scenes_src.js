// أنواع الإفرازات: مشهد لكل سطر (0 لـ27)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// رسمات مشتركة: قطاع الحوض من قدام frontSec()، والميكروسكوب micro()، وطبق العينة dish()، ودايرة الدورة cycle().
var UT = "#d98c86", UTD = "#b86a66", CAVC = "#9c4a4c", VG = "#e7a3a6", VGL = "#f7d9d6", GOOD = "#8fb65a", BAD = "#9a6bb0", YEAST = "#f4ead2", TRI = "#a9b84a", NAVY = "#2f3b57";
var LK = { clear: "#dcecf2", white: "#fffdf6", cream: "#f7ecd0", brown: "#8a5a3c", clump: "#fffaf0", grey: "#c3c5c2", froth: "#c9cf62" };

function smell(x, y, t, k, col, n) { var s = ""; n = n || 3; for (var i = 0; i < n; i++) { var q = (t * 0.45 + i / n) % 1; s += op(k * Math.sin(q * Math.PI), '<path d="M' + f(x + (i - (n - 1) / 2) * 38) + ' ' + f(y - q * 70) + ' q-14 -18 0 -36 t0 -36" stroke="' + (col || OLIVE) + '" stroke-width="6" fill="none" stroke-linecap="round"/>'); } return s; }

// طبق عينة من فوق، جواه إفراز بشكله
function dish(x, y, r, type, t, o) {
  o = o || {}; var a = o.amt == null ? 1 : o.amt, c = LK[type], g = circle(0, 0, r, "#e3ebee", false, 3) + circle(0, 0, r * 0.88, "#8fa3ad", false, 1.6) + '<circle r="' + f(r * 0.88) + '" fill="url(#hatch)" opacity=".16"/>';
  var P = []; for (var i = 0; i < 12; i++) { var an = i / 12 * 6.283, rr = r * 0.62 * a * (1 + 0.13 * Math.sin(i * 2.3 + t * 1.3) + 0.06 * Math.sin(i * 5)); P.push([Math.cos(an) * rr, Math.sin(an) * rr * 0.86]); }
  P.push(P[0]);
  if (type === "clump") {
    for (var j = 0; j < 22; j++) { var b = hsh(j + 2) * 6.283, d = Math.sqrt(hsh(j + 31)) * r * 0.6 * a, w = r * (0.1 + 0.09 * hsh(j + 9)); g += E(Math.cos(b) * d + Math.sin(t * 1.5 + j) * 1.5, Math.sin(b) * d, w * 1.25, w, j % 3 ? c : "#f1e6cc", 1.8); }
  } else {
    g += '<path d="' + smooth(P) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.4" opacity="' + (type === "clear" ? 0.85 : 1) + '"/>';
    g += '<path d="M' + f(-r * 0.36 * a) + ' ' + f(-r * 0.2 * a) + ' q' + f(r * 0.12) + ' ' + f(-r * 0.16) + ' ' + f(r * 0.32) + ' ' + f(-r * 0.14) + '" stroke="#fff" stroke-width="' + f(r * 0.06) + '" fill="none" stroke-linecap="round" opacity=".9"/>';
    if (type === "froth") for (var k = 0; k < 20; k++) { var b2 = hsh(k + 5) * 6.283, d2 = Math.sqrt(hsh(k + 17)) * r * 0.5 * a, q = (t * 0.5 + hsh(k)) % 1; g += op(1 - q * q, '<circle cx="' + f(Math.cos(b2) * d2) + '" cy="' + f(Math.sin(b2) * d2) + '" r="' + f(r * 0.1 * (0.4 + q)) + '" fill="#eef0b4" stroke="' + INK + '" stroke-width="1.6"/>'); }
  }
  return G(x, y, 1, g);
}

// بكتيريا نافعة (عصيّات خضرا) وضارة (كور بنفسجي بشعر)
function rod(x, y, s, a) { return G(x, y, s, R(-24, -8, 48, 16, GOOD, 2, 8) + line(-14, -3, 8, -3, "#d6e8b4", 3), a); }
function badG(x, y, s, t) { var g = ""; for (var i = 0; i < 8; i++) { var a = i * 0.785 + t * 0.5; g += line(Math.cos(a) * 14, Math.sin(a) * 14, Math.cos(a) * 23, Math.sin(a) * 23, INK, 2); } return G(x, y, s, g + circle(0, 0, 16, BAD, true, 2.2) + circle(-5, -3, 3, "#fff", false, 1) + circle(5, -3, 3, "#fff", false, 1)); }
// طفيل التريكوموناس: كمثرى وليه أسواط
function trich(x, y, s, t, rot) { var g = ""; for (var i = 0; i < 4; i++) { var w = Math.sin(t * 9 + i * 1.3) * 9; g += '<path d="M0 -30 Q' + f((i - 1.5) * 12 + w) + ' -52 ' + f((i - 1.5) * 22 - w) + ' -76" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>'; } g += line(0, 34, 0, 54, INK, 3) + shape("M0 40 C-26 22 -30 -30 0 -34 C30 -30 26 22 0 40 Z", TRI, true, 2.4) + E(0, -12, 9, 11, "#6c7a2a", 1.6); return G(x, y, s, g, rot); }
// خيوط فطريات بتنمو: k من 0 لـ1
function hyph(r, k) { var g = ""; for (var i = 0; i < 6; i++) { var a = i * 1.047 + 0.4, x = 0, y = 0, P = [[0, 0]]; for (var j = 1; j <= 5; j++) { var b = a + Math.sin(i * 3 + j * 1.7) * 0.5; x += Math.cos(b) * r * 0.18 * k; y += Math.sin(b) * r * 0.18 * k; P.push([x, y]); } g += tube(P, 8, YEAST); for (var m = 1; m <= 5; m++) g += op((k * 6 - m) , E(P[m][0] + 10, P[m][1] - 8, 9, 8, "#fffaf0", 1.8)); } return g; }
// عدسة ميكروسكوب، o.good/o.bad عدد، o.yeast 0..1، o.tri عدد
function micro(x, y, r, t, o) {
  o = o || {}; var g = circle(0, 0, r, o.bg || "#f7e7e2", false, 0), i, a, d;
  for (i = 0; i < (o.good || 0); i++) { a = hsh(i + 1) * 6.283; d = Math.sqrt(hsh(i + 21)) * r * 0.86; g += rod(Math.cos(a) * d + Math.sin(t + i) * 6, Math.sin(a) * d + Math.cos(t * 0.8 + i) * 6, 1, hsh(i + 4) * 180 + Math.sin(t + i) * 12); }
  for (i = 0; i < (o.bad || 0); i++) { a = hsh(i + 61) * 6.283; d = Math.sqrt(hsh(i + 81)) * r * 0.82; g += badG(Math.cos(a) * d + Math.sin(t * 1.4 + i) * 7, Math.sin(a) * d + Math.cos(t + i) * 7, 1, t + i); }
  if (o.yeast) g += hyph(r, o.yeast);
  for (i = 0; i < (o.tri || 0); i++) { a = i * 2.2 + t * 0.35; g += trich(Math.cos(a) * r * 0.48, Math.sin(a) * r * 0.48, 0.85, t + i, a * 57.3 + 180); }
  return G(x, y, 1, circle(6, 8, r + 10, INK, false, 0) + circle(0, 0, r + 10, "#6f7780", false, 3) + clipD(circD(0, 0, r), g) + '<circle r="' + f(r) + '" fill="none" stroke="' + INK + '" stroke-width="3"/>');
}

// ── قطاع الحوض من قدام ── القناة من (320,640) لـ(320,890)
// o.flow لون الإفراز النازل، o.cells خلايا بتنزل، o.good بكتيريا نافعة على الجدار (0..1)، o.jet مية داخلة، o.hl توهج
function frontSec(t, o) {
  o = o || {}; var s = "", BODY = "M100 250 C92 390 44 520 40 670 L40 1100 L296 1100 L312 900 L328 900 L344 1100 L600 1100 L600 670 C596 520 548 390 540 250 Z";
  s += shape(BODY, "#f3d5c0", false, 3) + clipD(BODY, '<rect x="0" y="200" width="640" height="900" fill="url(#hatch)" opacity=".14"/>' + line(90, 250, 550, 250, INK, 2.4, ' stroke-dasharray="10 8"'));
  var bone = shape("M118 430 C140 350 232 372 250 480 C240 560 214 600 210 640 C236 690 262 720 296 744 L290 772 C236 760 186 720 170 650 C130 590 104 510 118 430 Z", BONE, true, 2.4) + E(206, 690, 15, 20, "#f3d5c0", 2);
  s += op(0.75, bone + flip(320, bone));
  // الأنابيب والمبايض
  var tb = '<path d="M262 410 C210 370 160 390 150 440" stroke="' + INK + '" stroke-width="21" fill="none" stroke-linecap="round"/><path d="M262 410 C210 370 160 390 150 440" stroke="' + UT + '" stroke-width="16" fill="none" stroke-linecap="round"/>' + line(150, 440, 134, 458, UTD, 6) + line(150, 440, 150, 464, UTD, 6) + line(150, 440, 166, 458, UTD, 6) + E(176, 486, 30, 20, "#f0c9a8", 2.4);
  s += tb + flip(320, tb);
  // المهبل: جدار وقناة
  s += shape("M276 610 C262 680 268 800 284 890 L356 890 C372 800 378 680 364 610 Z", VG, true, 2.8) + shape("M296 640 C288 700 292 810 302 892 L338 892 C348 810 352 700 344 640 Z", VGL, false, 1.8);
  for (var i = 0; i < 7; i++) s += line(278, 668 + i * 30, 292, 672 + i * 30, UTD, 2) + line(362, 668 + i * 30, 348, 672 + i * 30, UTD, 2);
  // الرحم وعنق الرحم
  s += shape("M320 356 C400 352 424 412 398 470 C376 520 358 556 356 632 C346 654 294 654 284 632 C282 556 264 520 242 470 C216 412 240 352 320 356 Z", UT, true, 2.8);
  s += shape("M320 440 C346 432 366 416 372 420 C364 460 334 520 327 640 L313 640 C306 520 276 460 268 420 C274 416 294 432 320 440 Z", CAVC, false, 1.8);
  if (o.good > 0) for (var g = 0; g < 14; g++) s += op(clamp(o.good * 14 - g), rod((g % 2 ? 302 : 338) + Math.sin(t + g) * 2, 664 + g * 15 + (o.sweep ? -o.sweep * (60 + g * 9) : 0), 0.5, 80 + Math.sin(t + g) * 16));
  if (o.flow) s += flow([[320, 630], [316, 700], [324, 780], [320, 880], [318, 960]], t, 8, o.flow, 0.22, 9, 1, INK);
  if (o.cells) for (var c = 0; c < 5; c++) { var q = (t * 0.22 + c / 5 + 0.06) % 1; s += G(320 + Math.sin(q * 12 + c) * 9, 650 + q * 310, 0.8, shape("M-14 -6 L2 -14 L15 -3 L9 12 L-9 11 Z", "#e2a08e", false, 1.8) + circle(0, 0, 3.4, CAVC, false, 0)); }
  if (o.hl) s += '<rect x="250" y="600" width="140" height="310" rx="60" fill="none" stroke="' + ORANGE + '" stroke-width="5" opacity="' + f(0.5 + 0.5 * Math.sin(t * 5)) + '"/>';
  return s;
}

// دايرة الدورة ٢٨ يوم: p موضع المؤشر (0..1)
function cycle(x, y, r, p, t) {
  var g = circle(0, 0, r + 26, "#f8f2e4", false, 2.6); var arc = function (a, b, col) { var A = a * 6.283 - 1.571, B = b * 6.283 - 1.571; return '<path d="M' + f(Math.cos(A) * r) + ' ' + f(Math.sin(A) * r) + ' A' + r + ' ' + r + ' 0 ' + (b - a > 0.5 ? 1 : 0) + ' 1 ' + f(Math.cos(B) * r) + ' ' + f(Math.sin(B) * r) + '" stroke="' + col + '" stroke-width="30" fill="none"/>'; };
  g += arc(0, 0.18, "#c8545a") + arc(0.18, 0.4, "#e9dcc0") + arc(0.4, 0.55, "#8fc3e6") + arc(0.55, 0.999, "#f1cf8a");
  for (var i = 0; i < 28; i++) { var a = i / 28 * 6.283 - 1.571; g += line(Math.cos(a) * (r - 15), Math.sin(a) * (r - 15), Math.cos(a) * (r + 15), Math.sin(a) * (r + 15), INK, 1.4, ' opacity=".6"'); }
  var b = p * 6.283 - 1.571; g += line(0, 0, Math.cos(b) * (r - 22), Math.sin(b) * (r - 22), INK, 7) + circle(0, 0, 11, INK, false, 0) + circle(Math.cos(b) * r, Math.sin(b) * r, 20 + 2 * Math.sin(t * 5), ORANGE, false, 3);
  return G(x, y, 1, g);
}

// لباس داخلي قطن على حبل: fade بقعة باهتة
function panty(x, y, s, col, fade, t) {
  var g = shape("M-90 -50 L90 -50 L84 -14 C50 -6 30 24 24 56 L-24 56 C-30 24 -50 -6 -84 -14 Z", col, true, 2.8) + line(-88, -38, 88, -38, INK, 1.6, ' stroke-dasharray="6 5"');
  if (fade > 0) g += '<ellipse cx="0" cy="28" rx="' + f(20 * fade) + '" ry="' + f(24 * fade) + '" fill="#d9a88c" opacity="' + f(0.9 * clamp(fade)) + '"/>';
  g += R(-70, -72, 12, 34, WOOD, 2, 3) + R(58, -72, 12, 34, WOOD, 2, 3);
  return G(x, y, s, g, Math.sin(t * 1.8) * 3);
}
function rope(y) { return '<path d="M-100 ' + y + ' Q320 ' + (y + 24) + ' 740 ' + y + '" stroke="' + INK + '" stroke-width="4" fill="none"/>'; }
function fish(x, y, s, t) { var w = Math.sin(t * 5) * 8; return G(x, y, s, shape("M70 0 L" + f(118) + " " + f(-34 + w) + " L" + f(106) + " " + f(w * 0.5) + " L118 " + f(34 + w) + " Z", "#7f9db0", true, 2.4) + shape("M-90 0 C-50 -52 30 -48 78 0 C30 48 -50 52 -90 0 Z", "#a9c3d1", true, 2.8) + '<path d="M-48 -28 q18 28 0 56" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' + circle(-64, -8, 5, INK, false, 0) + '<path d="M-20 -14 q10 14 0 28 M6 -14 q10 14 0 28 M32 -12 q8 12 0 24" stroke="' + INK + '" stroke-width="1.8" fill="none"/>'); }
function rx(x, y, k, name) { return pbub(x, y, k, card(-66, -84, 132, 168, "#fff") + T("Rx", -34, -44, 30, BLUE, 900) + line(-44, -14, 44, -14, "#9aa3ad", 4) + line(-44, 8, 44, 8, "#9aa3ad", 4) + T(name, 0, 58, 24, INK, 900)); }
function microscope(x, y, s) { return G(x, y, s, R(-90, 90, 180, 24, "#3b4652", 2.6, 8) + '<path d="M50 92 C120 40 104 -74 -6 -66" stroke="' + INK + '" stroke-width="30" fill="none"/><path d="M50 92 C120 40 104 -74 -6 -66" stroke="#5b7fa3" stroke-width="23" fill="none"/>' + R(-70, 38, 154, 14, METAL, 2.4, 3) + G(-14, -46, 1, R(-20, -84, 40, 110, "#e9ecef", 2.6, 6) + R(-14, 26, 28, 34, METALD, 2.4, 3) + R(-25, -106, 50, 26, "#3b4652", 2.4, 5), -12)); }
function swab(x, y, rot) { return G(x, y, 1, R(-5, -10, 10, 170, WOOD, 2, 4) + E(0, -20, 13, 24, "#fff", 2.4), rot); }
function noIco(k, x, y) { return pbub(x, y, k, '<circle r="58" fill="none" stroke="' + BEAM + '" stroke-width="9"/>' + line(-41, -41, 41, 41, BEAM, 9)); }
// علامة حكة: خطوط حمرا متعرجة
function itch(x, y, s, t) { var g = ""; for (var i = 0; i < 3; i++) { var j = Math.sin(t * 12 + i) * 4; g += '<path d="M' + f(-26 + i * 26 + j) + ' -30 l10 14 l-14 12 l10 16 l-12 14" stroke="' + BEAM + '" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; } return G(x, y, s, g); }
function flame(x, y, s, t) { var w = Math.sin(t * 9) * 5; return G(x, y, s, shape("M0 40 C-40 30 -36 -10 -14 -30 C-12 -14 -2 -14 " + f(w) + " -56 C22 -30 38 0 30 22 C24 36 12 40 0 40 Z", ORANGE, false, 2.6) + shape("M0 38 C-18 30 -14 6 " + f(w * 0.5) + " -10 C14 6 18 28 0 38 Z", "#f6d36a", false, 1.6)); }
function pillPack(x, y, s, n) { var g = card(-120, -90, 240, 180, "#e6edf2"); for (var i = 0; i < 21; i++) { var px = -93 + (i % 7) * 31, py = -46 + Math.floor(i / 7) * 46; g += circle(px, py, 12, i < n ? "#b9c4cc" : "#f3a9b8", false, 2) + (i < n ? line(px - 6, py - 6, px + 6, py + 6, INK, 2) : ""); } return G(x, y, s, g); }

// ══ المشاهد ═════════════════════════════════════════════════
// الست رقم ٢ من قدام. الأصل عند الرجلين. من غير خيارات: بتفكر، إيد على دقنها والتانية ساندة الكوع
// o.l / o.r: [كوع، إيد] للدراع الشمال واليمين (على الشاشة)، o.smile مبسوطة، o.calm عادية، o.preg حامل، o.coat بالطو دكتورة، o.look اتجاه العين
function womanF(x, y, s, t, o) {
  o = o || {}; var b = Math.sin(t * 2.2) * 1.5, tilt = Math.sin(t * 1.1) * 3, sw = Math.sin(t * 1.6) * 3, lx = o.look == null ? Math.sin(t * 1.3) * 3.5 : o.look * 3.5 + Math.sin(t * 1.3), bl = (t % 3.1) < 0.12 ? 0.12 : 1, g = "", h = "", u = "";
  var limb = function (P, col) { var d = poly(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="31" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="' + d + '" stroke="' + col + '" stroke-width="25" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; };
  // رجلين ببنطلون واسع
  g += E(-30, -7, 21, 10, SKINB, 2.2) + E(30, -7, 21, 10, SKINB, 2.2);
  g += shape("M-48 -312 L48 -312 C54 -220 58 -110 60 -12 L6 -12 L0 -232 L-6 -12 L-60 -12 C-58 -110 -54 -220 -48 -312 Z", TROUS, true, 2.6) + line(-32, -280, -36, -30, INK, 1.4, ' opacity=".4"') + line(32, -280, 36, -30, INK, 1.4, ' opacity=".4"');
  // الشعر اللي ورا
  u += '<path d="M-46 -556 C-62 -500 ' + f(-66 + sw) + ' -420 ' + f(-58 + sw) + ' -352 L' + f(58 + sw) + ' -352 C' + f(66 + sw) + ' -420 62 -500 46 -556 Z" fill="' + HAIRS + '" stroke="' + INK + '" stroke-width="2.2"/>';
  // الرقبة والبلوزة
  u += R(-13, -508, 26, 48, SKINS, 2.2, 6);
  u += shape("M-20 -470 C-38 -464 -58 -456 -62 -438 L-50 -384 L-54 -296 Q0 -282 54 -296 L50 -384 L62 -438 C58 -456 38 -464 20 -470 L0 -440 Z", BLOUSE, true, 2.6);
  u += shape("M-17 -472 L0 -442 L17 -472 C8 -464 -8 -464 -17 -472 Z", SKINB, false, 1.8) + '<path d="M-52 -318 Q0 -304 52 -318" stroke="' + INK + '" stroke-width="1.8" fill="none"/>';
  if (o.preg) u += E(0, -346, 60, 54, BLOUSE, 2.6) + '<path d="M-34 -314 Q0 -296 34 -314" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".6"/>';
  if (o.coat) u += shape("M-54 -300 L54 -300 L62 -150 L-62 -150 Z", "#f7f7f2", true, 2.6) + line(0, -440, 0, -152, INK, 1.8) + circle(8, -380, 3, INK, false, 0) + circle(8, -330, 3, INK, false, 0) + R(-44, -270, 28, 32, "none", 1.6, 3) + R(16, -270, 28, 32, "none", 1.6, 3) + '<path d="M-24 -466 C-30 -410 0 -396 0 -396 C0 -396 30 -410 24 -466 M0 -396 L0 -376" stroke="#3b3f46" stroke-width="4.5" fill="none"/>' + circle(0, -368, 9, METAL, false, 2.2);
  // الراس
  h += circle(-41, 2, 8, SKINB, false, 2) + circle(41, 2, 8, SKINB, false, 2) + circle(-42, 13, 3.6, "#f4efe0", false, 1.2) + circle(42, 13, 3.6, "#f4efe0", false, 1.2);
  h += shape("M-41 -14 C-42 28 -22 54 0 55 C22 54 42 28 41 -14 C38 -52 -38 -52 -41 -14 Z", SKINB, false, 2.6);
  h += '<ellipse cx="-25" cy="20" rx="8" ry="5" fill="#f0a58e" opacity=".7"/><ellipse cx="25" cy="20" rx="8" ry="5" fill="#f0a58e" opacity=".7"/>';
  [-17, 17].forEach(function (e) { h += E(e, 2, 9, 7.5 * bl, "#fff", 1.8); if (bl === 1) h += circle(e + lx, 1, 4.4, "#3a2418", false, 0) + circle(e + lx + 1.4, -0.6, 1.4, "#fff", false, 0); h += line(e - 9, -2, e + 9, -2, INK, 2.4); });
  h += o.smile || o.calm ? '<path d="M-27 -15 q9 -8 18 -2 M27 -15 q-9 -8 -18 -2" stroke="' + HAIRS + '" stroke-width="3.2" fill="none" stroke-linecap="round"/>' : line(-27, -14, -10, -20, HAIRS, 3.4) + line(27, -14, 10, -20, HAIRS, 3.4);
  h += '<path d="M-1 6 q-5 12 3 13" stroke="' + SKINS + '" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="' + (o.smile ? "M-13 31 q13 13 26 0" : o.calm ? "M-9 34 q9 3 18 0" : "M-9 35 q9 -6 18 0") + '" stroke="#b8434f" stroke-width="3.6" fill="none" stroke-linecap="round"/>';
  // الشعر من فوق: فرق على الجنب وخصل على الجنبين
  h += '<path d="M0 -62 C-46 -66 -54 -18 -48 40 C-47 62 -50 84 -52 100 L-36 100 C-34 60 -40 20 -34 -8 C-28 -26 -16 -34 -8 -46 C8 -28 30 -26 35 -6 C40 20 34 60 36 100 L52 100 C50 84 47 62 48 40 C54 -18 46 -66 0 -62 Z" fill="' + HAIRS + '" stroke="' + INK + '" stroke-width="2"/>';
  h += '<path d="M-8 -46 C10 -40 34 -34 41 -4 M-44 -10 C-46 20 -42 60 -44 94 M44 -4 C46 20 42 60 44 94" stroke="' + HAIRS2 + '" stroke-width="1.8" fill="none"/>';
  // الدراع الساند تحت، وبعده الراس، وبعده الإيد اللي على الدقن
  var LA = o.l || [[-66, -366], [36, -352]];
  u += limb([[-52, -436], LA[0], LA[1]], o.l ? BLOUSE : BLOUSED) + circle(LA[1][0], LA[1][1], 12, SKINB, false, 2.2);
  u += G(0, -548, 1, h, tilt);
  if (o.r) u += limb([[52, -436], o.r[0], o.r[1]], BLOUSE) + circle(o.r[1][0], o.r[1][1], 12, SKINB, false, 2.2);
  else u += limb([[52, -436], [68, -362], [26, -462]], BLOUSE) + shape("M14 -466 C6 -478 4 -490 12 -494 C18 -500 32 -498 36 -486 C38 -474 34 -464 26 -460 Z", SKINB, false, 2.2) + line(13, -484, 24, -486, INK, 1.4) + line(12, -477, 24, -478, INK, 1.4);
  return G(x, y, s, g + '<g transform="translate(0 ' + f(b) + ')">' + u + '</g>');
}
// 0: الست محتارة وحواليها نقط بألوان مختلفة
shot(0, camMove([320, 600, 1.0], [320, 590, 1.07]), function (u, d, t) {
  var s = room(t) + womanF(165, FL, 1.03, t);
  var L = [["white", 330, 330], ["froth", 350, 560], ["brown", 500, 610], ["grey", 370, 780], ["clear", 530, 810]];
  for (var i = 0; i < L.length; i++) s += pbub(L[i][1] + 10, L[i][2] + Math.sin(t * 1.8 + i) * 12, (u - 0.2 - i * 0.18) / 0.35, dropS(0, 0, 1.5, LK[L[i][0]]));
  return s + qMark(510, 390, (u - 1.9) / 0.35, t, 1.1);
});
// 1: الطبيعي ولا محتاج دكتورة
shot(1, camMove([320, 580, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var s = paper();
  s += pbub(170, 580, (u - 0.5) / 0.35, card(-140, -250, 280, 480) + dish(0, -90, 100, "white", t) + T("طبيعي", 0, 90, 42, OLIVE, 900) + check(0, 160, 1));
  s += pbub(470, 580, (u - 1.4) / 0.35, card(-140, -250, 280, 480) + dish(0, -90, 100, "froth", t) + T("محتاج دكتورة", 0, 86, 34, ORANGE, 900) + G(0, 160, 0.5, medCard(0, 0, 1)));
  return s + qMark(320, 330, (u - 0.1) / 0.35, t, 0.8);
});
// 2: اطمني
shot(2, camMove([320, 600, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var s = room(t) + womanF(165, FL, 1.03, t, { smile: 1, l: [[-78, -368], [-6, -398]], r: [[68, -366], [60, -298]] });
  s += pbub(470, 620, (u - 1.2) / 0.35, dropS(0, 0, 3.4, LK.white)) + check(520, 700, (u - 2.4) / 0.35);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.4 + i / 3, 0, 1); s += op(Math.sin(q * 3.14), heart(330 + i * 26, 470 - q * 110, 0.6, "#e07a8a")); }
  return s + tag("طبيعية جدًا", 460, 830, (u - 2.6) / 0.3, OLIVE, 32);
});
// 3: المهبل بينضف نفسه
shot(3, camMove([320, 610, 1.0], [320, 640, 1.12]), function (u, d, t) {
  var s = paper() + frontSec(t, { flow: LK.white, cells: u > 1.2 });
  s += label(360, 740, 440, 690, "المهبل", BLUE, ease((u - 0.2) / 0.5), 24) + label(330, 850, 415, 820, "خلايا قديمة", ORANGE, ease((u - 2.0) / 0.5), 19);
  return s + label(380, 400, 440, 320, "الرحم", OLIVE, ease((u - 0.1) / 0.5), 24);
});
// 4: بكتيريا نافعة ووسط حمضي
shot(4, camMove([320, 590, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = paper() + micro(320, 590, 215, t, { good: Math.round(26 * ease(u / 1.0)), bg: "#fbeadf" });
  for (var i = 0; i < 6; i++) { var a = i * 1.047, b = Math.abs(Math.sin(t * 2.2 + i)); s += op(ease((u - 2.4) / 0.4), badG(320 + Math.cos(a) * (248 + b * 40), 590 + Math.sin(a) * (248 + b * 40), 1.1, t)); }
  return s + tag("بكتيريا نافعة", 320, 300, (u - 0.5) / 0.3, OLIVE, 28) + pbub(320, 890, (u - 1.5) / 0.35, card(-150, -44, 300, 88, "#fbe3a2") + T("وسط حمضي", 0, 13, 36, INK, 900));
});
// 5: الشكل الطبيعي
shot(5, camMove([320, 590, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = paper() + pbub(175, 440, (u - 1.0) / 0.35, dish(0, 0, 125, "clear", t)) + pbub(465, 440, (u - 1.6) / 0.35, dish(0, 0, 125, "white", t));
  s += tag("شفاف", 175, 600, (u - 1.1) / 0.3, BLUE, 30) + tag("أبيض خفيف", 465, 600, (u - 1.7) / 0.3, INK, 30);
  s += op(ease((u - 2.5) / 0.3), itch(175, 760, 1, t)) + noIco((u - 2.7) / 0.3, 175, 760) + tag("من غير حكة", 175, 875, (u - 2.7) / 0.3, OLIVE, 26);
  return s + smell(465, 800, t, ease((u - 3.3) / 0.3), "#9a8f7a") + noIco((u - 3.5) / 0.3, 465, 760) + tag("من غير ريحة", 465, 875, (u - 3.5) / 0.3, OLIVE, 26);
});
// 6: بياض البيض والتبويض
shot(6, camMove([320, 590, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var g = 40 + 90 * ease((u - 0.6) / 1.4) + Math.sin(t * 2) * 10, s = paper(), y = 350;
  // إفراز بيمط بين صباعين
  s += '<path d="M' + f(320 - g) + ' ' + (y - 34) + ' Q320 ' + (y - 8 + g * 0.05) + ' ' + f(320 + g) + ' ' + (y - 34) + ' L' + f(320 + g) + ' ' + (y + 34) + ' Q320 ' + (y + 14 + g * 0.1) + ' ' + f(320 - g) + ' ' + (y + 34) + ' Z" fill="' + LK.clear + '" stroke="' + INK + '" stroke-width="2.4" opacity=".9"/>' + line(320 - g * 0.6, y - 4, 320 + g * 0.5, y - 2, "#fff", 5);
  var fg = function (x, dir) { return G(x, y, 1, '<path d="M0 -36 C' + (dir * 30) + ' -50 ' + (dir * 130) + ' -40 ' + (dir * 190) + ' -44 L' + (dir * 190) + ' 44 C' + (dir * 130) + ' 40 ' + (dir * 30) + ' 50 0 36 C' + (-dir * 16) + ' 20 ' + (-dir * 16) + ' -20 0 -36 Z" fill="' + SKINB + '" stroke="' + INK + '" stroke-width="2.6"/>'); };
  s += fg(320 - g, -1) + fg(320 + g, 1);
  // بيضة مكسورة
  s += pbub(135, 690, (u - 1.4) / 0.35, card(-100, -120, 200, 250) + '<path d="M-74 20 C-80 -20 -20 -40 20 -30 C70 -26 84 20 50 44 C10 66 -60 60 -74 20 Z" fill="#eef4f4" stroke="' + INK + '" stroke-width="2.4"/>' + circle(4, 8, 25, "#f2b632", false, 2.4) + T("بياض البيض", 0, 104, 28, INK, 900));
  return s + pbub(430, 690, (u - 2.2) / 0.35, cycle(0, 0, 130, lerp(0.2, 0.48, ease((u - 2.4) / 1.0)), t)) + tag("التبويض", 430, 890, (u - 3.2) / 0.3, BLUE, 32);
});
// 7: بعد التبويض
shot(7, camMove([320, 590, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = paper() + cycle(320, 760, 112, lerp(0.48, 0.75, ease((u - 0.1) / 1.2)), t) + dish(320, 370, 122, "cream", t);
  return s + tag("أبيض أو كريمي", 320, 550, (u - 1.2) / 0.3, "#a87a2a", 30) + check(480, 300, (u - 2.4) / 0.35) + tag("بعد التبويض", 320, 940, (u - 0.2) / 0.3, "#a87a2a", 28);
});
// 8: البني
shot(8, camMove([320, 590, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var p = 0.95 + 0.25 * (0.5 - 0.5 * Math.cos(Math.min(u, 2.4) / 2.4 * 3.14)), s = paper() + cycle(320, 760, 112, p, t) + dish(320, 370, 122, "brown", t);
  return s + tag("دم قديم", 320, 550, (u - 2.2) / 0.3, "#8a5a3c", 34) + tag("قبل الدورة أو بعدها", 320, 940, (u - 0.5) / 0.3, "#c8545a", 28);
});
// 9: الحمل
shot(9, camMove([320, 600, 1.0], [320, 600, 1.06]), function (u, d, t) {
  var s = room(t) + womanF(165, FL, 1.03, t, { smile: 1, preg: 1, l: [[-80, -372], [-26, -384]], r: [[80, -362], [28, -312]] });
  for (var i = 0; i < 4; i++) s += pbub(420 + (i % 2) * 110, 780 - Math.floor(i / 2) * 130 + Math.sin(t * 2 + i) * 6, (u - 0.8 - i * 0.35) / 0.3, dropS(0, 0, 1.5, LK.white));
  s += op(ease((u - 1.6) / 0.3), arrow(350, 840, 350, 610, ORANGE, 9, ease((u - 1.6) / 0.6)));
  return s + tag("ممكن تزيد", 450, 540, (u - 1.9) / 0.3, ORANGE, 28) + check(480, 900, (u - 2.8) / 0.3);
});
// 10: حبوب منع الحمل
shot(10, camMove([320, 590, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var k = 0.5 + 0.5 * Math.sin(u * 2.2 - 1.6), s = paper() + pillPack(320, 420, 1.45, Math.floor(u * 4));
  s += pbub(180, 760, (u - 1.4) / 0.35, dish(0, 0, 105, "clear", t, { amt: 0.55 + 0.4 * k })) + pbub(460, 760, (u - 1.8) / 0.35, dish(0, 0, 105, "cream", t, { amt: 1 - 0.45 * k }));
  s += op(ease((u - 1.8) / 0.3), line(292, 745, 348, 745, ORANGE, 7) + line(348, 745, 334, 733, ORANGE, 7) + line(292, 775, 348, 775, ORANGE, 7) + line(292, 775, 306, 787, ORANGE, 7));
  return s + tag("حبوب منع الحمل", 320, 610, (u - 0.5) / 0.3, BLUE, 28) + tag("الشكل والكمية", 320, 920, (u - 2.4) / 0.3, ORANGE, 28);
});
// 11: جسمك بيطلب مساعدة
shot(11, camMove([320, 610, 1.0], [320, 680, 1.2]), function (u, d, t) {
  var b = 0.5 + 0.5 * Math.sin(t * 7), s = paper() + frontSec(t, { flow: LK.froth, hl: 1 });
  s += pbub(480, 380, (u - 0.7) / 0.35, op(0.25 + 0.4 * b, circle(0, 0, 96, "#ff8a6a", false, 0)) + shape("M-42 34 L-42 -8 C-42 -62 42 -62 42 -8 L42 34 Z", b > 0.5 ? "#f0574a" : "#b8433a", true, 2.8) + R(-56, 34, 112, 22, "#3b4652", 2.6, 5));
  return s + tag("مساعدة", 470, 500, (u - 1.6) / 0.3, BEAM, 28);
});
// 12: الفطريات
shot(12, camMove([320, 590, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = paper() + dish(175, 430, 130, "clump", t);
  s += pbub(470, 430, (u - 0.7) / 0.35, E(0, 30, 120, 34, "#d9e4ea", 2.6) + (function () { var g = ""; for (var i = 0; i < 16; i++) g += E(-70 + (i % 6) * 28 + hsh(i) * 10, 10 - Math.floor(i / 6) * 24, 22, 17, i % 2 ? "#fffdf6" : "#f3ecd8", 1.8); return g; })() + '<path d="M-124 26 C-110 110 110 110 124 26 C90 58 -90 58 -124 26 Z" fill="#7fa0b8" stroke="' + INK + '" stroke-width="2.8"/>');
  s += tag("متكتّل", 175, 590, (u - 0.2) / 0.3, INK, 28) + tag("جبنة قريش", 470, 590, (u - 0.9) / 0.3, INK, 28);
  s += op(ease((u - 1.6) / 0.3), itch(90, 710, 1.1, t)) + tag("حكة", 90, 800, (u - 1.6) / 0.3, BEAM, 28) + pbub(550, 710, (u - 2.0) / 0.3, flame(0, 0, 1, t)) + tag("حرقان", 550, 800, (u - 2.0) / 0.3, BEAM, 28);
  return s + pbub(320, 790, (u - 2.8) / 0.35, micro(0, 0, 118, t, { yeast: ease((u - 2.9) / 1.2), bg: "#f0dccf" })) + tag("فطريات", 320, 950, (u - 3.3) / 0.3, ORANGE, 32);
});
// 13: ٣ من كل ٤ ستات
shot(13, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = paper(), C = [BLOUSE, "#5b8fa8", "#c79a3e", "#7d9a5a"];
  for (var i = 0; i < 4; i++) { var on = i < 3 ? ease((u - 1.3 - i * 0.4) / 0.3) : 0, x = 110 + i * 140; s += op(on, circle(x, 640, 68, "#fbd9a0", false, 0)) + G(x, 740 + Math.sin(t * 2 + i) * 4, 1, op(i < 3 ? 1 : 0.55, womanI(1.6, on > 0.5 ? C[i] : PUTTY))); }
  return s + numBox(ar(counter(u, 1.1, 2.6, 0, 75)) + "٪", 320, 380, (u - 0.9) / 0.3, 60) + tag("مرة على الأقل", 320, 910, (u - 3.2) / 0.3, ORANGE, 32);
});
// 14: رمادي وريحة سمك
shot(14, camMove([320, 590, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = paper() + dish(175, 470, 130, "grey", t) + tag("رمادي", 175, 640, (u - 0.1) / 0.3, "#6d7370", 30);
  s += pbub(470, 500, (u - 1.2) / 0.35, fish(0, 0, 1.15, t)) + smell(470, 430, t, ease((u - 1.4) / 0.3), "#7d8f6a") + tag("ريحة سمك", 470, 640, (u - 1.5) / 0.3, BLUE, 30);
  return s + pbub(320, 820, (u - 2.5) / 0.35, micro(0, 0, 110, t, { good: 5, bad: 9 })) + tag("خلل في التوازن", 320, 975, (u - 3.0) / 0.3, ORANGE, 30);
});
// 15: ميزان البكتيريا
function scaleB(u, t, k) {
  var gd = "", bd = "", n = Math.round(lerp(7, 2, k)), m = Math.round(lerp(2, 9, k));
  for (var i = 0; i < n; i++) gd += rod(-34 + (i % 3) * 34, -2 - Math.floor(i / 3) * 20, 0.8, 10 * Math.sin(i * 3));
  for (var j = 0; j < m; j++) bd += badG(-40 + (j % 4) * 27, -8 - Math.floor(j / 4) * 32, 0.85, t + j);
  return balance(320, 460, lerp(-0.7, 0.9, k), t, gd, bd);
}
shot(15, camMove([320, 580, 1.0], [320, 580, 1.06]), function (u, d, t) {
  var k = ease((u - 0.3) / 1.6);
  return paper() + scaleB(u, t, k) + tag("النافعة قلّت", 160, 800, (u - 0.7) / 0.3, OLIVE, 28) + tag("التانية زادت", 480, 800, (u - 1.9) / 0.3, "#7a4c90", 28);
});
// 16: الريحة بعد العلاقة، ومن غير حكة
shot(16, camMove([320, 590, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = room(t).replace(/$/, "");
  s += R(60, 560, 26, 330, WOOD, 2.6, 6) + R(80, 760, 500, 100, "#e9dfcb", 2.6, 10) + R(80, 700, 500, 80, "#b9c9d8", 2.6, 24) + '<rect x="80" y="700" width="500" height="80" rx="24" fill="url(#hatch)" opacity=".25"/>' + R(96, 650, 100, 60, "#fff", 2.4, 22) + R(170, 660, 100, 56, "#f3dfe2", 2.4, 22) + R(90, 860, 18, 110, WOOD, 2.4, 3) + R(552, 860, 18, 110, WOOD, 2.4, 3);
  s += heart(190, 580 + Math.sin(t * 3) * 6, 1.4, "#e07a8a") + smell(410, 690, t, ease((u - 0.6) / 0.4), "#7d8f6a", 5);
  s += tag("الريحة بتزيد", 410, 520, (u - 0.9) / 0.3, ORANGE, 28);
  return s + pbub(0, 0, (u - 2.0) / 0.01, op(ease((u - 2.0) / 0.3), circle(480, 930, 62, "#f8f2e4", false, 2.4) + itch(480, 930, 0.8, t))) + noIco((u - 2.2) / 0.3, 480, 930) + tag("غالبًا من غير حكة", 230, 930, (u - 2.2) / 0.3, OLIVE, 26);
});
// 17: التريكوموناس
shot(17, camMove([320, 590, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = paper() + dish(175, 420, 130, "froth", t) + tag("أصفر مخضر", 455, 380, (u - 0.2) / 0.3, "#7c8420", 32) + tag("رغاوي", 455, 470, (u - 1.0) / 0.3, INK, 32);
  return s + pbub(320, 740, (u - 1.9) / 0.35, micro(0, 0, 165, t, { tri: 3, bg: "#eef0d6" })) + tag("التريكوموناس", 320, 960, (u - 3.0) / 0.3, ORANGE, 32);
});
// 18: الزوج يتعالج معاها
shot(18, camMove([320, 610, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = room(t) + womanF(125, FL, 1.03, t, { calm: 1, look: 1, l: [[-68, -366], [-60, -298]], r: [[72, -364], [92, -334]] }) + flip(490, zizo(490, FL, 1.15, t, { hand: [85, -300] }));
  s += G(254, 560, 0.85, rx(0, 0, (u - 1.4) / 0.35, "ليها")) + G(386, 560, 0.85, rx(0, 0, (u - 1.7) / 0.35, "ليه"));
  return s + tag("في نفس الوقت", 320, 320, (u - 2.0) / 0.3, ORANGE, 32);
});
// 19: التحليل هو اللي بيحسم
shot(19, camMove([320, 590, 1.0], [320, 590, 1.06]), function (u, d, t) {
  var s = paper(), C = ["white", "grey", "froth", "brown"];
  for (var i = 0; i < 4; i++) s += pbub(110 + i * 140, 370, (u - i * 0.12) / 0.3, dropS(0, 0, 1.7, LK[C[i]]) + T("؟", 0, 16, 34, i === 3 ? "#fff" : INK, 900));
  s += pbub(230, 700, (u - 1.4) / 0.35, microscope(0, 0, 1.6)) + op(ease((u - 1.6) / 0.3), swab(470, 560 + Math.sin(t * 2.4) * 8, 28));
  return s + tag("  مش تشخيص  ", 450, 480, (u - 0.9) / 0.3, BEAM, 28) + tag("التحليل بيحسم", 400, 940, (u - 2.0) / 0.3, OLIVE, 34);
});
// 20: بلاش علاج من نفسك
shot(20, camMove([320, 590, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = paper() + bottle(170, 520, 1.8, "#5b8fa8", "فطريات", Math.sin(t * 2) * 3) + tag("علاج فطريات", 170, 730, (u - 0.3) / 0.3, BLUE, 28);
  s += micro(470, 520, 120, t, { good: 3, bad: 10 }) + tag("بكتيريا", 470, 730, (u - 1.9) / 0.3, "#7a4c90", 28);
  s += arrow(255, 520, 335, 520, INK, 8, ease((u - 1.5) / 0.4)) + crossMark(296, 520, 1.0, (u - 2.4) / 0.3);
  return s + tag("بلاش من نفسك", 320, 880, (u - 0.6) / 0.3, BEAM, 34);
});
// 21: الدش المهبلي بيجرف البكتيريا النافعة
shot(21, camMove([320, 610, 1.0], [320, 640, 1.08]), function (u, d, t) {
  var k = ease((u - 1.1) / 1.6), s = paper() + frontSec(t, { good: 1 - 0.85 * k, sweep: k * 0.35 });
  for (var i = 0; i < 12; i++) { var q = (t * 1.1 + i / 12) % 1; s += op(ease(u / 0.3) * (1 - q * 0.7), line(320 + Math.sin(i * 2) * 12, 960 - q * 280, 320 + Math.sin(i * 2) * 14, 930 - q * 280, "#4f9fd0", 7)); }
  s += G(320, 975, 1, shape("M-12 -40 L12 -40 L18 20 C70 40 70 120 0 124 C-70 120 -70 40 -18 20 Z", "#7fb6dc", true, 2.8));
  return s + tag("البكتيريا النافعة", 158, 820, (u - 0.4) / 0.3, OLIVE, 19) + crossMark(440, 880, 1.1, (u - 1.0) / 0.3);
});
// 22: مية من بره وهدوم قطن
shot(22, camMove([320, 590, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = paper(), i;
  s += '<path d="M20 400 L130 400 C180 400 180 430 180 470" stroke="' + INK + '" stroke-width="44" fill="none"/><path d="M20 400 L130 400 C180 400 180 430 180 470" stroke="' + METAL + '" stroke-width="37" fill="none"/>' + R(84, 336, 20, 46, METALD, 2.4, 3) + R(54, 322, 80, 20, BLUE, 2.4, 9);
  for (i = 0; i < 9; i++) { var q = (t * 1.3 + i / 9) % 1; s += line(168 + (i % 3) * 12, 478 + q * 190, 168 + (i % 3) * 12, 504 + q * 190, "#4f9fd0", 7); }
  s += E(180, 712, 90 + 6 * Math.sin(t * 4), 16, "#a9d4ec", 2.4) + tag("مية من برّه", 180, 800, (u - 0.3) / 0.3, BLUE, 28) + check(180, 900, (u - 0.7) / 0.3);
  s += pbub(465, 560, (u - 1.0) / 0.35, line(-160, -62, 170, -62, INK, 4) + panty(0, 0, 1.35, "#fbfaf2", 0, t)) + tag("قطن", 465, 800, (u - 1.4) / 0.3, OLIVE, 32) + check(465, 900, (u - 1.7) / 0.3);
  return s;
});
// دكتورة: شعر بني فاتح وبالطو أبيض طويل وسماعة
function docW(x, t) { var c = [HAIRS, HAIRS2, BLOUSE, BLOUSED]; HAIRS = "#8a5230"; HAIRS2 = "#6b3d22"; BLOUSE = "#f7f7f2"; BLOUSED = "#d9d9d2"; var m = womanF(x, FL, 1.0, t, { smile: 1, coat: 1, look: -1, l: [[-74, -368], [-96, -338]], r: [[68, -366], [60, -298]] }); HAIRS = c[0]; HAIRS2 = c[1]; BLOUSE = c[2]; BLOUSED = c[3]; return m; }
// 23: روحي للدكتورة
shot(23, camMove([320, 610, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var s = room(t) + womanF(110, FL, 0.95, t, { look: 1, l: [[-66, -366], [-10, -338]], r: [[70, -366], [12, -332]] }) + docW(542, t), L = ["اللون اتغير", "الريحة اتغيرت", "حكة", "دم في غير ميعاده"], A = [0.9, 1.6, 2.7, 3.3];
  s += pbub(320, 560, (u - 0.5) / 0.35, card(-118, -170, 236, 340, "#fff") + R(-40, -186, 80, 30, METAL, 2.4, 6));
  for (var i = 0; i < 4; i++) { var k = ease((u - A[i]) / 0.3); s += op(k, T(L[i], 306, 458 + i * 72, 21, INK, 800) + circle(415, 450 + i * 72, 11, BEAM, false, 2)); }
  return s + tag("الدكتورة", 530, 300, (u - 0.2) / 0.3, BLUE, 26);
});
// 24: نفس اليوم
shot(24, camMove([320, 590, 1.0], [320, 590, 1.05]), function (u, d, t) {
  var s = paper();
  s += pbub(120, 520, (u - 0.4) / 0.35, card(-95, -190, 190, 380) + thermoM(0, 50, 1, 0.55 + 0.35 * ease((u - 0.6) / 0.8), BEAM) + T("سخونية", 0, 160, 30, INK, 900));
  s += pbub(320, 520, (u - 1.2) / 0.35, card(-95, -190, 190, 380) + shape("M-52 -150 C-44 -90 -66 -20 -70 70 L70 70 C66 -20 44 -90 52 -150 Z", SKINB, true, 2.6) + line(0, -14, 0, -4, INK, 3) + painI(0, 20, 0.8, t) + T("وجع بطن", 0, 160, 30, INK, 900));
  s += pbub(520, 520, (u - 2.3) / 0.35, card(-95, -190, 190, 380) + G(-28, 112, 0.42, womanF(0, 0, 1, t, { preg: 1, l: [[-80, -372], [-26, -384]], r: [[80, -362], [28, -312]] })) + dropS(48, -20 + 6 * Math.sin(t * 4), 0.7, "#c8545a") + dropS(48, 50 + 6 * Math.sin(t * 4 + 1), 0.7, "#8fc3e6") + T("حمل ودم أو مية", 0, 160, 21, INK, 900));
  return s + pbub(320, 850, (u - 4.2) / 0.3, G(0, 0, 1 + 0.04 * Math.sin(t * 8), card(-190, -58, 380, 116, "#f6c9bd") + T("في نفس اليوم", 0, 18, 48, BEAM, 900)));
});
// 25: بقعة باهتة على الهدوم الغامقة
shot(25, camMove([320, 590, 1.0], [340, 580, 1.08]), function (u, d, t) {
  var s = paper() + R(-600, FL, 1840, 600, "#dcc9a6", 0, 0) + line(-600, FL, 1240, FL, INK, 2.6) + rope(320) + panty(440, 404, 1.6, NAVY, ease((u - 1.0) / 0.8), t);
  s += womanF(130, FL, 1.03, t, { smile: u > 3.2 ? 1 : 0, look: 1, l: [[-68, -366], [-60, -298]], r: [[96, -412], [122, -486]] });
  s += ring(440, 450, 62, t, ease((u - 1.6) / 0.6));
  return s + tag("بقعة باهتة", 450, 620, (u - 1.7) / 0.3, ORANGE, 30) + tag("  متتخضيش  ", 450, 730, (u - 3.4) / 0.3, OLIVE, 36);
});
// 26: الحموضة بتبهت القماش
shot(26, camMove([320, 590, 1.0], [320, 620, 1.12]), function (u, d, t) {
  var k = ease((u - 1.6) / 2.6), s = paper(), g = R(50, 560, 540, 330, NAVY, 3, 8), i;
  for (i = 0; i < 27; i++) g += line(50 + i * 20 + 10, 562, 50 + i * 20 + 10, 888, "#54638a", 3, ' stroke-dasharray="10 10" stroke-dashoffset="' + (i % 2) * 10 + '"');
  g += E(320, 725, 170 * k, 105 * k, "#d9a88c", 0, ' opacity=".85"') + E(320, 725, 110 * k, 66 * k, "#f0cdb4", 0, ' opacity=".8"');
  for (i = 0; i < 27; i++) if (Math.abs(320 - (60 + i * 20)) < 160 * k) g += line(60 + i * 20, 650, 60 + i * 20, 800, "#c08e72", 2, ' stroke-dasharray="10 10"');
  s += g;
  for (i = 0; i < 3; i++) { var q = (t * 0.7 + i / 3) % 1; s += op(1 - q * q * q, dropS(250 + i * 70, 400 + q * q * 300, 1.0, LK.white)); }
  return s + pbub(320, 330, (u - 0.5) / 0.35, card(-165, -44, 330, 88, "#fbe3a2") + T("حموضة طبيعية", 0, 13, 36, INK, 900)) + tag("بتبهّت اللون", 320, 940, (u - 3.4) / 0.3, ORANGE, 32);
});
// 27: مشهد المتابعة: لايك، وبعدين متابعة
shot(27, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.1, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35));
  var hp = ease((u - (tap - 0.7)) / 0.6) - ease((u - (tap + 0.3)) / 0.5), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += handTap(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.3) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.4) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
