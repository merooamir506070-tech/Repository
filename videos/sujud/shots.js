// السجود: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// السطور 2–13 و18–19 على رسمة واحدة: جسم ساجد من الجنب (sujud) والأعضاء ظاهرة جواه، والكاميرا بتتنقل بين أجزائه.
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

// ══ الجسم الساجد من الجنب (وشه ناحية الشمال، والأرض y = 0) ════════════════
var PANTS = "#3d4a5c", HAIRC = "#2f2a26", RUG = "#6f8a5a", RUGD = "#4f6a40", RUGB = "#c9a24a", VEIN = "#5b7fb0", VEINL = "#8fb0d6", FLOOR = "#e3d6bb", WALLC = "#efe3c8", ALPHA = "#7ee08a";
// المكان في العالم: الجسم مرسوم عند (330, 640) بحجم 1.25
var BX = 330, BY = 640, BS = 1.25, SCX = 470, SCY = 300;
function WX(x) { return BX + BS * x; }
function WY(y) { return BY + BS * y; }
function cam(x, y, z) { return [WX(x), WY(y), z]; }
function camTo(a, b) { return camMove(cam(a[0], a[1], a[2]), cam(b[0], b[1], b[2])); }
function camAt(x, y, z0, z1) { return camTo([x, y, z0], [x, y, z1 == null ? z0 * 1.06 : z1]); }
function limb(P, w, col, sw) { var d = poly(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + (sw || 4.4)) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
// أماكن في الجسم (إحداثيات محلية)
var P_HEAD = [-186, -34], P_BRAIN = [-198, -34], P_HEART = [-55, -88], P_NECK = [-118, -84], P_KNEE = [42, -14], P_HIP = [110, -138], P_FORE = [-192, -3], P_HAND = [-140, -3], P_TOES = [164, -1], P_DIA = [-14, -110], P_BACK = [10, -150], P_ANK = [172, -16];
var TORSO = [[-130, -104], [-100, -128], [-40, -146], [30, -162], [90, -180], [128, -178], [142, -158], [138, -128], [110, -110], [60, -98], [0, -80], [-50, -60], [-96, -56], [-126, -74]];
var CAROTID = [P_HEART, [-85, -96], [-115, -86], [-140, -70], [-160, -54], [-178, -42]];
var AORTA = [P_HEART, [-20, -108], [40, -124], [96, -138], [78, -92], [54, -40], [58, -18], [120, -17], [166, -17]];
var VEINP = [[166, -24], [112, -24], [64, -26], [66, -52], [88, -100], [98, -128], [40, -114], [-20, -100], [-46, -88]];
var SPINE = [[-124, -96], [-96, -114], [-40, -130], [30, -146], [92, -162], [124, -160]];
// o: {xray, beat (سرعة القلب)، breath، hl: {spine, knee, carotid, brain, dia, lungs}}
function sujud(t, o) {
  o = o || {}; var x = o.xray, sk = SKINB, top = x ? sk : SHIRT, bot = x ? sk : PANTS, s = "";
  // الدراع والرجل البعيدين (أغمق شوية)
  s += limb([[-86, -96], [-66, -40], [-108, -8], [-138, -6]], 20, x ? SKINS : "#3f6588");
  s += limb([[100, -132], [30, -12], [160, -14]], 40, x ? SKINS : "#323d4c");
  // الجذع
  s += shape(smoothClosed(TORSO), top, !x, 2.4);
  if (!x) s += '<path d="M-118 -66 L-128 -90" stroke="' + INK + '" stroke-width="1.6" opacity=".5"/>';
  // الرجل: فخد وساق وقدم واقفة على الصوابع
  s += limb([P_HIP, P_KNEE], 52, bot) + limb([P_KNEE, P_ANK], 34, bot);
  if (!x) s += '<path d="M30 -150 L120 -150" stroke="' + INK + '" stroke-width="0"/>';
  s += limb([[186, -56], [174, -10]], 20, sk) + limb([[174, -8], [158, -3]], 11, sk);
  // الرقبة والراس
  s += limb([[-150, -58], [-120, -84]], 26, sk);
  s += headSujud(t, x);
  if (x) s += organsS(t, o);
  // الدراع القريب: كتف ← كوع مرفوع ← إيد مفرودة على الأرض
  s += limb([[-100, -92], [-76, -38]], 26, top) + limb([[-76, -38], [-122, -9]], 20, x ? sk : SHIRT) + limb([[-122, -7], [-150, -5]], 14, sk);
  return s;
}
// ══ الراس الجديدة (وضع السجود) والدماغ ══
function brainArt(){

var c='<path d="M-25 4 C-32 -8 -26 -22 -12 -26 C0 -31 17 -27 25 -16 C31 -7 29 5 20 9 C12 12 5 10 -1 12 C-10 14 -21 12 -25 4 Z"/>';
var g='<path d="M3 10 C5 16 5 22 3 29 L10 29 C11 22 11 16 11 10 Z" fill="#e8a79c" stroke="'+INK+'" stroke-width="1.5"/>';
g+='<path d="M9 8 C15 5 25 7 26 14 C25 21 13 22 8 17 C6 14 6 10 9 8 Z" fill="#e8a79c" stroke="'+INK+'" stroke-width="1.5"/><path d="M10 12 Q18 9 25 13 M10 16 Q17 14 24 17" stroke="#a8605a" stroke-width="1" fill="none"/>';
g+='<path d="M-25 4 C-32 -8 -26 -22 -12 -26 C0 -31 17 -27 25 -16 C31 -7 29 5 20 9 C12 12 5 10 -1 12 C-10 14 -21 12 -25 4 Z" fill="#f3bcb2" stroke="'+INK+'" stroke-width="1.8"/>';
g+='<path d="M-20 -14 q4 -6 9 -1 q4 -7 9 -1 q5 -6 9 0 q5 -5 9 1 M-24 -4 q5 -5 9 0 q4 -6 9 0 q4 -5 8 1 M-16 6 q4 -5 8 0 q4 -4 8 1 M-6 -22 q5 -4 9 1 q4 -3 8 2 M14 -6 q4 -4 8 1 M-14 -18 q6 6 2 12" stroke="#b9766e" stroke-width="1.5" fill="none" stroke-linecap="round"/>';
g+='<path d="M-22 2 C-12 -4 0 -6 12 -2" stroke="#9a4f48" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M2 -28 C0 -18 -2 -10 -4 -3" stroke="#9a4f48" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
return g;}
function headSujud(t, x){var bg=brainArt();

var D="M-6 -32 C12 -36 32 -24 34 -4 C36 12 28 24 16 30 L6 36 C-4 38 -12 35 -17 30 C-20 27 -21 24 -20 21 C-22 19 -22 17 -21 15 C-22 13 -21 11 -20 10 C-24 8 -30 6 -31 3 C-31 0 -27 -2 -26 -4 C-26 -10 -28 -14 -26 -19 C-22 -28 -16 -31 -6 -32 Z";
var g='<path d="'+D+'" fill="'+SKINB+'" stroke="'+INK+'" stroke-width="2.4" stroke-linejoin="round"/>';
g+='<path d="M-25 -17 C-22 -30 -8 -36 6 -35 C26 -34 36 -20 35 -2 C34 7 32 12 28 17 C28 4 24 -6 16 -12 C4 -18 -12 -19 -25 -17 Z" fill="'+HAIRC+'" stroke="'+INK+'" stroke-width="1.6"/>';
if (x) g+='<g transform="translate(3 -11) scale(.6)">'+bg+'</g>';
g+='<path d="M9 3 C14 1 17 6 16 11 C15 15 12 16 10 15" fill="'+SKINB+'" stroke="'+INK+'" stroke-width="1.8" stroke-linecap="round"/><path d="M11 6 q3 2 1 6" stroke="'+INK+'" stroke-width="1.1" fill="none"/>';
g+='<path d="M-23 -9 q-4 -3 -8 0" stroke="'+INK+'" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
g+='<path d="M-13 -2 q-5 4 -10 0" stroke="'+INK+'" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-15 0.5 l-1 3 M-19 0.5 l-1 3" stroke="'+INK+'" stroke-width="1.3" stroke-linecap="round"/><path d="M-22 22 q2 -1 3 0" stroke="'+INK+'" stroke-width="1.4" fill="none"/>';
return '<g transform="translate(-186 -34) rotate(-103) scale(1.1)">'+g+'</g>';}
function organsS(t, o) {
  var s = "", hl = o.hl || {}, beat = o.beat || 1.2, br = 1 + 0.06 * Math.sin(t * (o.breath || 1.6));
  // الرئة والحجاب الحاجز
  s += G(-40, -98, 1, '<g transform="scale(' + f(br) + ')"><path d="M-44 -30 C-20 -40 22 -36 30 -20 C34 0 24 22 4 26 C-20 28 -46 18 -50 0 C-52 -14 -50 -24 -44 -30 Z" fill="#f4d6cf" stroke="' + INK + '" stroke-width="1.4" opacity=".9"/><path d="M-30 -14 l14 10 M-24 6 l16 4 M10 -18 l-10 12" stroke="#c99a90" stroke-width="1.3"/></g>');
  s += '<path d="M8 -150 Q-34 -112 8 -70" stroke="' + (hl.dia ? ORANGE : "#b9766e") + '" stroke-width="' + (hl.dia ? 6 : 3.4) + '" fill="none" stroke-linecap="round"/>';
  // المعدة والأمعا
  s += '<path d="M20 -150 C60 -168 110 -160 120 -136 C124 -116 96 -106 60 -104 C34 -104 16 -114 14 -128 C12 -138 14 -146 20 -150 Z" fill="#f0cdb0" stroke="' + INK + '" stroke-width="1.3" opacity=".85"/>';
  s += '<path d="M30 -140 q10 -8 20 0 t20 0 t20 0 t20 0 M34 -122 q10 8 20 0 t20 0 t20 0" stroke="#c99a7a" stroke-width="1.5" fill="none"/>';
  // العمود الفقري: فقرات على طول الضهر
  for (var i = 0; i <= 14; i++) { var q = along(SPINE, i / 14), q2 = along(SPINE, Math.min(1, i / 14 + 0.01)), a = Math.atan2(q2[1] - q[1], q2[0] - q[0]) * 57.3; s += '<rect x="-6" y="-5" width="12" height="10" rx="3" transform="translate(' + f(q[0]) + ' ' + f(q[1]) + ') rotate(' + f(a) + ')" fill="' + (hl.spine ? "#fff3c8" : BONE) + '" stroke="' + INK + '" stroke-width="1.3"/>'; }
  // المخ
  if (hl.brain) s += '<ellipse cx="' + P_BRAIN[0] + '" cy="' + P_BRAIN[1] + '" rx="' + f(34 + 4 * Math.sin(t * 3)) + '" ry="' + f(27 + 4 * Math.sin(t * 3)) + '" fill="url(#glowW)"/>';
  // الشرايين والوريد
  s += artery(AORTA, 4, ART) + artery(CAROTID, hl.carotid ? 6 : 4, ART) + '<path d="' + poly(VEINP) + '" stroke="' + VEIN + '" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>';
  // القلب بينبض
  var hb = 1 + 0.12 * Math.pow(Math.max(0, Math.sin(t * beat * 6.283)), 6);
  s += G(P_HEART[0], P_HEART[1], hb, '<path d="M0 12 C-22 0 -22 -20 -10 -24 C-2 -28 4 -22 4 -18 C10 -26 24 -22 22 -8 C20 4 10 10 0 12 Z" fill="' + BLOOD + '" stroke="' + INK + '" stroke-width="1.6"/>');
  // الركبة (مفصل)
  s += circle(P_KNEE[0], P_KNEE[1] - 2, hl.knee ? 13 : 10, hl.knee ? "#fff3c8" : BONE, false, 1.6);
  return s;
}
function room(t, rugOnly) {
  var s = "";
  if (!rugOnly) s += '<rect x="-600" y="-900" width="1400" height="900" fill="' + WALLC + '"/><rect x="-600" y="-900" width="1400" height="900" fill="url(#grid)" opacity=".5"/><rect x="-600" y="0" width="1400" height="500" fill="' + FLOOR + '"/><path d="M-600 0 H800" stroke="' + INK + '" stroke-width="2.4"/>';
  s += R(-250, -2, 470, 16, RUG, 2.2, 4) + '<path d="M-240 6 H210" stroke="' + RUGB + '" stroke-width="2.4" stroke-dasharray="10 6"/>';
  for (var i = 0; i < 7; i++) s += '<path d="M' + (225 + i * 0) + ' ' + (0 + i * 2) + ' l10 0" stroke="' + RUGB + '" stroke-width="1.6"/>';
  return s;
}
function bodyAt(t, o, extra) { return G(BX, BY, BS, (o && o.room ? room(t) : (o && o.rug === false ? "" : room(t, true))) + sujud(t, o) + (extra || "")); }
// خط أفقي متقطع (مستوى)
function level(y, x0, x1, col, k) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; return '<path d="M' + f(x0) + ' ' + f(y) + ' H' + f(lerp(x0, x1, k)) + '" stroke="' + (col || ORANGE) + '" stroke-width="2.6" stroke-dasharray="9 7"/>'; }
// عداد ضغط: v من 0 لـ1
function gauge(x, y, r, v, k, txt) {
  k = pop(k); if (k <= 0) return ""; var a = Math.PI * (1 - clamp(v)), s = "";
  s += '<path d="M' + f(-r) + ' 0 A' + r + ' ' + r + ' 0 0 1 ' + f(r) + ' 0 Z" fill="' + BONE + '" stroke="' + INK + '" stroke-width="2.6"/>';
  s += '<path d="M' + f(r * 0.5) + ' ' + f(-r * 0.866) + ' A' + r + ' ' + r + ' 0 0 1 ' + f(r) + ' 0" stroke="' + ORANGE + '" stroke-width="7" fill="none" opacity=".75"/>';
  s += '<path d="M' + f(-r) + ' 0 A' + r + ' ' + r + ' 0 0 1 ' + f(-r * 0.5) + ' ' + f(-r * 0.866) + '" stroke="' + OLIVE + '" stroke-width="7" fill="none" opacity=".75"/>';
  for (var i = 0; i <= 8; i++) { var b = Math.PI * i / 8; s += line(-Math.cos(b) * r * 0.82, -Math.sin(b) * r * 0.82, -Math.cos(b) * r * 0.95, -Math.sin(b) * r * 0.95, INK, 2); }
  s += line(0, 0, Math.cos(a) * r * 0.78, -Math.sin(a) * r * 0.78, INK, 4.5) + circle(0, 0, 6, INK, false, 1);
  if (txt) s += T(txt, 0, 34, 24, INK, 800);
  return G(x, y, k, s);
}
// شاشة موجات مخ: amp من 0 لـ1
function eegScreen(x, y, w, h, t, amp, k, col) {
  k = pop(k); if (k <= 0) return ""; var s = R(-w / 2 - 10, -h / 2 - 10, w + 20, h + 46, "#d9d4c4", 2.6, 10) + R(-w / 2, -h / 2, w, h, SCREEN, 2, 6), d = "";
  for (var r = 0; r < 3; r++) { var yy = -h / 2 + h * (r + 0.5) / 3; d = ""; for (var px = 0; px <= w - 16; px += 3) { var xx = -w / 2 + 8 + px, ph = px / w * 6.283 * (r === 1 ? 5 : 8) - t * 6, ns = Math.sin(px * 1.7 + r * 3 + t * 20) * 3; d += (px ? " L" : "M") + f(xx) + " " + f(yy + Math.sin(ph) * (4 + amp * 14) * (r === 1 ? 1 : 0.5) + ns * (1 - amp * 0.6)); } s += '<path d="' + d + '" stroke="' + (r === 1 ? (col || ALPHA) : "#9fc7a4") + '" stroke-width="' + (r === 1 ? 3 : 1.6) + '" fill="none" opacity="' + (r === 1 ? 1 : .6) + '"/>'; }
  s += circle(-w / 2 + 8, h / 2 + 18, 6, ALPHA, false, 1.4) + R(-w / 2 + 24, h / 2 + 14, 60, 8, "#b8b2a1", 1.2, 3);
  return G(x, y, k, s);
}
// شخص واقف من الجنب (بسيط) والقلب والراس ظاهرين
function standing(x, y, s, t) {
  var g = limb([[0, -40], [0, 0]], 18, PANTS) + limb([[0, -96], [0, -44]], 30, SHIRT) + limb([[0, -96], [4, -56]], 12, SHIRT) + limb([[0, -110], [0, -100]], 12, SKINB);
  g += circle(0, -126, 18, SKINB, false, 2.2) + '<path d="M-16 -134 C-14 -148 14 -148 16 -134 C8 -140 -8 -140 -16 -134 Z" fill="' + HAIRC + '" stroke="' + INK + '" stroke-width="1.4"/>';
  g += G(-2, -80, 0.5 + 0.06 * Math.pow(Math.max(0, Math.sin(t * 7.5)), 6), '<path d="M0 12 C-22 0 -22 -20 -10 -24 C-2 -28 4 -22 4 -18 C10 -26 24 -22 22 -8 C20 4 10 10 0 12 Z" fill="' + BLOOD + '" stroke="' + INK + '" stroke-width="2"/>');
  return G(x, y, s, g);
}
function sparkle(x, y, t, k, col) { k = clamp(k); if (k <= 0) return ""; var s = ""; for (var i = 0; i < 8; i++) { var a = i / 8 * 6.283 + t * 0.4, r0 = 18 + 6 * Math.sin(t * 3 + i), r1 = r0 + 16; s += line(x + Math.cos(a) * r0, y + Math.sin(a) * r0, x + Math.cos(a) * r1, y + Math.sin(a) * r1, col || "#e0b84a", 3); } return op(k, s); }
function zap(P, t, k, n) { var s = ""; if (k <= 0) return s; n = n || 4; for (var i = 0; i < n; i++) { var p = wrap(t * 0.9 + i / n, 0, 1), q = along(P, p); s += circle(q[0], q[1], 6, "#ffd23a", false, 1.4) + '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="14" fill="url(#glowO)"/>'; } return op(k, s); }
function stretchArrows(P, t, k, col) { var s = ""; if (k <= 0) return s; for (var i = 0; i < 3; i++) { var a = along(P, 0.15 + i * 0.3), b = along(P, 0.3 + i * 0.3), m = 0.5 + 0.5 * Math.sin(t * 4); s += arrow(lerp(a[0], b[0], .5), lerp(a[1], b[1], .5) - 18, lerp(a[0], b[0], .5 - .4 * m - .1), lerp(a[1], b[1], .5 - .4 * m - .1) - 18, col || ORANGE, 3.4, 1) + arrow(lerp(a[0], b[0], .5), lerp(a[1], b[1], .5) - 18, lerp(a[0], b[0], .5 + .4 * m + .1), lerp(a[1], b[1], .5 + .4 * m + .1) - 18, col || ORANGE, 3.4, 1); } return op(k, s); }
function prayCount(x, y, n, k) { return pbub(x, y, k, R(-80, -56, 160, 112, BONE, 3, 14) + T(ar(n), 0, 30, 82, ORANGE, 900)); }

// ══ المشاهد ═════════════════════════════════════════════════════════
// 0: زيزو ساجد في أوضة، وعداد السجدات بيعد لحد ٣٤
shot(0, camTo([0, -110, 1.12], [-20, -100, 1.22]), function (u, d, t) {
  var n = counter(u, 0.6, d - 1.4, 1, 34);
  return paper() + bodyAt(t, { room: 1 }) +
    prayCount(220, 320, n, (u - 0.3) / 0.6) + op(ease((u - 0.6) / 0.5), T("سجدة في اليوم", 220, 418, 30, INK, 800)) + qMark(440, 320, (u - (d - 1.6)) / 0.6, t);
});
// 1: أشعة بتعدّي على الجسم وتكشف اللي جواه
shot(1, camAt(-10, -100, 1.15, 1.22), function (u, d, t) {
  var sx = lerp(-260, 230, ease((u - 0.2) / (d - 0.4))), out = paper() + G(BX, BY, BS, room(t, true) + clipD("M" + f(sx) + " -400 H400 V200 H" + f(sx) + " Z", sujud(t, {})) + clipD("M-400 -400 H" + f(sx) + " V200 H-400 Z", sujud(t, { xray: 1 })) + '<rect x="' + f(sx - 3) + '" y="-260" width="6" height="290" fill="' + BLUE + '"/><rect x="' + f(sx - 30) + '" y="-260" width="30" height="290" fill="' + BLUE + '" opacity=".15"/>');
  return out + qMark(440, 340, (u - 0.2) / 0.6, t);
});
// 2: الراس أوطى من القلب (والواقف بالعكس)
shot(2, camTo([-40, -110, 1.15], [-50, -110, 1.22]), function (u, d, t) {
  var k = ease((u - 0.4) / 1.2);
  return paper() + bodyAt(t, { xray: 1 }, level(P_HEART[1], -240, 60, ORANGE, k) + level(P_HEAD[1], -240, -130, BLUE, ease((u - 1.2) / 0.8)) +
    label(P_HEART[0], P_HEART[1], -20, -230, "القلب", ORANGE, ease((u - 0.6) / 0.8)) + label(P_HEAD[0], P_HEAD[1], -200, -150, "الراس", BLUE, ease((u - 1.3) / 0.8)) +
    op(ease((u - 1.6) / 0.6), arrow(-215, -88, -215, -44, ORANGE, 4, ease((u - 1.6) / 0.6)))) +
    pbub(470, 300, (u - 2.0) / 0.6, card(-80, -150, 160, 220) + standing(0, 50, 0.95, t) + T("واقف", 0, -112, 26, INK, 800));
});
// 3: الجاذبية بتسحب الدم للراس
shot(3, camTo([-100, -80, 1.3], [-130, -70, 1.55]), function (u, d, t) {
  var k = ease((u - 0.3) / 0.6);
  return paper() + bodyAt(t, { xray: 1, hl: { carotid: 1 } }, flow(CAROTID, t, 7, BLOODL, 0.55, 5) +
    op(k, arrows(t, -205, -160, -205, -110, 3, BLUE, 40)) + label(-205, -150, -250, -230, "الجاذبية", BLUE, k));
});
// 4: عداد الضغط جنب الراس بيعلى
shot(4, camTo([-140, -80, 1.6], [-160, -80, 1.85]), function (u, d, t) {
  var v = lerp(0.35, 0.72, ease((u - 0.8) / 1.6)) + 0.02 * Math.sin(t * 7);
  return paper() + bodyAt(t, { xray: 1, hl: { carotid: 1 } }, flow(CAROTID, t, 7, BLOODL, 0.5, 5) + gauge(-150, -150, 44, v, (u - 0.3) / 0.6, "ضغط") + op(ease((u - 1.4) / 0.6), arrow(-90, -170, -90, -200, ORANGE, 5, 1)));
});
// 5: المخ بيضيّق ويوسّع الشرايين والكمية ثابتة
shot(5, camAt(-176, -60, 1.9), function (u, d, t) {
  var sq = Math.sin(t * 2.2), inner = paper() + '<path d="M-90 ' + f(-14 - 6 * sq) + ' H90 V' + f(14 + 6 * sq) + ' H-90 Z" fill="' + BLOODL + '" stroke="' + INK + '" stroke-width="3"/>';
  for (var i = 0; i < 6; i++) { var px = wrap(t * 60 + i * 32, -90, 90); inner += circle(px, 0, 5, BLOOD, false, 1); }
  inner += arrow(0, -60, 0, -22 - 6 * sq, ORANGE, 3, 1) + arrow(0, 60, 0, 22 + 6 * sq, ORANGE, 3, 1);
  return paper() + bodyAt(t, { xray: 1, hl: { brain: 1 } }, inset(-100, -200, 60, inner, (u - 0.4) / 0.6) + label(P_BRAIN[0], P_BRAIN[1], -250, -140, "المخ", OLIVE, ease((u - 0.3) / 0.8)) +
    op(ease((u - 2.4) / 0.5), '<g transform="translate(-100 -120)">' + R(-58, -20, 116, 40, BONE, 2.4, 8) + T("ثابتة ✓", 0, 10, 24, OLIVE, 900) + '</g>'));
});
// 6: حساسات الضغط في الشريان السباتي
shot(6, camTo([-130, -80, 1.6], [-100, -90, 1.75]), function (u, d, t) {
  var k = ease((u - 0.8) / 0.6), pulse = '';
  for (var i = 0; i < 3; i++) { var p = wrap(t * 0.8 + i / 3, 0, 1); pulse += op(k * (1 - p), '<circle cx="' + P_NECK[0] + '" cy="' + P_NECK[1] + '" r="' + f(8 + p * 34) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>'); }
  return paper() + bodyAt(t, { xray: 1, hl: { carotid: 1 } }, flow(CAROTID, t, 6, BLOODL, 0.45, 4) + pulse + circle(P_NECK[0], P_NECK[1], 7, "#ffd23a", false, 1.6) +
    label(P_NECK[0], P_NECK[1], -130, -200, "الشريان السباتي", OLIVE, ease((u - 1.4) / 0.8), 13));
});
// 7: إشارة من الرقبة للقلب، والقلب بيهدّي
shot(7, camTo([-110, -80, 2.0], [-70, -90, 1.9]), function (u, d, t) {
  var bpm = counter(u, 1.0, d - 0.3, 78, 70), slow = lerp(1.3, 1.0, ease((u - 1.0) / 1.2));
  return paper() + bodyAt(t, { xray: 1, beat: slow }, zap([P_NECK, [-90, -100], [-60, -96]], t, ease((u - 0.1) / 0.4), 3) +
    nb("♥ " + ar(bpm), -40, -200, (u - 0.7) / 0.5, 18) + label(P_HEART[0], P_HEART[1], -170, -150, "القلب", ORANGE, ease((u - 0.4) / 0.8), 16));
});
// 8: الدم بيرجع من الرجلين للقلب بسهولة
shot(8, camTo([-20, -80, 1.25], [60, -70, 1.3]), function (u, d, t) {
  return paper() + bodyAt(t, { xray: 1 }, flow(VEINP, t, 9, VEINL, 0.4, 5) + level(P_HEART[1], -80, 200, ORANGE, ease((u - 1.4) / 1.0)) +
    label(140, -18, 150, 60, "الرجلين", OLIVE, ease((u - 0.5) / 0.8), 17) + label(P_HEART[0], P_HEART[1], -110, -190, "القلب", ORANGE, ease((u - 1.0) / 0.8), 17));
});
// 9: الضهر بيتقوس والعضلات بتتمط
shot(9, camTo([0, -120, 1.35], [20, -130, 1.5]), function (u, d, t) {
  var k = ease((u - 0.3) / 0.8), P = SPINE.map(function (q) { return [q[0], q[1] - 24]; });
  return paper() + bodyAt(t, { xray: 1, hl: { spine: 1 } }, op(k, '<path d="' + poly(P) + '" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-dasharray="8 6" stroke-linecap="round"/>') +
    stretchArrows(P, t, ease((u - 1.4) / 0.6)) + label(30, -146, 20, -250, "العمود الفقري", OLIVE, ease((u - 0.4) / 0.8), 15));
});
// 10: الركبة بتتني على الآخر
shot(10, camTo([60, -60, 1.5], [50, -50, 1.8]), function (u, d, t) {
  var k = ease((u - 0.4) / 1.4), a1 = Math.atan2(P_HIP[1] - P_KNEE[1], P_HIP[0] - P_KNEE[0]), a0 = 0, aa = lerp(a0, a1, k), r = 40;
  var arc = '<path d="M' + f(P_KNEE[0] + r) + ' ' + f(P_KNEE[1]) + ' A' + r + ' ' + r + ' 0 0 0 ' + f(P_KNEE[0] + Math.cos(aa) * r) + ' ' + f(P_KNEE[1] + Math.sin(aa) * r) + '" stroke="' + ORANGE + '" stroke-width="5" fill="none"/>';
  return paper() + bodyAt(t, { xray: 1, hl: { knee: 1 } }, op(k, arc) + label(P_KNEE[0], P_KNEE[1], 110, 50, "الركبة", OLIVE, ease((u - 0.3) / 0.8), 16) +
    op(ease((u - 1.8) / 0.6), '<g transform="translate(60 -200)">' + R(-70, -22, 140, 44, BONE, 2.4, 8) + T("ثني كامل", 0, 10, 24, ORANGE, 900) + '</g>'));
});
// 11: سبع أعضاء بتلمس الأرض
shot(11, camAt(-10, -60, 1.15, 1.2), function (u, d, t) {
  var L = Math.max(0.5, d - 0.6), pts = [[P_FORE, "الجبهة والأنف", "١", -150, 80], [P_HAND, "الإيدين", "٢", -60, 135], [[P_KNEE[0], 2], "الركبتين", "٢", 40, 80], [[P_TOES[0], 2], "صوابع الرجلين", "٢", 140, 135]], s = "", tot = 0;
  for (var i = 0; i < pts.length; i++) { var k = (u - 0.3 - i * L / 4.6) / 0.5, p = pts[i]; if (k > 0) tot += i ? 2 : 1;
    s += pbub(p[0][0], p[0][1], k, circle(0, 0, 13, ORANGE, false, 2) + '<circle r="' + f(20 + 5 * Math.sin(t * 5)) + '" fill="url(#glowO)"/>') + op(ease(k), line(p[0][0], p[0][1] + 10, p[3], p[4] - 26, INK, 1.4)) + op(ease(k), T(p[1], p[3], p[4], 17, INK, 800) + (p[2] !== "١" ? T("×" + p[2], p[3], p[4] + 24, 18, ORANGE, 900) : "")); }
  return paper() + bodyAt(t, { xray: 0 }, s) + prayCount(320, 280, tot, (u - 0.3) / 0.5) + op(ease((u - 0.5) / 0.4), T("أعضاء على الأرض", 320, 375, 28, INK, 800));
});
// 12: الوزن بيتوزع على النقط
shot(12, camAt(-10, -90, 1.15, 1.2), function (u, d, t) {
  var s = "", P = [P_FORE, P_HAND, [P_KNEE[0], 2], [P_TOES[0], 2]], k = ease((u - 0.3) / 0.6);
  for (var i = 0; i < 4; i++) { var b = 0.5 + 0.5 * Math.sin(t * 4 + i); s += op(k, arrow(P[i][0], P[i][1] - 90 - 8 * b, P[i][0], P[i][1] - 18, ORANGE, 5, 1)) + circle(P[i][0], P[i][1], 9, ORANGE, false, 1.6); }
  return paper() + bodyAt(t, {}, s) + pbub(480, 300, (u - 1.2) / 0.6, card(-80, -150, 160, 220) + standing(0, 50, 0.95, t) + arrow(0, -90 + 6 * Math.sin(t * 4), 0, 30, ORANGE, 6, 1) + crossMark(52, -100, 0.5, 1));
});
// 13: البطن بتزق الحجاب الحاجز والنفس بيهدى
shot(13, camTo([-30, -100, 1.6], [-40, -100, 1.9]), function (u, d, t) {
  var k = ease((u - 0.5) / 0.6), m = Math.sin(t * 3);
  return paper() + bodyAt(t, { xray: 1, hl: { dia: 1 }, breath: lerp(3, 1.2, ease((u - 1.6) / 1.4)) }, op(k, arrow(60, -118, 14 + 4 * m, -112, ORANGE, 5, 1)) +
    label(-14, -110, -40, -215, "الحجاب الحاجز", OLIVE, ease((u - 0.3) / 0.8), 15) + label(-60, -110, -140, -190, "الرئة", BLUE, ease((u - 1.6) / 0.8), 15));
});
// 14: جامعة ماليزية بتقيس موجات المخ
shot(14, camTo([-20, -150, 1.02], [-20, -150, 1.08]), function (u, d, t) {
  var cap = '<path d="M-200 -60 C-196 -76 -170 -82 -150 -66" stroke="' + BLUE + '" stroke-width="5" fill="none"/>';
  for (var i = 0; i < 4; i++) cap += circle(-196 + i * 14, -64 - (i % 2) * 6, 4, ORANGE, false, 1.2);
  var wires = op(ease((u - 0.5) / 0.6), '<path d="M-170 -70 C-140 -200 40 -250 90 -250" stroke="' + INK + '" stroke-width="2" fill="none"/><path d="M-160 -64 C-120 -190 50 -240 90 -244" stroke="' + INK + '" stroke-width="2" fill="none"/>');
  return paper() + bodyAt(t, { room: 1 }, cap + wires) + eegScreen(SCX, SCY, 220, 140, t, 0.1, (u - 0.4) / 0.6) + tag("ماليزيا", 170, 250, (u - 0.2) / 0.6, BLUE, 30) + nb("EEG", SCX, SCY - 110, (u - 0.9) / 0.5, 18);
});
// 15: موجات ألفا بتزيد
shot(15, camTo([112, -272, 1.4], [112, -272, 1.6]), function (u, d, t) {
  var a = ease((u - 1.0) / 2.0);
  return paper() + bodyAt(t, { room: 1 }, op(0.6, '<path d="M-170 -70 C-140 -200 40 -250 90 -250" stroke="' + INK + '" stroke-width="2" fill="none"/>')) + eegScreen(SCX, SCY, 220, 140, t, a, 1) +
    label(SCX + 80, SCY, SCX + 20, SCY - 140, "ألفا", OLIVE, ease((u - 1.4) / 0.8), 17) + op(ease((u - 2.0) / 0.5), arrow(SCX + 140, SCY + 40, SCX + 140, SCY - 40, OLIVE, 4, 1));
});
// 16: الجسم في حالة راحة وهو صاحي
shot(16, camAt(-20, -90, 1.0, 1.1), function (u, d, t) {
  var g = 0.6 + 0.3 * Math.sin(t * 1.5), bar = clamp((u - 0.6) / (d - 1));
  return paper() + bodyAt(t, { room: 1 }, '<ellipse cx="-20" cy="-90" rx="' + f(250 * g) + '" ry="' + f(150 * g) + '" fill="url(#glowW)"/>' + sujud(t, {})) +
    pbub(320, 280, (u - 0.3) / 0.5, R(-150, -30, 300, 60, BONE, 3, 30) + R(-140, -20, 280 * bar, 40, OLIVE, 0, 20) + T("راحة", 0, -44, 28, INK, 800));
});
// 17: طب كل ده بيفيدك بإيه؟
shot(17, camAt(-10, -90, 1.0, 1.08), function (u, d, t) {
  return paper() + bodyAt(t, { room: 1 }) + qMark(320, 300, (u - 0.1) / 0.5, t);
});
// 18: مط الضهر والرجلين ومرونة المفاصل
shot(18, camAt(20, -90, 1.15, 1.25), function (u, d, t) {
  var P = SPINE.map(function (q) { return [q[0], q[1] - 24]; }), J = [[-96, -106], [P_HIP[0], P_HIP[1]], P_KNEE, P_ANK], s = "";
  for (var i = 0; i < J.length; i++) { var k = ease((u - 1.8 - i * 0.35) / 0.5); s += op(k, '<circle cx="' + J[i][0] + '" cy="' + J[i][1] + '" r="' + f(18 + 4 * Math.sin(t * 4 + i)) + '" fill="none" stroke="' + OLIVE + '" stroke-width="4" stroke-dasharray="10 6" transform="rotate(' + f(t * 60) + ' ' + J[i][0] + ' ' + J[i][1] + ')"/>'); }
  return paper() + bodyAt(t, { xray: 1, hl: { spine: 1, knee: 1 } }, stretchArrows(P, t, ease((u - 0.4) / 0.6)) + stretchArrows([[P_HIP[0] + 30, P_HIP[1] + 10], [P_KNEE[0] + 30, P_KNEE[1]]], t, ease((u - 0.9) / 0.6), BLUE) + s +
    label(P_KNEE[0], P_KNEE[1], 120, -230, "مرونة المفاصل", OLIVE, ease((u - 2.4) / 0.8), 16));
});
// 19: هدوء النفس والقلب، وراحة للمخ وسط الزحمة
shot(19, camAt(-90, -80, 1.35, 1.45), function (u, d, t) {
  var busy = "", k = 1 - ease((u - 2.4) / 1.0);
  for (var i = 0; i < 6; i++) { var a = i / 6 * 6.283 + t * 0.5, x = -90 + Math.cos(a) * 190, y = -110 + Math.sin(a) * 120; busy += G(x, y, 0.8, i % 2 ? R(-14, -22, 28, 44, "#3a3f4a", 2, 5) + R(-10, -16, 20, 28, "#9fb3c2", 1, 2) : circle(0, 0, 20, BONE, false, 2) + line(0, 0, Math.cos(t * 6) * 13, Math.sin(t * 6) * 13, INK, 2.4) + line(0, 0, 0, -10, INK, 2.4)); }
  return paper() + bodyAt(t, { xray: 1, beat: 1.0, breath: 1.2, hl: { brain: 1 } }, op(k, busy) + '<circle cx="' + P_HEART[0] + '" cy="' + P_HEART[1] + '" r="' + f(40 + 6 * Math.sin(t * 2)) + '" fill="url(#glowW)" opacity=".8"/>' +
    label(P_HEART[0], P_HEART[1], -10, -200, "هدوء", OLIVE, ease((u - 0.6) / 0.8), 16) + label(P_BRAIN[0], P_BRAIN[1], -230, -200, "راحة", BLUE, ease((u - 2.0) / 0.8), 16));
});
// 20: بيتكرر ٣٤ مرة في اليوم: الشمس ماشية على ٥ صلوات
shot(20, camAt(0, -200, 0.95, 1.02), function (u, d, t) {
  var n = counter(u, 0.5, d - 0.8, 1, 34), arcS = "", sp = clamp((u - 0.3) / (d - 0.8));
  for (var i = 0; i < 5; i++) { var a = Math.PI * (1 - i / 4), x = Math.cos(a) * 220, y = -Math.sin(a) * 160 - 300; arcS += circle(x, y, 12, sp >= i / 4 ? ORANGE : BONE, false, 2); }
  var sa = Math.PI * (1 - sp), sx = Math.cos(sa) * 220, sy = -Math.sin(sa) * 160 - 300;
  return paper() + bodyAt(t, { room: 1 }, '<path d="M-220 -300 A220 160 0 0 1 220 -300" stroke="' + INK + '" stroke-width="2" stroke-dasharray="8 8" fill="none"/>' + arcS + sunS(sx, sy, 20, t)) + prayCount(320, 260, n, (u - 0.2) / 0.5);
});
// 21: فسبحان الله
shot(21, camAt(-10, -110, 1.0, 1.1), function (u, d, t) {
  var rays = ""; for (var i = 0; i < 12; i++) { var a = -Math.PI * (i + 0.5) / 12, l = 300 + 30 * Math.sin(t * 2 + i); rays += line(-10, -90, -10 + Math.cos(a) * l, -90 + Math.sin(a) * l, "#e8c873", 6, ' opacity=".35"'); }
  return paper() + bodyAt(t, { room: 1 }, rays + '<ellipse cx="-10" cy="-90" rx="260" ry="170" fill="url(#glowW)"/>' + sujud(t, {})) + tag("سبحان الله", 320, 250, (u - 0.6) / 0.6, OLIVE, 44);
});
// 22: والحمد لله
shot(22, camAt(-10, -110, 1.05, 1.15), function (u, d, t) {
  var rays = ""; for (var i = 0; i < 12; i++) { var a = -Math.PI * (i + 0.5) / 12, l = 320 + 30 * Math.sin(t * 2 + i); rays += line(-10, -90, -10 + Math.cos(a) * l, -90 + Math.sin(a) * l, "#e8c873", 6, ' opacity=".4"'); }
  return paper() + bodyAt(t, { room: 1 }, rays + '<ellipse cx="-10" cy="-90" rx="280" ry="180" fill="url(#glowW)"/>' + sujud(t, {})) + tag("الحمد لله", 320, 250, (u - 0.4) / 0.6, ORANGE, 44);
});
