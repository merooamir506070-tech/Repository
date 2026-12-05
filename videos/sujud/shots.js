// السجود (ستايل 3D زي المرجع): جسم عضلات أحمر بإضاءة، وجلد زجاجي بيبان منه الهيكل العظمي والمخ الأزرق المنوّر، في مسجد بأعمدة وأشعة نور.
// العالم 640×1138 والنص (320, 569). الجسم مرسوم مرة واحدة (sujud3d) والكاميرا بتتنقل بين أجزائه.
var STILL = {};
var BLOOD = "#b8483e", BLOODL = "#e8a59b", DRUG = "#fbfaf2", SHIRT = "#4f7aa0", SCRUB = "#6f9f94", SCRUBD = "#4f7d72", SHEET = "#a9c3cf", STEEL = "#b9bcc0", SCREEN = "#1f2a2a", ECG = "#7ee08a", MINUS = "#46698a", SEPIA = "#e2cfa6", WOOD = "#9a6a3e", COAT = "#3a3430";
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function E(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function card(x, y, w, h, fill) { return R(x + 5, y + 6, w, h, INK, 0, 14) + R(x, y, w, h, fill || "#f8f2e4", 2.6, 14); }
function tag(text, x, y, k, col, sz, fill) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.66 + 40; return G(x, y, k, card(-w / 2, -sz * 0.9, w, sz * 1.8, fill) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
function bubble(text, x, y, k, sz, tx) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.6 + 40; return G(x, y, k, '<path d="M' + f(-w / 2 + 14) + ' ' + f(-sz) + ' H' + f(w / 2 - 14) + ' Q' + f(w / 2) + ' ' + f(-sz) + ' ' + f(w / 2) + ' ' + f(-sz + 14) + ' V' + f(sz - 14) + ' Q' + f(w / 2) + ' ' + f(sz) + ' ' + f(w / 2 - 14) + ' ' + f(sz) + ' H' + f((tx || 0) + 14) + ' L' + f(tx || 0) + ' ' + f(sz + 26) + ' L' + f((tx || 0) - 4) + ' ' + f(sz) + ' H' + f(-w / 2 + 14) + ' Q' + f(-w / 2) + ' ' + f(sz) + ' ' + f(-w / 2) + ' ' + f(sz - 14) + ' V' + f(-sz + 14) + ' Q' + f(-w / 2) + ' ' + f(-sz) + ' ' + f(-w / 2 + 14) + ' ' + f(-sz) + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="2.6"/>' + T(text, 0, sz * 0.36, sz, INK, 800)); }
// نقطة على خط متعرج (مصفوفة نقط) عند نسبة p من 0 لـ1
function along(P, p) {
  var L = [0], i; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  var tgt = clamp(p) * L[L.length - 1]; for (i = 1; i < P.length; i++) if (L[i] >= tgt) { var k = (tgt - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]; }
  return P[P.length - 1];
}
function poly(P) { return P.map(function (q, i) { return (i ? "L" : "M") + f(q[0]) + " " + f(q[1]); }).join(" "); }
function vessel(P, w, col) { return '<path d="' + poly(P) + '" stroke="' + INK + '" stroke-width="' + f(w + 3) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + poly(P) + '" stroke="' + (col || BLOODL) + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
var SKINB = "#f2c7a6", SKINS = "#e3a98a", ART = "#d4552f", ARTL = "#e9824f";
var HALF = [[17, -226], [20, -210], [56, -201], [88, -189], [103, -167], [108, -128], [112, -80], [118, -32], [125, 18], [131, 58], [122, 60], [113, 22], [103, -24], [94, -74], [88, -116], [84, -76], [80, -30], [84, 20], [90, 64], [86, 112], [78, 168], [74, 205], [66, 252], [58, 300], [56, 328], [34, 328], [30, 300], [26, 252], [22, 205], [16, 140], [8, 92], [0, 84]];
function mir(P) { return P.map(function (q) { return [-q[0], q[1]]; }); }
// منحنى ناعم بيعدّي على كل النقط (Catmull-Rom)، مقفول
function smoothClosed(P) { var n = P.length, d = "M" + f(P[0][0]) + " " + f(P[0][1]);
  for (var i = 0; i < n; i++) { var p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n];
    d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6) + " " + f(p1[1] + (p2[1] - p0[1]) / 6) + " " + f(p2[0] - (p3[0] - p1[0]) / 6) + " " + f(p2[1] - (p3[1] - p1[1]) / 6) + " " + f(p2[0]) + " " + f(p2[1]); }
  return d + " Z"; }
var BODY_D = smoothClosed(HALF.concat(mir(HALF).reverse().slice(1, -1)));
function artery(P, w, col) { return '<path d="' + poly(P) + '" stroke="' + (col || ART) + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
function flow(P, t, n, col, sp, r, maxp) { var s = ""; for (var i = 0; i < n; i++) { var p = ((t * (sp || 0.35) + i / n) % 1) * (maxp == null ? 1 : maxp), q = along(P, p); s += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + (r || 5) + '" fill="' + (col || DRUG) + '" stroke="' + INK + '" stroke-width="1.2"/>'; } return s; }

// ══ مساعدات ════════════════════════════════════════════════════════
var MUSCLE = "#e2a596", CAV = "#f7e6dc", LINING = "#c0605a", LES = "#7d2c3a", LESL = "#c9566a", HORM = "#6f93b8", EGG = "#f6e7c8", PERI = "#d99a8c", BLAD = "#efd98f", BOWEL = "#e8c2a2", CHOC = "#5a3020", DRESS = "#d8a93a", SLEEVE = "#4f7aa0", HAIR = "#3b2c24", CLINIC = "#eef3f1";
function wrap(v, a, b) { var w = b - a; return a + (((v - a) % w) + w) % w; }
function pbub(x, y, k, inner) { k = pop(k); return k <= 0 ? "" : G(x, y, k, inner); }
function clipD(d, inner) { var id = "cd" + (++CLIPN); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
var CLIPN = 0;
function nb(text, x, y, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = (sz || 22) * 1.45; var w = text.length * sz * 0.56 + 28; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')"><rect x="' + f(-w / 2) + '" y="' + f(-sz * 0.95) + '" width="' + f(w) + '" height="' + f(sz * 1.6) + '" rx="5" fill="' + INK + '"/><text x="0" y="' + f(sz * 0.32) + '" text-anchor="middle" style="font:800 ' + sz + 'px Noto Sans Arabic;fill:#fff;direction:rtl">' + text + '</text></g>'; }
function check(x, y, k) { return pbub(x, y, k, circle(0, 0, 46, OLIVE, false, 3) + '<path d="M-20 2 L-6 16 L22 -14" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); }
function qMark(x, y, k, t) { return pbub(x, y, k, G(0, 0, 1, circle(0, 0, 58, BONE, false, 3) + T("؟", 0, 32, 96, ORANGE, 900), Math.sin((t || 0) * 3) * 8)); }
function dropS(x, y, s, col) { return G(x, y, s || 1, shape("M0 -34 C14 -12 22 0 22 12 A22 22 0 0 1 -22 12 C-22 0 -14 -12 0 -34 Z", col || LINING, false, 2.4) + '<path d="M-10 8 a10 10 0 0 0 8 12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'); }
function calPg(x, y, txt, flip, head) {
  var g = R(-80, -70, 160, 150, BONE, 3, 8) + R(-80, -70, 160, 40, head || ORANGE, 3, 8) + circle(-40, -70, 6, INK, false, 0) + circle(40, -70, 6, INK, false, 0) + T(txt, 0, 50, 54, INK, 900);
  return G(x, y, 1, '<g transform="scale(1 ' + f(1 - 0.9 * Math.sin(clamp(flip) * Math.PI)) + ')">' + g + '</g>');
}
function counter(u, d0, d1, a, b) { return Math.round(lerp(a, b, ease((u - d0) / (d1 - d0)))); }


// ══ ثوابت ومكان الجسم ═══════════════════════════════════════════════
var VEIN = "#4f86d8", VEINL = "#9cc4ff", GOLD = "#d0892a", ALPHA = "#7ee08a", GLASS = "#cfe9ff", BONEC = "#efe2c6", MUS = "#9a2629", NIGHT = "#0f1418";
var BX = 320, BY = 800, BS = 1.22, SCX = 470, SCY = 400;
function WX(x) { return BX + BS * x; }
function WY(y) { return BY + BS * y; }
function cam(x, y, z) { return [WX(x), WY(y + 10), z]; }
function camTo(a, b) { return camMove(cam(a[0], a[1], a[2]), cam(b[0], b[1], b[2])); }
function camAt(x, y, z0, z1) { return camTo([x, y, z0], [x, y, z1 == null ? z0 * 1.06 : z1]); }
function sm(P) { return smoothClosed(P); }

// ══ المسجد في الخلفية (إحداثيات العالم) ═══════════════════════════════
function mosque(t, rays) {
  var s = '<rect x="-700" y="-700" width="2040" height="2600" fill="url(#wallG)"/>', fy = 700;
  // أقواس غامقة بين الأعمدة
  var cols = [-120, 110, 340, 570, 800];
  for (var i = 0; i < cols.length - 1; i++) { var a = cols[i] + 45, b = cols[i + 1] - 45, m = (a + b) / 2, w = b - a; s += '<path d="M' + f(a) + ' ' + fy + ' V260 Q' + f(a) + ' ' + f(260 - w * 0.7) + ' ' + f(m) + ' ' + f(260 - w * 0.75) + ' Q' + f(b) + ' ' + f(260 - w * 0.7) + ' ' + f(b) + ' 260 V' + fy + ' Z" fill="url(#archG)"/>'; }
  // أعمدة رخام بتيجان
  for (var j = 0; j < cols.length; j++) { var x = cols[j]; s += '<rect x="' + f(x - 40) + '" y="-200" width="80" height="' + (fy + 200) + '" fill="url(#colG)"/>' + '<rect x="' + f(x - 52) + '" y="150" width="104" height="34" fill="url(#colG)"/><rect x="' + f(x - 46) + '" y="184" width="92" height="14" fill="#7d766a"/>' + '<rect x="' + f(x - 50) + '" y="' + (fy - 40) + '" width="100" height="40" fill="url(#colG)"/>'; }
  // أشعة نور من فوق شمال
  var rk = rays == null ? 0.7 : rays;
  for (var r = 0; r < 5; r++) { var x0 = -60 + r * 120, sh = 0.75 + 0.25 * Math.sin(t * 0.8 + r * 1.7); s += '<path d="M' + f(x0) + ' -120 L' + f(x0 + 70) + ' -120 L' + f(x0 + 330) + ' 900 L' + f(x0 + 160) + ' 900 Z" fill="url(#rayG)" opacity="' + f(rk * sh * 0.55) + '"/>'; }
  // الأرضية: موكيت تركواز بنقش نجوم بالمنظور
  s += '<rect x="-700" y="' + fy + '" width="2040" height="1400" fill="url(#floorG)"/>';
  for (var row = 0; row < 9; row++) { var yy = fy + 14 + Math.pow(row, 1.55) * 22, sc = 0.45 + row * 0.16, sp = 70 * sc; for (var c = -6; c < 16; c++) { var xx = c * sp + (row % 2) * sp / 2 - 40; s += '<path d="M' + f(xx) + ' ' + f(yy - 6 * sc) + ' L' + f(xx + 3 * sc) + ' ' + f(yy) + ' L' + f(xx) + ' ' + f(yy + 6 * sc) + ' L' + f(xx - 3 * sc) + ' ' + f(yy) + ' Z M' + f(xx - 7 * sc) + ' ' + f(yy) + ' L' + f(xx + 7 * sc) + ' ' + f(yy) + '" stroke="#8fb9bd" stroke-width="' + f(1.2 * sc) + '" fill="#a9cfd2" opacity=".45"/>'; } }
  // غبار في النور
  for (var k = 0; k < 26; k++) { var px = wrap(hash(k) * 900 + t * 8 * (hash(k + 4) - 0.4), -100, 760), py = wrap(hash(k + 9) * 800 + t * 6, 0, 800); s += '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + f(1 + hash(k + 2) * 1.8) + '" fill="#fff6dc" opacity="' + f(0.2 + 0.4 * Math.abs(Math.sin(t + k))) + '"/>'; }
  return s;
}
// السجادة تحت الجسم (إحداثيات محلية)
function rug() {
  var d = "M-262 -22 L232 -22 L262 34 L-292 34 Z";
  return '<path d="M-276 44 L270 44 L262 34 L-292 34 Z" fill="#3a0d0a"/>' + '<path d="' + d + '" fill="url(#rugG)" stroke="#c9973a" stroke-width="6"/><path d="' + d + '" fill="url(#rugP)"/>' + '<path d="M-246 -14 L218 -14 L240 26 L-272 26 Z" fill="none" stroke="#e2b862" stroke-width="2" stroke-dasharray="6 4" opacity=".8"/>';
}

// ══ الجسم الساجد (وشه ناحية الشمال، الأرض y = 0) ═════════════════════
var P_HEAD = [-182, -42], P_BRAIN = [-199, -41], P_HEART = [-52, -96], P_NECK = [-128, -78], P_KNEE = [40, -16], P_HIP = [108, -142], P_FORE = [-178, -2], P_HAND = [-150, -2], P_TOES = [160, -2], P_DIA = [-6, -112], P_ANK = [170, -16], P_SHO = [-104, -100], P_ELB = [-70, -40], P_WRI = [-126, -10];
// العضلات: [النقط، محور الألياف، تدرج]
var M_FAR = [
  [[[-96, -98], [-74, -92], [-52, -44], [-60, -30], [-74, -38]], [[-90, -96], [-60, -34]]],
  [[[-64, -46], [-50, -36], [-98, -8], [-120, -4], [-118, -16]], [[-58, -42], [-118, -10]]],
  [[[100, -150], [124, -130], [70, -26], [44, -10], [30, -24], [74, -128]], [[110, -140], [40, -18]]],
  [[[30, -34], [74, -40], [134, -30], [170, -26], [174, -8], [120, -4], [40, 0]], [[34, -20], [172, -16]]]
];
var M_NEAR = [
  // الضهر واللاتس
  [[[-132, -100], [-104, -130], [-40, -154], [30, -170], [96, -192], [140, -186], [154, -152], [134, -120], [84, -106], [20, -92], [-40, -74], [-92, -62], [-130, -76]], [[-120, -96], [140, -170]]],
  // الإلية
  [[[92, -186], [130, -198], [160, -178], [164, -142], [146, -118], [114, -122], [96, -150]], [[100, -180], [150, -130]]],
  // الفخد
  [[[140, -152], [154, -120], [84, -32], [58, -6], [24, -8], [26, -42], [82, -140]], [[130, -140], [38, -20]]],
  // سمانة الرجل
  [[[28, -36], [72, -44], [130, -34], [174, -28], [180, -8], [122, -2], [40, 4], [18, -14]], [[30, -20], [176, -16]]],
  // القدم واقفة على الصوابع
  [[[164, -30], [188, -66], [202, -60], [186, -10], [164, 0], [150, -4]], [[194, -62], [160, -4]]],
  // الرقبة
  [[[-158, -58], [-128, -102], [-104, -90], [-140, -40]], [[-150, -48], [-112, -98]]],
  // الكتف
  [[[-134, -110], [-98, -124], [-76, -100], [-82, -66], [-112, -68], [-132, -86]], [[-122, -116], [-90, -70]]],
  // العضد
  [[[-108, -82], [-82, -94], [-56, -44], [-66, -28], [-86, -36]], [[-98, -88], [-64, -34]]],
  // الساعد
  [[[-82, -48], [-60, -36], [-108, -6], [-134, -2], [-132, -16]], [[-70, -42], [-130, -8]]]
];
function fibers(P, ax, n, col, w) {
  var a = ax[0], b = ax[1], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, s = "";
  for (var i = -n; i <= n; i++) { var o = i * 5.5, bow = 6 * Math.sin(i * 0.7); s += '<path d="M' + f(a[0] - dx * 0.2 + nx * o) + ' ' + f(a[1] - dy * 0.2 + ny * o) + ' Q' + f((a[0] + b[0]) / 2 + nx * (o + bow)) + ' ' + f((a[1] + b[1]) / 2 + ny * (o + bow)) + ' ' + f(b[0] + dx * 0.2 + nx * o) + ' ' + f(b[1] + dy * 0.2 + ny * o) + '" stroke="' + col + '" stroke-width="' + (w || 1.1) + '" fill="none"/>'; }
  return clipD(sm(P), s);
}
// الأشكال الكبيرة المتصلة: الجذع مع الفخد، والساق مع القدم، والدراع
var S_TRUNK = [[-142, -98], [-100, -134], [-40, -158], [30, -174], [96, -196], [138, -202], [166, -178], [168, -140], [150, -100], [104, -42], [72, -10], [42, 4], [18, -14], [24, -48], [60, -100], [82, -120], [40, -94], [-10, -76], [-60, -60], [-102, -48], [-146, -40], [-160, -60]];
var S_LEG = [[22, -32], [80, -46], [140, -36], [170, -32], [190, -72], [206, -64], [188, -10], [166, 2], [150, -2], [100, 3], [40, 6], [16, -12]];
var S_ARM = [[-136, -112], [-98, -128], [-72, -102], [-52, -48], [-56, -28], [-108, -2], [-132, 0], [-126, -16], [-86, -48], [-104, -74], [-134, -90]];
var S_ARMF = [[-112, -100], [-82, -110], [-46, -46], [-50, -30], [-100, -4], [-122, -8], [-82, -48], [-104, -84]];
var S_LEGF = [[120, -160], [150, -136], [90, -40], [52, -12], [28, -26], [74, -126]];
// مناطق الألياف (كل منطقة ليها اتجاه)
var FIB = [
  [[[-142, -98], [-100, -134], [-40, -158], [10, -166], [-20, -100], [-60, -72], [-102, -60], [-142, -50]], [[-130, -90], [0, -150]]],
  [[[-20, -164], [30, -174], [96, -196], [110, -150], [60, -112], [-10, -96]], [[-20, -120], [100, -180]]],
  [[[96, -196], [138, -202], [166, -178], [168, -140], [140, -128], [104, -150]], [[100, -190], [160, -136]]],
  [[[104, -150], [168, -140], [150, -100], [104, -42], [72, -10], [42, 4], [18, -14], [24, -48], [60, -100]], [[130, -140], [36, -16]]],
  [S_LEG, [[24, -20], [180, -20]]],
  [[[170, -32], [190, -72], [206, -64], [188, -10], [166, 2]], [[198, -66], [168, -4]]]
];
var FIBA = [[[[-136, -112], [-98, -128], [-72, -102], [-80, -70], [-120, -80]], [[-128, -114], [-82, -72]]], [[[-100, -90], [-72, -102], [-52, -48], [-60, -36], [-86, -50]], [[-92, -96], [-56, -40]]], [[[-86, -48], [-56, -28], [-108, -2], [-132, 0], [-126, -16]], [[-64, -38], [-136, -8]]]];
function fibRegions(R) { var s = ""; for (var i = 0; i < R.length; i++) s += fibers(R[i][0], R[i][1], 16, "rgba(255,175,165,.2)", 1.1) + fibers(R[i][0], R[i][1], 15, "rgba(45,0,0,.2)", 0.9); return s; }
function grooves(list) { var s = ""; for (var i = 0; i < list.length; i++) s += '<path d="' + list[i] + '" stroke="#3a0708" stroke-width="2.4" fill="none" opacity=".55" stroke-linecap="round"/><path d="' + list[i] + '" stroke="#e07a70" stroke-width="1" fill="none" opacity=".35" transform="translate(-1.5 -1.5)" stroke-linecap="round"/>'; return s; }
function bigMuscle(P, dark) { var d = sm(P); return '<path d="' + d + '" fill="url(#' + (dark ? "musD" : "musG") + ')" filter="url(#lit)"/>'; }
function outline(P) { return '<path d="' + sm(P) + '" fill="none" stroke="#2e0607" stroke-width="1.6" opacity=".8"/>'; }
function muscles() {
  var s = "";
  // البعيد (أغمق)
  s += bigMuscle(S_ARMF, true) + outline(S_ARMF) + bigMuscle(S_LEGF, true) + outline(S_LEGF);
  s += '<path d="' + sm([[30, -30], [80, -40], [150, -30], [160, -12], [40, -4]]) + '" fill="url(#musD)" filter="url(#lit)"/>';
  // الجذع والفخد
  s += bigMuscle(S_TRUNK) + fibRegions(FIB.slice(0, 4)) + grooves([
    "M-20 -164 C-10 -130 -20 -104 -40 -78",           // حافة اللاتس
    "M96 -196 C100 -170 106 -156 120 -150 C136 -146 154 -146 168 -150",   // الإلية
    "M104 -150 C90 -110 64 -60 40 -20",               // فاصل الفخد
    "M10 -168 C30 -150 60 -140 96 -150",               // عضلات الضهر
    "M-100 -134 C-80 -120 -60 -116 -40 -122"
  ]) + outline(S_TRUNK);
  // شريط أبيض على جنب الفخد (وتر)
  s += '<path d="M150 -150 C128 -110 100 -60 74 -24" stroke="url(#tendG)" stroke-width="7" fill="none" stroke-linecap="round" opacity=".85" filter="url(#litS)"/>';
  // الساق والقدم
  s += bigMuscle(S_LEG) + fibRegions(FIB.slice(4)) + grooves(["M30 -30 C70 -24 110 -24 150 -30", "M170 -32 C176 -24 178 -14 176 -6"]) + outline(S_LEG);
  s += '<path d="M150 -30 C164 -36 178 -44 188 -60" stroke="url(#tendG)" stroke-width="6" fill="none" stroke-linecap="round" filter="url(#litS)"/>';   // وتر أكيليس
  s += '<ellipse cx="22" cy="-26" rx="9" ry="13" transform="rotate(20 22 -26)" fill="url(#tendG)" filter="url(#litS)"/>';   // الرضفة
  for (var i = 0; i < 4; i++) s += '<path d="M' + (168 - i * 3) + ' -6 l-10 ' + (4 + i * 0.6) + '" stroke="#e6d6c2" stroke-width="3" stroke-linecap="round"/>';
  return s;
}
function armNear() {
  var s = bigMuscle(S_ARM) + fibRegions(FIBA) + grooves(["M-120 -80 C-104 -92 -90 -98 -76 -104", "M-90 -88 C-80 -70 -68 -52 -58 -40"]) + outline(S_ARM);
  s += '<path d="M-110 -10 L-122 -16" stroke="url(#tendG)" stroke-width="8" stroke-linecap="round" filter="url(#litS)"/><ellipse cx="-56" cy="-36" rx="7" ry="9" fill="url(#tendG)" filter="url(#litS)"/>';
  s += '<path d="M-124 -14 C-134 -16 -144 -12 -152 -4 L-154 2 L-126 2 Z" fill="url(#musG)" filter="url(#litS)"/>';
  for (var fi = 0; fi < 4; fi++) s += '<path d="M-140 ' + f(-9 + fi * 2) + ' L' + f(-158 - fi * 1.5) + ' ' + f(-3 + fi * 1.4) + '" stroke="#ead9c4" stroke-width="2.6" stroke-linecap="round"/>';
  return s;
}
// وتر أبيض عند المفصل
function tendon(x, y, rx, ry, rot) { return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + rx + '" ry="' + ry + '" transform="rotate(' + (rot || 0) + ' ' + f(x) + ' ' + f(y) + ')" fill="url(#tendG)" filter="url(#litS)" opacity=".92"/>'; }
// ══ الراس: مرسومة واقفة (وشها ناحية الشمال) وبعدين بتلف -100 درجة عشان الجبهة والأنف على الأرض ══
var HEADT = 'translate(-182 -42) rotate(-100) scale(0.95)';
function headG(inner) { return '<g transform="' + HEADT + '">' + inner + '</g>'; }
var HEAD_D = "M-14 40 C2 42 16 38 22 24 C28 14 34 6 36 -6 C40 -24 30 -40 8 -42 C-14 -44 -30 -34 -34 -18 C-36 -12 -38 -8 -40 -4 C-44 2 -48 6 -46 9 C-42 12 -38 12 -36 14 C-38 18 -36 22 -36 24 C-36 28 -34 30 -32 34 C-28 40 -22 42 -14 40 Z";
var GALEA_D = "M-33 -20 C-28 -38 -10 -44 8 -42 C30 -40 40 -24 36 -6 C35 2 31 8 27 12 C22 0 14 -10 4 -16 C-8 -22 -20 -22 -33 -20 Z";
var TEMP_D = "M-8 -14 C4 -22 20 -18 26 -4 C24 6 16 12 8 13 C2 4 -3 -4 -8 -14 Z";
var MASS_D = "M3 14 C12 12 19 16 21 24 C15 34 5 36 -2 32 C0 26 1 20 3 14 Z";
function radial(cx, cy, n, r0, r1, a0, a1, col) { var s = ""; for (var i = 0; i < n; i++) { var a = a0 + (a1 - a0) * i / (n - 1); s += '<path d="M' + f(cx + Math.cos(a) * r0) + ' ' + f(cy + Math.sin(a) * r0) + ' L' + f(cx + Math.cos(a) * r1) + ' ' + f(cy + Math.sin(a) * r1) + '" stroke="' + col + '" stroke-width="1"/>'; } return s; }
function headM() {
  var s = '<path d="' + HEAD_D + '" fill="url(#musG)" filter="url(#lit)"/>';
  s += clipD(HEAD_D, radial(-26, -8, 28, 4, 40, -3.4, 2.6, "rgba(255,175,165,.25)") + radial(-26, -8, 28, 4, 40, -3.3, 2.7, "rgba(45,0,0,.2)"));
  s += '<path d="' + GALEA_D + '" fill="url(#skullG)" filter="url(#lit)"/>';
  s += '<path d="' + TEMP_D + '" fill="url(#musG)" filter="url(#litS)"/>' + clipD(TEMP_D, radial(8, 13, 14, 2, 34, -2.9, -0.6, "rgba(255,190,180,.35)")) + '<path d="' + TEMP_D + '" fill="none" stroke="#3a0708" stroke-width="1.2" opacity=".6"/>';
  s += '<path d="' + MASS_D + '" fill="url(#musG)" filter="url(#litS)"/>' + clipD(MASS_D, radial(10, 4, 10, 6, 34, 1.2, 2.2, "rgba(255,190,180,.3)")) + '<path d="' + MASS_D + '" fill="none" stroke="#3a0708" stroke-width="1.2" opacity=".6"/>';
  s += '<ellipse cx="-25" cy="-8" rx="10" ry="8" fill="#b8403c" filter="url(#litS)"/><path d="M-32 -8 Q-25 -4 -18 -8" stroke="#2a0606" stroke-width="2" fill="none" stroke-linecap="round"/>';
  s += '<ellipse cx="27" cy="2" rx="5" ry="9" fill="url(#tendG)" filter="url(#litS)"/>';
  s += '<path d="M-37 24 Q-32 26 -28 24" stroke="#2a0606" stroke-width="1.6" fill="none"/>';
  s += '<path d="' + HEAD_D + '" fill="none" stroke="#2e0607" stroke-width="1.6" opacity=".85"/>';
  return headG(s);
}
function skullG() {
  var s = '<path d="M-34 -18 C-30 -36 -12 -44 8 -42 C30 -40 40 -24 36 -6 C34 6 28 14 20 16 C8 18 -10 14 -22 10 C-32 6 -36 -6 -34 -18 Z" fill="url(#skullG)" stroke="#6b5a44" stroke-width="1.4" opacity=".55"/>';
  s += '<path d="M-36 -14 C-40 -6 -44 4 -40 10 C-36 16 -34 22 -30 30 C-22 40 -6 40 8 36 C16 32 20 26 20 18 C10 22 -6 22 -18 16" fill="url(#skullG)" stroke="#6b5a44" stroke-width="1.4"/>';
  s += '<ellipse cx="-25" cy="-6" rx="9" ry="8" fill="#3a2a20"/><path d="M-40 4 L-36 12 L-32 6 Z" fill="#3a2a20"/>';
  for (var i = 0; i < 6; i++) s += '<rect x="' + (-34 + i * 4.4) + '" y="24" width="3.6" height="6" rx="1" fill="#fbf6ea" stroke="#6b5a44" stroke-width=".6"/>';
  return headG(s);
}
// المخ (واقف: الفص الأمامي شمال، والمخيخ تحت ورا، وجذع المخ نازل للرقبة)
var BR_D = "M-31 -6 C-35 -22 -22 -37 -4 -39 C14 -41 31 -33 34 -17 C36 -7 32 1 24 3 C18 5 12 3 6 5 C-2 7 -8 9 -14 7 C-23 5 -29 1 -31 -6 Z";
var CB_D = "M13 5 C19 1 30 1 32 8 C32 14 24 18 16 16 C11 14 11 9 13 5 Z";
// تلافيف المخ مرسومة باليد (منظر جانبي، الفص الأمامي شمال)
var SULCI = [
  "M-22 -2 C-12 -8 0 -10 14 -14 C18 -16 22 -18 25 -23",
  "M4 -39 C2 -32 6 -26 2 -20 C0 -16 2 -12 0 -9",
  "M-5 -38 C-7 -30 -3 -24 -7 -18 C-9 -14 -7 -10 -9 -6",
  "M13 -38 C11 -31 15 -25 11 -18",
  "M-9 -35 C-14 -31 -20 -32 -26 -26",
  "M-8 -27 C-14 -27 -20 -24 -28 -19",
  "M-8 -19 C-14 -21 -22 -17 -29 -12",
  "M-16 3 C-4 -1 10 -3 22 -7 C26 -8 30 -10 33 -12",
  "M-10 6 C2 4 14 2 27 1",
  "M13 -28 C18 -26 24 -27 31 -22",
  "M26 -34 C28 -28 30 -22 33 -16",
  "M-27 -8 q4 -3 8 0 t8 0",
  "M16 -33 q3 3 6 0 t6 0",
  "M17 -16 q3 -3 6 0 t6 0",
  "M-20 -32 q3 -4 6 -1",
  "M4 -4 q3 2 6 0",
  "M-2 -30 q2 3 0 6",
  "M20 -10 q2 -3 5 -2"
];
function brain(t, k, big) {
  var pul = 1 + 0.04 * Math.sin(t * 3), b = big || 1, s = "", g = "";
  s += '<ellipse cx="2" cy="-16" rx="' + f(54 * pul * b) + '" ry="' + f(46 * pul * b) + '" fill="url(#brainGlow)" opacity=".9"/>';
  s += '<path d="M6 5 C8 14 10 22 14 32 L21 30 C17 21 15 12 14 5 Z" fill="#6f9fe0" stroke="#2a5bb5" stroke-width="1"/>';
  s += '<path d="' + CB_D + '" fill="url(#brainG)" stroke="#2a5bb5" stroke-width="1.2"/>' + clipD(CB_D, '<path d="M12 7 Q22 4 32 8 M12 10 Q22 7 32 11 M13 13 Q22 11 31 14" stroke="#1d4aa0" stroke-width="1" fill="none"/><path d="M12 6.4 Q22 3.4 32 7.4 M12 9.4 Q22 6.4 32 10.4" stroke="#eaf5ff" stroke-width=".7" fill="none"/>');
  s += '<path d="' + BR_D + '" fill="url(#brainG)" stroke="#2a5bb5" stroke-width="1.6"/>';
  for (var i = 0; i < SULCI.length; i++) g += '<path d="' + SULCI[i] + '" stroke="#163f8f" stroke-width="' + (i < 2 ? 2.6 : 2) + '" fill="none" stroke-linecap="round" opacity=".85"/><path d="' + SULCI[i] + '" transform="translate(-0.9 -1)" stroke="#f2f9ff" stroke-width="1.1" fill="none" stroke-linecap="round" opacity=".9"/>';
  s += clipD(BR_D, g + '<ellipse cx="-6" cy="-22" rx="14" ry="10" fill="#ffffff" opacity="' + f(0.18 + 0.12 * Math.sin(t * 2)) + '" filter="url(#blur3)"/>');
  for (var j = 0; j < 6; j++) { var p = wrap(t * 0.5 + j / 6, 0, 1), x = -24 + hash(j + 5) * 48, y = -32 + hash(j + 9) * 30; s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(0.6 + 1 * Math.sin(p * Math.PI)) + '" fill="#ffffff" opacity="' + f(Math.sin(p * Math.PI)) + '"/>'; }
  return headG('<g transform="translate(2 -14) scale(1.12) translate(-2 14)">' + s + '</g>');
}
// الهيكل العظمي
function boneL(a, b, w, knob) { var d = "M" + f(a[0]) + " " + f(a[1]) + " L" + f(b[0]) + " " + f(b[1]); return '<path d="' + d + '" stroke="#6b5a44" stroke-width="' + f(w + 3) + '" stroke-linecap="round"/><path d="' + d + '" stroke="url(#boneG)" stroke-width="' + f(w) + '" stroke-linecap="round"/>' + (knob ? '<circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="' + f(w * 0.85) + '" fill="url(#boneG)" stroke="#6b5a44" stroke-width="1.4"/><circle cx="' + f(b[0]) + '" cy="' + f(b[1]) + '" r="' + f(w * 0.85) + '" fill="url(#boneG)" stroke="#6b5a44" stroke-width="1.4"/>' : ""); }
var SPINE = [[-140, -74], [-118, -98], [-60, -124], [10, -144], [80, -166], [128, -170]];
function skeleton(t, hl) {
  hl = hl || {}; var s = "";
  // الرجل والدراع البعيدين
  s += op(0.55, boneL([-90, -94], [-58, -40], 7, 1) + boneL([-58, -40], [-114, -8], 6, 1) + boneL([96, -140], [30, -18], 10, 1) + boneL([30, -18], [160, -16], 8, 1));
  // الحوض
  s += '<path d="M84 -176 C110 -192 150 -186 158 -160 C162 -140 148 -124 126 -124 C112 -126 100 -136 96 -148 C88 -150 80 -164 84 -176 Z" fill="url(#boneG)" stroke="#6b5a44" stroke-width="1.6" filter="url(#litS)"/>';
  // الضلوع
  for (var i = 0; i < 9; i++) { var p = 0.18 + i * 0.045, q = along(SPINE, p), ex = q[0] + 10 + i * 2, ey = -66 - i * 1.2 + (i > 6 ? -10 : 0); s += '<path d="M' + f(q[0]) + ' ' + f(q[1]) + ' C' + f(q[0] - 26) + ' ' + f(q[1] + 10) + ' ' + f(ex - 34) + ' ' + f(ey - 8) + ' ' + f(ex) + ' ' + f(ey) + '" stroke="#6b5a44" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M' + f(q[0]) + ' ' + f(q[1]) + ' C' + f(q[0] - 26) + ' ' + f(q[1] + 10) + ' ' + f(ex - 34) + ' ' + f(ey - 8) + ' ' + f(ex) + ' ' + f(ey) + '" stroke="#ead9b8" stroke-width="5" fill="none" stroke-linecap="round"/>'; }
  // العمود الفقري
  for (var v = 0; v <= 22; v++) { var a = along(SPINE, v / 22), b = along(SPINE, Math.min(1, v / 22 + 0.01)), ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.3, glow = hl.spine ? 0.5 + 0.5 * Math.sin(t * 4 - v * 0.5) : 0; s += '<g transform="translate(' + f(a[0]) + ' ' + f(a[1]) + ') rotate(' + f(ang) + ')"><rect x="-6" y="-7" width="12" height="13" rx="3" fill="' + (glow ? "#fff0c0" : "url(#boneG)") + '" stroke="#6b5a44" stroke-width="1.2"/><path d="M-2 -7 L4 -16 L7 -14 L3 -7 Z" fill="url(#boneG)" stroke="#6b5a44" stroke-width="1"/></g>'; }
  // الكتف والدراع القريب
  s += '<path d="M-118 -128 L-70 -132 L-84 -96 Z" fill="url(#boneG)" stroke="#6b5a44" stroke-width="1.4" opacity=".9"/>';
  s += boneL(P_SHO, P_ELB, 9, 1) + boneL(P_ELB, P_WRI, 7, 1) + boneL([P_ELB[0] - 4, P_ELB[1] + 4], [P_WRI[0] + 2, P_WRI[1] + 4], 4);
  for (var fi = 0; fi < 4; fi++) s += boneL([P_WRI[0] - 4, P_WRI[1] + 2], [-150 - fi * 2, -3 + fi * 0.6], 2.6);
  // الرجل القريبة
  s += boneL(P_HIP, P_KNEE, 13, 1) + '<ellipse cx="' + f(P_KNEE[0] - 10) + '" cy="' + f(P_KNEE[1] - 6) + '" rx="8" ry="10" fill="url(#boneG)" stroke="#6b5a44" stroke-width="1.4"/>';
  s += boneL(P_KNEE, P_ANK, 10, 1) + boneL([P_KNEE[0] + 6, P_KNEE[1] + 6], [P_ANK[0] - 4, P_ANK[1] + 4], 4);
  s += boneL(P_ANK, [190, -58], 8, 1) + boneL([186, -46], P_TOES, 5) + boneL([180, -34], [154, -4], 4);
  s += skullG();
  return s;
}
function heart3d(t, beat) {
  var hb = 1 + 0.1 * Math.pow(Math.max(0, Math.sin(t * (beat || 1.2) * 6.283)), 6);
  var g = '<path d="M-4 -24 C-6 -40 8 -44 12 -30" stroke="#c8333a" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M6 -26 C14 -40 26 -38 26 -28" stroke="' + VEIN + '" stroke-width="7" fill="none" stroke-linecap="round"/>';
  g += '<path d="M2 20 C-24 8 -28 -14 -14 -22 C-6 -27 2 -24 4 -18 C10 -28 28 -24 26 -6 C24 8 14 16 2 20 Z" fill="url(#heartG)" filter="url(#litS)"/><path d="M2 20 C-24 8 -28 -14 -14 -22 C-6 -27 2 -24 4 -18 C10 -28 28 -24 26 -6 C24 8 14 16 2 20 Z" fill="none" stroke="#3a0b0c" stroke-width="1.2"/>';
  g += '<path d="M-2 -14 C2 -2 0 8 4 16" stroke="#e7b0a0" stroke-width="1.6" fill="none" opacity=".7"/>';
  return G(P_HEART[0], P_HEART[1], hb * 0.95, g);
}
var CAROTID = [P_HEART, [-84, -104], [-116, -88], [-140, -70], [-160, -56], [-176, -46]];
var AORTA = [P_HEART, [-20, -116], [40, -132], [100, -146], [80, -96], [54, -40], [58, -22], [120, -20], [166, -20]];
var VEINP = [[166, -26], [112, -26], [64, -28], [66, -54], [88, -104], [100, -134], [40, -122], [-20, -106], [-44, -96]];
function vessels(hl) { hl = hl || {}; return '<g filter="url(#glow)">' + artery(AORTA, 4.2, "#e03a3a") + artery(CAROTID, hl.carotid ? 6.5 : 4.2, "#ff4a40") + '<path d="' + poly(VEINP) + '" stroke="' + VEIN + '" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>'; }
function lungs(t, br, hl) {
  var sc = 1 + 0.06 * Math.sin(t * (br || 1.6)); hl = hl || {};
  var g = '<path d="M-44 -32 C-18 -44 24 -40 32 -20 C36 0 26 24 4 28 C-20 30 -48 18 -52 0 C-54 -16 -52 -26 -44 -32 Z" fill="#c98a86" opacity=".85" filter="url(#litS)"/><path d="M-30 -14 l14 10 M-24 6 l16 4 M10 -18 l-10 12" stroke="#8e4b4a" stroke-width="1.3"/>';
  return G(-46, -104, sc, g) + '<path d="M10 -156 Q-34 -114 10 -72" stroke="' + (hl.dia ? "#ffb35a" : "#d88a7a") + '" stroke-width="' + (hl.dia ? 7 : 4) + '" fill="none" stroke-linecap="round"' + (hl.dia ? ' filter="url(#glow)"' : "") + '/>';
}
// شكل الجسم كله (للجلد الزجاجي)
function silhouette() { var L = [S_TRUNK, S_LEG, S_ARM, S_ARMF, S_LEGF], s = ""; for (var i = 0; i < L.length; i++) s += '<path d="' + sm(L[i]) + '"/>'; return s + headG('<path d="' + HEAD_D + '"/>'); }
function glassSkin(k) {
  var sil = silhouette();
  return op(k, '<g opacity=".5" filter="url(#blur3)"><g fill="none" stroke="#7fb3e0" stroke-width="9">' + sil + '</g></g>' + '<g opacity=".45"><g fill="none" stroke="#5e95c8" stroke-width="4">' + sil + '</g><g fill="url(#glassF)">' + sil + '</g></g>');
}
// o: {xr: 0 عضلات .. 1 زجاج، hl، beat، breath، brain}
function sujud3d(t, o) {
  o = o || {}; var xr = clamp(o.xr || 0), hl = o.hl || {}, s = "";
  // ضل على السجادة
  s += '<ellipse cx="-10" cy="6" rx="220" ry="12" fill="#5a4630" opacity=".3" filter="url(#blur10)"/>';
  var mus = muscles() + headM() + armNear();
  // الجوه (عضم وأعضاء وعروق)
  var inner = skeleton(t, hl) + lungs(t, o.breath, hl) + vessels(hl) + heart3d(t, o.beat) + brain(t, 1, o.brain);
  if (hl.knee) inner += '<circle cx="' + P_KNEE[0] + '" cy="' + P_KNEE[1] + '" r="' + f(24 + 4 * Math.sin(t * 4)) + '" fill="url(#hotG)"/>';
  if (xr < 1) s += op(1 - xr * 0.9, mus);
  if (xr > 0) s += op(xr, glassSkin(1) + inner);
  if (xr > 0 && xr < 1) s += '';
  return s;
}
function bodyAt(t, o, extra) { return paper() + G(BX, BY, BS, '<path d="M-320 4 H300" stroke="' + INK + '" stroke-width="2" opacity=".35" stroke-dasharray="2 8"/>' + sujud3d(t, o) + (extra || "")); }

// ══ عناصر الشرح بستايل غامق ═══════════════════════════════════════════
function lbl(px, py, lx, ly, text, col, k, sz) {
  k = clamp(k == null ? 1 : k); if (k <= 0) return ""; col = col || GOLD; sz = sz || 16;
  var ex = lerp(px, lx, clamp(k * 1.6)), ey = lerp(py, ly, clamp(k * 1.6)), w = text.length * sz * 0.62 + 22, s = "";
  s += '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="5" fill="' + col + '" filter="url(#glow)"/><path d="M' + f(px) + ' ' + f(py) + ' L' + f(ex) + ' ' + f(ey) + '" stroke="' + INK + '" stroke-width="1.6"/>';
  if (k > 0.55) s += op((k - 0.55) / 0.3, '<rect x="' + f(lx - w / 2) + '" y="' + f(ly - sz * 1.05) + '" width="' + f(w) + '" height="' + f(sz * 1.9) + '" rx="' + f(sz * 0.95) + '" fill="#f8f2e4" stroke="' + INK + '" stroke-width="1.8"/>' + T(text, lx, ly + sz * 0.36, sz, INK, 800));
  return s;
}
function glassCard(x, y, w, h, k, inner) { return pbub(x, y, k, '<rect x="' + f(-w / 2) + '" y="' + f(-h / 2) + '" width="' + w + '" height="' + h + '" rx="14" fill="' + INK + '" transform="translate(5 6)"/><rect x="' + f(-w / 2) + '" y="' + f(-h / 2) + '" width="' + w + '" height="' + h + '" rx="14" fill="#f8f2e4" stroke="' + INK + '" stroke-width="2.6"/>' + inner); }
function prayCount(x, y, n, k) { return glassCard(x, y, 170, 120, k, T(ar(n), 0, 32, 84, ORANGE, 900)); }
function qGlow(x, y, k, t) { return pbub(x, y, k, '<circle r="56" fill="' + BONE + '" stroke="' + INK + '" stroke-width="3"/>' + G(0, 0, 1, T("؟", 0, 32, 92, ORANGE, 900), Math.sin(t * 3) * 8)); }
function level(y, x0, x1, col, k) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; return '<path d="M' + f(x0) + ' ' + f(y) + ' H' + f(lerp(x0, x1, k)) + '" stroke="' + (col || GOLD) + '" stroke-width="2.6" stroke-dasharray="9 7" filter="url(#glow)"/>'; }
function arrowG(x1, y1, x2, y2, col, w, p) { return '<g filter="url(#glow)">' + arrow(x1, y1, x2, y2, col || GOLD, w || 4, p) + '</g>'; }
function flowG(P, t, n, col, sp, r) { return '<g filter="url(#glow)">' + flow(P, t, n, col, sp, r) + '</g>'; }
function gauge(x, y, r, v, k, txt) {
  k = pop(k); if (k <= 0) return ""; var a = Math.PI * (1 - clamp(v)), s = "";
  s += '<path d="M' + f(-r - 10) + ' 10 A' + (r + 10) + ' ' + (r + 10) + ' 0 0 1 ' + f(r + 10) + ' 10 Z" fill="rgba(12,16,20,.8)" stroke="' + GOLD + '" stroke-width="2.4"/>';
  s += '<path d="M' + f(r * 0.5) + ' ' + f(-r * 0.866) + ' A' + r + ' ' + r + ' 0 0 1 ' + f(r) + ' 0" stroke="#ff5a3a" stroke-width="7" fill="none"/><path d="M' + f(-r) + ' 0 A' + r + ' ' + r + ' 0 0 1 ' + f(-r * 0.5) + ' ' + f(-r * 0.866) + '" stroke="' + ALPHA + '" stroke-width="7" fill="none"/>';
  for (var i = 0; i <= 8; i++) { var b = Math.PI * i / 8; s += line(-Math.cos(b) * r * 0.8, -Math.sin(b) * r * 0.8, -Math.cos(b) * r * 0.94, -Math.sin(b) * r * 0.94, "#fff", 2); }
  s += line(0, 0, Math.cos(a) * r * 0.78, -Math.sin(a) * r * 0.78, "#fff", 4.5) + circle(0, 0, 6, GOLD, false, 1);
  if (txt) s += T(txt, 0, 40, 22, INK, 800);
  return G(x, y, k, s);
}
function eegScreen(x, y, w, h, t, amp, k) {
  k = pop(k); if (k <= 0) return ""; var s = '<rect x="' + f(-w / 2 - 12) + '" y="' + f(-h / 2 - 12) + '" width="' + f(w + 24) + '" height="' + f(h + 24) + '" rx="12" fill="#1b2026" stroke="' + GOLD + '" stroke-width="2"/>' + R(-w / 2, -h / 2, w, h, "#08120e", 0, 6);
  for (var r = 0; r < 3; r++) { var yy = -h / 2 + h * (r + 0.5) / 3, d = ""; for (var px = 0; px <= w - 16; px += 3) { var xx = -w / 2 + 8 + px, ph = px / w * 6.283 * (r === 1 ? 5 : 8) - t * 6, ns = Math.sin(px * 1.7 + r * 3 + t * 20) * 3; d += (px ? " L" : "M") + f(xx) + " " + f(yy + Math.sin(ph) * (4 + amp * 14) * (r === 1 ? 1 : 0.5) + ns * (1 - amp * 0.6)); } s += '<path d="' + d + '" stroke="' + (r === 1 ? ALPHA : "#5f9f73") + '" stroke-width="' + (r === 1 ? 3 : 1.6) + '" fill="none"' + (r === 1 ? ' filter="url(#glow)"' : ' opacity=".6"') + '/>'; }
  return G(x, y, k, s);
}
function zap(P, t, k, n) { var s = ""; if (k <= 0) return s; n = n || 4; for (var i = 0; i < n; i++) { var p = wrap(t * 0.9 + i / n, 0, 1), q = along(P, p); s += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="16" fill="url(#hotG)"/>' + circle(q[0], q[1], 5, "#fff3b0", false, 0.5); } return op(k, s); }
function stretchArrows(P, t, k, col) { var s = ""; if (k <= 0) return s; for (var i = 0; i < 3; i++) { var a = along(P, 0.15 + i * 0.3), b = along(P, 0.3 + i * 0.3), m = 0.5 + 0.5 * Math.sin(t * 4); s += arrowG(lerp(a[0], b[0], .5), lerp(a[1], b[1], .5) - 22, lerp(a[0], b[0], .5 - .4 * m - .1), lerp(a[1], b[1], .5 - .4 * m - .1) - 22, col, 3.4, 1) + arrowG(lerp(a[0], b[0], .5), lerp(a[1], b[1], .5) - 22, lerp(a[0], b[0], .5 + .4 * m + .1), lerp(a[1], b[1], .5 + .4 * m + .1) - 22, col, 3.4, 1); } return op(k, s); }
function spineGlow(t, k) { if (k <= 0) return ""; var P = SPINE.map(function (q) { return [q[0], q[1] - 26]; }); return op(k, '<path d="' + poly(P) + '" stroke="#ffcf6a" stroke-width="7" fill="none" stroke-linecap="round" filter="url(#glow)" opacity="' + f(0.7 + 0.3 * Math.sin(t * 3)) + '"/>'); }
function contactGlow(x, y, t, k) { return op(k, '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(34 + 4 * Math.sin(t * 5)) + '" ry="12" fill="url(#hotG)"/>'); }
function standingG(x, y, s, t) {
  var g = '<g fill="url(#glassF)" opacity=".35" stroke="#e6f4ff" stroke-width="3"><circle cx="0" cy="-130" r="18"/><path d="M-20 -108 C-24 -60 -20 -30 -16 0 H16 C20 -30 24 -60 20 -108 Z"/></g>';
  g += brainMini(0, -132) + G(-2, -80, 0.5 + 0.06 * Math.pow(Math.max(0, Math.sin(t * 7.5)), 6), '<path d="M2 20 C-24 8 -28 -14 -14 -22 C-6 -27 2 -24 4 -18 C10 -28 28 -24 26 -6 C24 8 14 16 2 20 Z" fill="url(#heartG)"/>');
  return G(x, y, s, g);
}
function brainMini(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="12" ry="10" fill="url(#brainG)"/>'; }

// ══ المشاهد ═════════════════════════════════════════════════════════
// 0: ساجد في المسجد (عضلات)، وعداد السجدات لحد ٣٤
shot(0, camTo([-10, -120, 1.0], [-20, -110, 1.08]), function (u, d, t) {
  var n = counter(u, 0.6, d - 1.4, 1, 34);
  return bodyAt(t, {}) + prayCount(210, 990, n, (u - 0.3) / 0.6) + op(ease((u - 0.6) / 0.5), T("سجدة في اليوم", 210, 1092, 30, INK, 800)) + qGlow(450, 1000, (u - (d - 1.6)) / 0.6, t);
});
// 1: الجلد بيبقى شفاف ويبان اللي جوه
shot(1, camAt(-10, -110, 1.02, 1.08), function (u, d, t) {
  var x = ease((u - 0.2) / (d - 0.4));
  return bodyAt(t, { xr: x }) + qGlow(450, 1000, (u - 0.2) / 0.6, t);
});
// 2: الراس أوطى من القلب
shot(2, camTo([-30, -120, 1.02], [-40, -120, 1.08]), function (u, d, t) {
  return bodyAt(t, { xr: 1 }, level(P_HEART[1], -250, 60, "#ff7a5a", ease((u - 0.4) / 1.2)) + level(P_HEAD[1], -250, -140, "#7fb6ff", ease((u - 1.2) / 0.8)) +
    lbl(P_HEART[0], P_HEART[1], -30, -230, "القلب", "#ff7a5a", ease((u - 0.6) / 0.8)) + lbl(-182, -46, -200, -150, "الراس", "#7fb6ff", ease((u - 1.3) / 0.8)) +
    arrowG(-226, -96, -226, -46, GOLD, 4, ease((u - 1.6) / 0.6))) + glassCard(470, 990, 150, 220, (u - 2.0) / 0.6, standingG(0, 80, 0.95, t) + T("واقف", 0, -78, 24, INK, 800));
});
// 3: الجاذبية بتسحب الدم للراس
shot(3, camTo([-100, -80, 1.35], [-130, -70, 1.6]), function (u, d, t) {
  var k = ease((u - 0.3) / 0.6);
  return bodyAt(t, { xr: 1, hl: { carotid: 1 } }, flowG(CAROTID, t, 7, "#ffd0c0", 0.55, 4.5) + op(k, arrowG(-215, -170, -215, -110, "#7fb6ff", 4, 1) + arrowG(-185, -175, -185, -115, "#7fb6ff", 4, 1)) + lbl(-200, -170, -200, -215, "الجاذبية", "#7fb6ff", k));
});
// 4: عداد الضغط جنب الراس بيعلى
shot(4, camTo([-140, -80, 1.6], [-160, -80, 1.85]), function (u, d, t) {
  var v = lerp(0.35, 0.72, ease((u - 0.8) / 1.6)) + 0.02 * Math.sin(t * 7);
  return bodyAt(t, { xr: 1, hl: { carotid: 1 } }, flowG(CAROTID, t, 7, "#ffd0c0", 0.5, 4.5) + gauge(-160, -160, 42, v, (u - 0.3) / 0.6, "ضغط") + arrowG(-100, -170, -100, -205, "#ff5a3a", 5, ease((u - 1.4) / 0.6)));
});
// 5: المخ بيضيّق ويوسّع الشرايين
shot(5, camAt(-170, -80, 1.8), function (u, d, t) {
  var sq = Math.sin(t * 2.2), inner = '<rect x="-80" y="-80" width="160" height="160" fill="#0d1216"/><path d="M-80 ' + f(-14 - 6 * sq) + ' H80 V' + f(14 + 6 * sq) + ' H-80 Z" fill="#c8333a" stroke="#ff8a7a" stroke-width="2.4"/>';
  for (var i = 0; i < 6; i++) { var px = wrap(t * 60 + i * 30, -80, 80); inner += circle(px, 0, 4.5, "#ffd0c0", false, 0.6); }
  inner += arrowG(0, -58, 0, -22 - 6 * sq, GOLD, 3, 1) + arrowG(0, 58, 0, 22 + 6 * sq, GOLD, 3, 1);
  return bodyAt(t, { xr: 1, brain: 1.25 }, inset(-100, -205, 58, inner, (u - 0.4) / 0.6) + lbl(-182, -46, -240, -140, "المخ", "#7fb6ff", ease((u - 0.3) / 0.8)) +
    glassCard(-96, -118, 120, 44, (u - 2.4) / 0.5, T("ثابتة ✓", 0, 8, 22, OLIVE, 900)));
});
// 6: حساسات الضغط في الشريان السباتي
shot(6, camTo([-130, -80, 1.6], [-110, -90, 1.75]), function (u, d, t) {
  var k = ease((u - 0.8) / 0.6), pulse = "";
  for (var i = 0; i < 3; i++) { var p = wrap(t * 0.8 + i / 3, 0, 1); pulse += op(k * (1 - p), '<circle cx="' + P_NECK[0] + '" cy="' + P_NECK[1] + '" r="' + f(8 + p * 34) + '" fill="none" stroke="#ffcf6a" stroke-width="3"/>'); }
  return bodyAt(t, { xr: 1, hl: { carotid: 1 } }, flowG(CAROTID, t, 6, "#ffd0c0", 0.45, 4) + pulse + '<circle cx="' + P_NECK[0] + '" cy="' + P_NECK[1] + '" r="14" fill="url(#hotG)"/>' +
    lbl(P_NECK[0], P_NECK[1], -110, -200, "الشريان السباتي", GOLD, ease((u - 1.4) / 0.8), 13));
});
// 7: إشارة للقلب والقلب بيهدّي
shot(7, camTo([-110, -90, 1.9], [-70, -100, 1.8]), function (u, d, t) {
  var bpm = counter(u, 1.0, d - 0.3, 78, 70), slow = lerp(1.3, 1.0, ease((u - 1.0) / 1.2));
  return bodyAt(t, { xr: 1, beat: slow }, zap([P_NECK, [-96, -108], [-60, -104]], t, ease((u - 0.1) / 0.4), 3) +
    glassCard(-40, -205, 120, 50, (u - 0.7) / 0.5, T("♥ " + ar(bpm), 0, 10, 28, ORANGE, 900)) + lbl(P_HEART[0], P_HEART[1], -170, -150, "القلب", "#ff7a5a", ease((u - 0.4) / 0.8), 15));
});
// 8: الدم بيرجع من الرجلين للقلب
shot(8, camTo([-20, -100, 1.1], [30, -100, 1.15]), function (u, d, t) {
  return bodyAt(t, { xr: 1 }, flowG(VEINP, t, 9, VEINL, 0.4, 4.5) + level(P_HEART[1], -80, 200, "#ff7a5a", ease((u - 1.4) / 1.0)) +
    lbl(140, -20, 150, 60, "الرجلين", "#7fb6ff", ease((u - 0.5) / 0.8), 16) + lbl(P_HEART[0], P_HEART[1], -110, -200, "القلب", "#ff7a5a", ease((u - 1.0) / 0.8), 16));
});
// 9: الضهر بيتقوس (عضلات بخط نور على العمود الفقري)
shot(9, camTo([0, -130, 1.1], [10, -130, 1.22]), function (u, d, t) {
  var x = ease((u - 1.6) / 1.2);
  return bodyAt(t, { xr: x * 0.85, hl: { spine: 1 } }, spineGlow(t, ease((u - 0.3) / 0.8) * (1 - x * 0.4)) + stretchArrows(SPINE.map(function (q) { return [q[0], q[1] - 30]; }), t, ease((u - 1.2) / 0.6)) +
    lbl(30, -170, 10, -260, "العمود الفقري", GOLD, ease((u - 0.4) / 0.8), 15));
});
// 10: الركبة بتتني على الآخر
shot(10, camTo([60, -60, 1.5], [50, -50, 1.8]), function (u, d, t) {
  var k = ease((u - 0.4) / 1.4), a1 = Math.atan2(P_HIP[1] - P_KNEE[1], P_HIP[0] - P_KNEE[0]), aa = lerp(0, a1, k), r = 46;
  var arc = '<path d="M' + f(P_KNEE[0] + r) + ' ' + f(P_KNEE[1]) + ' A' + r + ' ' + r + ' 0 0 0 ' + f(P_KNEE[0] + Math.cos(aa) * r) + ' ' + f(P_KNEE[1] + Math.sin(aa) * r) + '" stroke="#ffcf6a" stroke-width="5" fill="none" filter="url(#glow)"/>';
  return bodyAt(t, { xr: 1, hl: { knee: 1 } }, op(k, arc) + lbl(P_KNEE[0], P_KNEE[1], 110, 60, "الركبة", GOLD, ease((u - 0.3) / 0.8), 16) +
    glassCard(60, -200, 150, 50, (u - 1.8) / 0.6, T("ثني كامل", 0, 9, 24, ORANGE, 900)));
});
// 11: سبع أعضاء بتلمس الأرض (نور تحت كل نقطة)
shot(11, camAt(-10, -90, 1.0, 1.05), function (u, d, t) {
  var L = Math.max(0.5, d - 0.6), pts = [[P_FORE, "الجبهة والأنف", "١", -150, 90], [P_HAND, "الإيدين", "٢", -60, 140], [[P_KNEE[0], 2], "الركبتين", "٢", 40, 90], [[P_TOES[0], 2], "صوابع الرجلين", "٢", 140, 140]], s = "", tot = 0;
  for (var i = 0; i < pts.length; i++) { var k = (u - 0.3 - i * L / 4.6) / 0.5, p = pts[i]; if (k > 0) tot += i ? 2 : 1;
    s += contactGlow(p[0][0], p[0][1] + 4, t, clamp(k)) + lbl(p[0][0], p[0][1] + 4, p[3], p[4], p[1] + (p[2] !== "١" ? " ×" + p[2] : ""), GOLD, ease(k), 17); }
  return bodyAt(t, {}, s) + prayCount(320, 340, tot, (u - 0.3) / 0.5) + op(ease((u - 0.5) / 0.4), T("أعضاء على الأرض", 320, 440, 28, INK, 800));
});
// 12: الوزن بيتوزع على النقط
shot(12, camAt(-10, -110, 1.0, 1.05), function (u, d, t) {
  var s = "", P = [P_FORE, P_HAND, [P_KNEE[0], 2], [P_TOES[0], 2]], k = ease((u - 0.3) / 0.6);
  for (var i = 0; i < 4; i++) { var b = 0.5 + 0.5 * Math.sin(t * 4 + i); s += op(k, arrowG(P[i][0], P[i][1] - 100 - 8 * b, P[i][0], P[i][1] - 20, GOLD, 5, 1)) + contactGlow(P[i][0], P[i][1] + 4, t, k); }
  return bodyAt(t, {}, s) + glassCard(470, 990, 150, 220, (u - 1.2) / 0.6, standingG(0, 80, 0.95, t) + arrowG(0, -80 + 6 * Math.sin(t * 4), 0, 70, "#ff5a3a", 6, 1) + crossMark(50, -70, 0.45, 1));
});
// 13: البطن بتزق الحجاب الحاجز والنفس بيهدى
shot(13, camTo([-30, -100, 1.6], [-40, -100, 1.9]), function (u, d, t) {
  var k = ease((u - 0.5) / 0.6), m = Math.sin(t * 3);
  return bodyAt(t, { xr: 1, hl: { dia: 1 }, breath: lerp(3, 1.2, ease((u - 1.6) / 1.4)) }, arrowG(70, -122, 18 + 4 * m, -116, GOLD, 5, k) +
    lbl(-8, -114, -30, -225, "الحجاب الحاجز", GOLD, ease((u - 0.3) / 0.8), 14) + lbl(-60, -112, -160, -175, "الرئة", "#ff9a8a", ease((u - 1.6) / 0.8), 14));
});
// 14: جامعة ماليزية بتقيس موجات المخ
shot(14, camTo([-20, -150, 1.02], [-20, -150, 1.08]), function (u, d, t) {
  var cap = '<path d="M-212 -66 C-206 -84 -176 -88 -156 -70" stroke="#7fb6ff" stroke-width="5" fill="none"/>';
  for (var i = 0; i < 4; i++) cap += '<circle cx="' + (-206 + i * 15) + '" cy="' + (-70 - (i % 2) * 7) + '" r="5" fill="url(#hotG)"/>';
  var wires = op(ease((u - 0.5) / 0.6), '<path d="M-180 -78 C-150 -210 40 -260 100 -262" stroke="#cfd6dc" stroke-width="2" fill="none"/><path d="M-168 -72 C-130 -200 50 -250 100 -255" stroke="#cfd6dc" stroke-width="2" fill="none"/>');
  return bodyAt(t, { xr: 0.6 }, cap + wires) + eegScreen(SCX, SCY, 220, 140, t, 0.1, (u - 0.4) / 0.6) + glassCard(170, 280, 150, 56, (u - 0.2) / 0.6, T("ماليزيا", 0, 10, 28, BLUE, 900)) + glassCard(SCX, SCY - 115, 80, 36, (u - 0.9) / 0.5, T("EEG", 0, 8, 20, INK, 900));
});
// 15: موجات ألفا بتزيد
shot(15, camTo([123, -338, 1.4], [123, -338, 1.6]), function (u, d, t) {
  var a = ease((u - 1.0) / 2.0);
  return bodyAt(t, { xr: 0.6 }) + eegScreen(SCX, SCY, 220, 140, t, a, 1) + lbl(SCX + 60, SCY, SCX - 20, SCY - 125, "ألفا", ALPHA, ease((u - 1.4) / 0.8), 17) + arrowG(SCX + 140, SCY + 40, SCX + 140, SCY - 40, ALPHA, 4, ease((u - 2.0) / 0.5));
});
// 16: راحة وهو صاحي: المخ منوّر أزرق هادي
shot(16, camAt(-60, -110, 1.02, 1.1), function (u, d, t) {
  var bar = clamp((u - 0.6) / (d - 1));
  return bodyAt(t, { xr: 1, brain: 1.4, beat: 1.0, breath: 1.2 }, '<ellipse cx="-182" cy="-46" rx="' + f(90 + 10 * Math.sin(t * 1.5)) + '" ry="' + f(80 + 10 * Math.sin(t * 1.5)) + '" fill="url(#brainGlow)" opacity=".6"/>') +
    glassCard(320, 1000, 300, 90, (u - 0.3) / 0.5, T("راحة", 0, -12, 26, INK, 800) + R(-130, 8, 260, 22, "#0d1216", 1, 11) + '<rect x="-128" y="10" width="' + f(256 * bar) + '" height="18" rx="9" fill="#7fb6ff" filter="url(#glow)"/>');
});
// 17: طب كل ده بيفيدك بإيه؟
shot(17, camAt(-10, -110, 1.0, 1.06), function (u, d, t) { return bodyAt(t, {}) + qGlow(320, 1000, (u - 0.1) / 0.5, t); });
// 18: مط الضهر والرجلين ومرونة المفاصل
shot(18, camAt(0, -110, 1.05, 1.12), function (u, d, t) {
  var J = [P_SHO, P_HIP, P_KNEE, P_ANK], s = "";
  for (var i = 0; i < J.length; i++) { var k = ease((u - 1.8 - i * 0.35) / 0.5); s += op(k, '<circle cx="' + J[i][0] + '" cy="' + J[i][1] + '" r="' + f(20 + 4 * Math.sin(t * 4 + i)) + '" fill="url(#hotG)"/><circle cx="' + J[i][0] + '" cy="' + J[i][1] + '" r="26" fill="none" stroke="#ffcf6a" stroke-width="3" stroke-dasharray="10 6" transform="rotate(' + f(t * 60) + ' ' + J[i][0] + ' ' + J[i][1] + ')"/>'); }
  return bodyAt(t, { xr: ease((u - 1.4) / 1.0), hl: { spine: 1 } }, spineGlow(t, ease((u - 0.2) / 0.6)) + stretchArrows(SPINE.map(function (q) { return [q[0], q[1] - 30]; }), t, ease((u - 0.4) / 0.6)) + stretchArrows([[P_HIP[0] + 40, P_HIP[1] + 10], [P_KNEE[0] + 40, P_KNEE[1]]], t, ease((u - 0.9) / 0.6), "#7fb6ff") + s +
    lbl(P_KNEE[0], P_KNEE[1], 110, -250, "مرونة المفاصل", GOLD, ease((u - 2.4) / 0.8), 15));
});
// 19: هدوء القلب والنفس، وراحة للمخ وسط زحمة اليوم
shot(19, camAt(-110, -90, 1.3, 1.4), function (u, d, t) {
  var busy = "", k = 1 - ease((u - 2.4) / 1.0);
  for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283 + t * 0.5, x = -90 + Math.cos(a) * 190, y = -120 + Math.sin(a) * 120; busy += G(x, y, 0.8, i % 2 ? R(-14, -22, 28, 44, "#2a2f36", 2, 5) + R(-10, -16, 20, 28, "#7fb6ff", 0, 2) : circle(0, 0, 20, "#1b2026", false, 2) + line(0, 0, Math.cos(t * 6) * 13, Math.sin(t * 6) * 13, "#fff", 2.4) + line(0, 0, 0, -10, "#fff", 2.4)); }
  return bodyAt(t, { xr: 1, beat: 1.0, breath: 1.2, brain: 1.3 }, op(k, busy) + '<circle cx="' + P_HEART[0] + '" cy="' + P_HEART[1] + '" r="' + f(44 + 6 * Math.sin(t * 2)) + '" fill="url(#hotG)" opacity=".35"/>' +
    lbl(P_HEART[0], P_HEART[1], -10, -210, "هدوء", "#ff9a8a", ease((u - 0.6) / 0.8), 16) + lbl(-182, -46, -230, -200, "راحة", "#7fb6ff", ease((u - 2.0) / 0.8), 16));
});
// 20: بيتكرر ٣٤ مرة في اليوم
shot(20, camAt(0, -200, 1.0, 1.06), function (u, d, t) {
  var n = counter(u, 0.5, d - 0.8, 1, 34), arcS = "", sp = clamp((u - 0.3) / (d - 0.8));
  for (var i = 0; i < 5; i++) { var a = Math.PI * (1 - i / 4), x = Math.cos(a) * 220, y = -Math.sin(a) * 150 - 320; arcS += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="12" fill="' + (sp >= i / 4 ? GOLD : BONE) + '" stroke="' + INK + '" stroke-width="2"' + (sp >= i / 4 ? ' filter="url(#glow)"' : "") + '/>'; }
  var sa = Math.PI * (1 - sp), sx = Math.cos(sa) * 220, sy = -Math.sin(sa) * 150 - 320;
  return bodyAt(t, {}, '<path d="M-220 -320 A220 150 0 0 1 220 -320" stroke="' + INK + '" stroke-width="2" stroke-dasharray="8 8" fill="none" opacity=".6"/>' + arcS + '<circle cx="' + f(sx) + '" cy="' + f(sy) + '" r="30" fill="url(#hotG)"/>' + circle(sx, sy, 14, "#fff1b0", false, 1)) + prayCount(320, 1000, n, (u - 0.2) / 0.5);
});
// 21: فسبحان الله
shot(21, camAt(-10, -120, 1.0, 1.06), function (u, d, t) {
  return bodyAt(t, { rays: 1.6 }, '<ellipse cx="-10" cy="-90" rx="260" ry="170" fill="url(#glowW)" opacity=".35"/>') + glassCard(320, 1000, 300, 90, (u - 0.6) / 0.6, T("سبحان الله", 0, 16, 44, OLIVE, 900));
});
// 22: والحمد لله
shot(22, camAt(-10, -120, 1.02, 1.1), function (u, d, t) {
  return bodyAt(t, { rays: 1.9 }, '<ellipse cx="-10" cy="-90" rx="280" ry="180" fill="url(#glowW)" opacity=".4"/>') + glassCard(320, 1000, 300, 90, (u - 0.4) / 0.6, T("الحمد لله", 0, 16, 44, ORANGE, 900));
});
