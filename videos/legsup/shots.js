var STILL = {};
var BLOOD = "#b8483e", BLOODL = "#e8a59b", DRUG = "#fbfaf2", SHIRT = "#4f7aa0", SCRUB = "#6f9f94", SCRUBD = "#4f7d72", SHEET = "#a9c3cf", STEEL = "#b9bcc0", SCREEN = "#1f2a2a", ECG = "#7ee08a", MINUS = "#46698a", SEPIA = "#e2cfa6", WOOD = "#9a6a3e", COAT = "#3a3430";
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function E(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
function line(x1, y1, x2, y2, col, w, ex) { return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(x2) + ' ' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
function card(x, y, w, h, fill) { return R(x + 5, y + 6, w, h, INK, 0, 14) + R(x, y, w, h, fill || "#f8f2e4", 2.6, 14); }
function tag(text, x, y, k, col, sz, fill) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.62 + 40; return G(x, y, k, card(-w / 2, -sz * 0.9, w, sz * 1.8, fill) + T(text, 0, sz * 0.38, sz, col || INK, 800)); }
function along(P, p) {
  var L = [0], i; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  var tgt = clamp(p) * L[L.length - 1]; for (i = 1; i < P.length; i++) if (L[i] >= tgt) { var k = (tgt - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]; }
  return P[P.length - 1];
}
function poly(P) { return P.map(function (q, i) { return (i ? "L" : "M") + f(q[0]) + " " + f(q[1]); }).join(" "); }
function smooth(P) { var d = "M" + f(P[0][0]) + " " + f(P[0][1]); for (var i = 0; i < P.length - 1; i++) { var p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)]; d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6) + " " + f(p1[1] + (p2[1] - p0[1]) / 6) + " " + f(p2[0] - (p3[0] - p1[0]) / 6) + " " + f(p2[1] - (p3[1] - p1[1]) / 6) + " " + f(p2[0]) + " " + f(p2[1]); } return d; }
function tube(P, w, col) { var d = smooth(P); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f(w + 3.4) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
function flow(P, t, n, col, sp, r, maxp, stroke) { var s = ""; for (var i = 0; i < n; i++) { var p = ((t * (sp || 0.35) + i / n) % 1) * (maxp == null ? 1 : maxp), q = along(P, p); s += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + (r || 5) + '" fill="' + (col || DRUG) + '" stroke="' + (stroke || INK) + '" stroke-width="1.2"/>'; } return s; }
function wrap(v, a, b) { var w = b - a; return a + (((v - a) % w) + w) % w; }
function pbub(x, y, k, inner) { k = pop(k); return k <= 0 ? "" : G(x, y, k, inner); }
function clipD(d, inner) { var id = "cd" + (++CLIPN); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function nb(text, x, y, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = (sz || 22) * 1.45; var w = text.length * sz * 0.56 + 28; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')"><rect x="' + f(-w / 2) + '" y="' + f(-sz * 0.95) + '" width="' + f(w) + '" height="' + f(sz * 1.6) + '" rx="5" fill="' + INK + '"/><text x="0" y="' + f(sz * 0.32) + '" text-anchor="middle" style="font:800 ' + sz + 'px Noto Sans Arabic;fill:#fff;direction:rtl">' + text + '</text></g>'; }
function check(x, y, k) { return pbub(x, y, k, circle(0, 0, 46, OLIVE, false, 3) + '<path d="M-20 2 L-6 16 L22 -14" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); }
function counter(u, d0, d1, a, b) { return Math.round(lerp(a, b, ease((u - d0) / (d1 - d0)))); }
function dropS(x, y, s, col) { return G(x, y, s || 1, shape("M0 -34 C14 -12 22 0 22 12 A22 22 0 0 1 -22 12 C-22 0 -14 -12 0 -34 Z", col || MILK, false, 2.4) + '<path d="M-10 8 a10 10 0 0 0 8 12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'); }
function heart(x, y, s, col) { return G(x, y, s, shape("M0 18 C-30 -4 -26 -26 -12 -26 C-4 -26 0 -18 0 -14 C0 -18 4 -26 12 -26 C26 -26 30 -4 0 18 Z", col || ORANGE, false, 2.4)); }
function qMark(x, y, k, t, s) { k = pop(k); return k <= 0 ? "" : G(x, y, k * (s || 1), circle(0, 0, 58, BONE, false, 3) + T("؟", 0, 32, 96, ORANGE, 900), Math.sin((t || 0) * 3) * 8); }
function bubble(text, x, y, k, sz, tx) { k = pop(k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * 0.6 + 40; return G(x, y, k, '<path d="M' + f(-w / 2 + 14) + ' ' + f(-sz) + ' H' + f(w / 2 - 14) + ' Q' + f(w / 2) + ' ' + f(-sz) + ' ' + f(w / 2) + ' ' + f(-sz + 14) + ' V' + f(sz - 14) + ' Q' + f(w / 2) + ' ' + f(sz) + ' ' + f(w / 2 - 14) + ' ' + f(sz) + ' H' + f((tx || 0) + 14) + ' L' + f(tx || 0) + ' ' + f(sz + 26) + ' L' + f((tx || 0) - 4) + ' ' + f(sz) + ' H' + f(-w / 2 + 14) + ' Q' + f(-w / 2) + ' ' + f(sz) + ' ' + f(-w / 2) + ' ' + f(sz - 14) + ' V' + f(-sz + 14) + ' Q' + f(-w / 2) + ' ' + f(-sz) + ' ' + f(-w / 2 + 14) + ' ' + f(-sz) + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="2.6"/>' + T(text, 0, sz * 0.36, sz, INK, 800)); }
function zzz(x, y, t, k, col) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 3; i++) { var p = (t * 0.45 + i / 3) % 1; s += op(k * Math.sin(p * Math.PI), T("z", x + p * 40 + i * 4, y - p * 70, 20 + p * 22, col || BLUE, 900)); } return s; }
var MILK = "#fbfaf2";
function star(x, y, r, col, rot) { var P = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; P.push([Math.cos(a) * rr, Math.sin(a) * rr]); } return G(x, y, 1, shape(poly(P) + " Z", col || "#f2c14e", false, 2.2), rot || 0); }
function sparkle(x, y, t, k, n, rad) { var s = ""; n = n || 5; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + t * 0.6, p = 0.6 + 0.4 * Math.sin(t * 4 + i * 1.7); s += op(k * p, star(x + Math.cos(a) * (rad || 90), y + Math.sin(a) * (rad || 90) * 0.8, 10 + 6 * p, "#f2c14e")); } return s; }
// ── legs up the wall: شخصية جديدة من الجنب + جسم شفاف بالأوردة ──
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + (+rot).toFixed(2) + ')' : "") + ' scale(' + (+s).toFixed(4) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + clamp(o).toFixed(3) + '">' + inner + '</g>'; }
function mixC(a, b, k) { k = clamp(k); var o = "#"; for (var i = 1; i < 7; i += 2) o += ("0" + Math.round(lerp(parseInt(a.substr(i, 2), 16), parseInt(b.substr(i, 2), 16), k)).toString(16)).slice(-2); return o; }
var SKN = "#e2ad8c", SKD = "#c98d6c", TEE = "#e07a5a", LEG = "#3f5573", HAIRW = "#7a4526", GHOST = "#f3e2cc", VEIN = "#4f7fae", FLU = "#7db4dc";
var kk = function (u, a, b) { return ease((u - a) / (b - a)); };
function rotP(a, p) { a = a * Math.PI / 180; var c = Math.cos(a), s = Math.sin(a); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; }
function legD(p) {   // رجل كاملة من الجنب، الحوض (0,0) والقدم تحت باصة +x. p = تورّم الكاحل
  var a = 12 + p * 11, b = -14 - p * 10, i = p * 6;   // الطول 338: نص طول الجسم تقريبًا
  return "M34 -14 C37 50 30 105 22 148 C24 172 " + f(20 + i) + " 236 " + f(a) + " 288 C" + f(a + 2) + " 300 " + f(27 + i) + " " + f(309 - i) + " 43 " + f(317 - i) + " C56 322 61 328 58 333 C56 338 50 338 45 338 L-10 338 C-24 338 " + f(-23 - i) + " 322 " + f(b) + " 298 C" + f(b - 3) + " 268 -32 240 -30 205 C-29 176 -21 166 -21 148 C-26 105 -44 50 -44 -4 C-44 -34 34 -40 34 -14 Z";
}
var TORSO = "M30 -196 C46 -184 53 -160 47 -138 C37 -112 28 -86 33 -48 C38 -24 37 -4 34 18 C10 28 -26 28 -46 10 C-52 -14 -38 -50 -27 -80 C-33 -114 -42 -156 -24 -198 C-8 -208 14 -206 30 -196 Z";
var VL = [[-2, 322], [-4, 284], [-8, 220], [-2, 152], [-4, 80], [-3, 14]], VT = [[-3, -30], [0, -80], [8, -128]];
function veinPath(leg, rot) { return VL.map(function (q) { return rotP(leg, q); }).concat(VT.map(function (q) { return rotP(rot, q); })); }
function legG(rot, o, far) {
  var d = legD(o.puff || 0), x = o.x || 0, sk = mixC(far ? SKD : SKN, GHOST, x * 0.9), lg = mixC(far ? "#33465f" : LEG, "#dfd3c4", x * 0.9), s = '<path d="' + d + '" fill="' + sk + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  s += clipD(d, '<rect x="-80" y="-50" width="180" height="293" fill="' + lg + '"/><path d="M-60 243 H60" stroke="' + INK + '" stroke-width="2.4"/><rect x="-80" y="-50" width="180" height="293" fill="url(#hatch)" opacity="' + (1 - x) + '"/>'
    + (o.pool > 0 ? '<rect x="-60" y="' + f(338 - 205 * o.pool) + '" width="160" height="260" fill="' + FLU + '" opacity=".72"/><path d="M-60 ' + f(338 - 205 * o.pool) + ' q15 -8 30 0 t30 0 t30 0 t30 0" fill="none" stroke="' + BLUE + '" stroke-width="2"/>' : ""));
  s += '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><path d="M52 327 q-5 1 -6 5 M2 304 a5 5 0 1 0 1 0" fill="none" stroke="' + INK + '" stroke-width="1.6" opacity=".6"/>';
  return '<g transform="rotate(' + f(rot) + ')">' + s + '</g>';
}
function headS(o, t) {   // راس من الجنب باصة +x، الرقبة عند (0,0)
  var x = o.x || 0, sk = mixC(SKN, GHOST, x * 0.55), cl = o.eyes === "closed", s = "";
  s += shape("M-14 6 C-14 -14 -16 -24 -18 -34 L18 -30 C16 -20 18 -6 22 6 Z", sk, false, 2.4);
  s += circle(-40, -84, 21, HAIRW, true, 2.4);
  s += shape("M-24 -30 C-40 -50 -38 -92 -6 -100 C20 -104 36 -88 36 -72 C36 -66 38 -62 45 -53 C47 -50 44 -48 39 -47 C41 -43 41 -41 38 -39 C41 -36 40 -33 37 -31 C38 -20 30 -15 18 -17 C10 -18 2 -20 -4 -22 Z", sk, false, 2.4);
  s += shape("M-26 -28 C-46 -50 -44 -98 -8 -106 C16 -110 36 -98 36 -78 C22 -88 8 -84 2 -74 C-2 -66 -4 -58 -6 -50 C-12 -44 -16 -36 -26 -28 Z", HAIRW, true, 2.4);
  s += '<path d="M-6 -46 c-9 -8 -18 4 -9 13 c3 3 7 2 8 -2" fill="' + sk + '" stroke="' + INK + '" stroke-width="2"/>' + circle(-9, -28, 3, "#f2c14e", false, 1.2);
  s += cl ? '<path d="M18 -62 q7 6 13 1 M21 -58 l-2 4 M26 -58 l0 4" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>' : '<ellipse cx="25" cy="-62" rx="3.4" ry="' + (Math.sin(t * 1.7) > 0.985 ? 0.6 : 4.6) + '" fill="' + INK + '"/>';
  s += '<path d="M16 ' + (cl ? -72 : -75) + ' q8 -5 16 0" stroke="' + HAIRW + '" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M' + (o.sad ? "27 -32 q5 -5 11 -3" : "26 -36 q6 5 12 1") + '" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/><ellipse cx="17" cy="-46" rx="7" ry="4.5" fill="#e0705a" opacity=".4"/>';
  return s;
}
function heartA(k) {   // قلب صغير تشريحي، k نبضة
  return G(0, 0, 1 + 0.1 * k, shape("M-4 -24 C-22 -26 -28 -6 -20 10 C-12 24 2 32 10 34 C22 22 28 2 20 -12 C16 -22 6 -24 -4 -24 Z", BLOOD, false, 2.2) + '<path d="M-2 -24 C-4 -38 10 -40 12 -28 L11 -20" fill="' + BLOODL + '" stroke="' + INK + '" stroke-width="2"/><path d="M-14 -22 V-34" stroke="' + VEIN + '" stroke-width="7"/><path d="M-6 -8 q12 6 12 26" stroke="#7d2b25" stroke-width="2" fill="none"/>');
}
function beat(t) { return Math.pow(Math.max(0, Math.sin(t * 6)), 6); }
// o: rot زاوية الجذع، leg زاوية الرجل، split فتحة الرجلين، x شفاف، puff، pool، arm [عضد، ساعد]، flow سرعة الدم
function woman(hx, hy, s, o, t) {
  var rot = o.rot || 0, leg = o.leg || 0, sp = o.split || 0, x = o.x || 0, br = Math.sin(t * 2) * 0.8, tee = mixC(TEE, "#f4d6c3", x * 0.9), a = o.arm || [12, 20], g = "";
  g += legG(leg - sp, o, true);
  var arm = function (far) { var k = far ? -1 : 1, A = far && o.armF ? o.armF : a, c = mixC(far ? SKD : SKN, GHOST, x * 0.7);
    return '<g transform="translate(2 -178) rotate(' + f(A[0]) + ')"><g transform="translate(0 96) rotate(' + f(-A[1]) + ')">' + shape("M-13 -6 C-14 30 -10 60 -9 84 C-12 98 -8 114 2 114 C10 114 13 100 10 84 C13 50 14 20 13 -6 Z", c, false, 2.4) + '</g>' + shape("M-15 -8 C-20 30 -16 70 -13 100 C-6 108 8 108 13 98 C18 60 20 20 15 -8 Z", c, false, 2.4) + shape("M-20 -10 C-24 14 -22 34 -20 48 L20 48 C23 30 22 6 18 -10 C8 -20 -10 -20 -20 -10 Z", far ? mixC("#c4664a", "#f4d6c3", x) : tee, !x, 2.4) + '</g>'; };
  var up = arm(true) + '<g transform="translate(2 -200)">' + headS(o, t) + '</g>' + G(0, 0, 1 + br * 0.004, shape(TORSO, tee, x < 0.5, 2.6) + clipD(TORSO, '<path d="M-70 -34 C-30 -22 10 -22 60 -36 V60 H-70 Z" fill="' + mixC(LEG, '#dfd3c4', x * 0.9) + '" stroke="' + INK + '" stroke-width="2.4"/>') + '<path d="' + TORSO + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>');
  g += '<g transform="rotate(' + f(rot) + ')">' + up + '</g>' + legG(leg, o, false);
  if (x > 0) {
    var P = veinPath(leg, rot), d = smooth(P), vw = o.vw || 9;
    g += op(x, '<g transform="rotate(' + f(rot) + ')"><path d="M4 -176 C-20 -176 -30 -130 -22 -106 C-10 -100 2 -108 4 -120 Z M12 -176 C30 -172 38 -140 34 -112 C24 -106 14 -112 12 -122 Z" fill="#eeb9b0" stroke="' + INK + '" stroke-width="1.6" opacity=".8"/></g><path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (vw + 3) + '" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="' + VEIN + '" stroke-width="' + vw + '" stroke-linecap="round"/>' + (o.flow ? flow(o.rev ? P.slice().reverse() : P, t, 13, "#dcebf7", o.flow, 4) : "") + '<g transform="rotate(' + f(rot) + ') translate(12 -138)">' + heartA(beat(t)) + '</g>');
  }
  if (!o.noarm) g += op(1 - x * 0.72, '<g transform="rotate(' + f(rot) + ')">' + arm(false) + '</g>');
  return G(hx, hy, s, g);
}
function plant(x, y, s, t) { var g = ""; for (var i = -3; i <= 3; i++) g += G(0, -60, 1, shape("M0 0 C-16 -40 -10 -90 0 -120 C10 -90 16 -40 0 0 Z", i % 2 ? "#7f9450" : OLIVE, true, 2), i * 20 + Math.sin(t * 1.3 + i) * 2.5); return G(x, y, s, g + shape("M-36 -64 H36 L28 0 H-28 Z", "#c8623f", true, 2.4) + R(-41, -74, 82, 16, "#d97d58", 2.4, 3)); }
function room(t, o) {   // أوضة: الحيطة اليمين قطاع
  o = o || {}; var s = '<rect x="-600" y="-600" width="1840" height="1450" fill="#f0e4cb"/>';
  for (var i = -8; i < 14; i++) s += '<path d="M' + (i * 80) + ' -600 V850" stroke="#e3d3b3" stroke-width="2"/>';
  if (!o.bare) s += R(70, 420, 170, 210, "#cfe2ea", 3, 4) + circle(190, 480, 22, "#f6d67a", false, 0) + '<path d="M155 420 V630 M70 525 H240" stroke="' + INK + '" stroke-width="3"/><path d="M52 408 C96 440 84 560 56 650 L40 650 V408 Z M258 408 C214 440 226 560 254 650 L270 650 V408 Z" fill="#d9a184" stroke="' + INK + '" stroke-width="2.4"/>' + R(34, 400, 242, 10, WOOD, 2, 4);
  s += '<rect x="-600" y="850" width="1840" height="900" fill="#c69a6b"/>'; for (var j = 0; j < 5; j++) s += '<path d="M-600 ' + (850 + j * 48) + ' H1240" stroke="#9a6f45" stroke-width="2"/>';
  s += '<path d="M-600 850 H1240" stroke="' + INK + '" stroke-width="3"/>';
  s += '<g transform="translate(' + f(o.wx || 0) + ' 0)">' + R(590, -600, 700, 1450, "#d9c5a0", 3) + '<rect x="590" y="-600" width="700" height="1450" fill="url(#hatch)"/>' + R(576, 826, 14, 24, "#f8f2e4", 2) + '</g>';
  if (o.mat) s += R(60, 838, 516, 14, "#7fa3a0", 2.4, 6) + R(100, 806, 120, 34, "#f3ead6", 2.4, 14);
  return s;
}
function clock5(x, y, r, k, w, t) { return pbub(x, y, k, circle(0, 0, r, "#fbf7ea", false, 5) + (function () { var s = "", a = w * 30 * Math.PI / 180; if (w > 0.02) s += '<path d="M0 0 V' + -(r - 14) + ' A' + (r - 14) + ' ' + (r - 14) + ' 0 0 1 ' + f(Math.sin(a) * (r - 14)) + ' ' + f(-Math.cos(a) * (r - 14)) + ' Z" fill="' + ORANGE + '" opacity=".75"/>'; for (var i = 0; i < 12; i++) { var q = i * Math.PI / 6; s += line(Math.sin(q) * (r - 12), -Math.cos(q) * (r - 12), Math.sin(q) * (r - 4), -Math.cos(q) * (r - 4), INK, i % 3 ? 2 : 4); } return s + line(0, 0, Math.sin(a) * (r - 24), -Math.cos(a) * (r - 24), INK, 5) + circle(0, 0, 6, INK); })()); }
function bigDown(x, y, len, col, k, t, w) { if (k <= 0) return ""; w = w || 30; var o = ((t * 60) % 40); var h = lerp(w * 1.7, len, k); return op(k * 4, G(x, y + 8 * Math.sin(t * 5), 1, shape("M" + -w / 2 + " 0 H" + w / 2 + " V" + f(h - w * 1.3) + " H" + w * 1.1 + " L0 " + f(h) + " L" + -w * 1.1 + " " + f(h - w * 1.3) + " H" + -w / 2 + " Z", col, true, 3))); }
function nbL(txt, x, y, k, sz) { k = pop(k); if (k <= 0) return ""; sz *= 1.45; var w = txt.length * sz * 0.56 + 28; return G(x, y, k, '<rect x="' + f(-w / 2) + '" y="' + f(-sz * 0.95) + '" width="' + f(w) + '" height="' + f(sz * 1.6) + '" rx="5" fill="' + INK + '"/>' + T(txt, 0, sz * 0.2, sz, "#fff", 800)); }
function labL(px, py, lx, ly, txt, col, k, sz) { if (k <= 0) return ""; sz *= 1.45; var L = lx < px; return line(px, py, lerp(px, lx, clamp(k * 1.6)), lerp(py, ly, clamp(k * 1.6)), INK, 2.2) + circle(px, py, 6, col) + op((k - 0.5) * 3, T(txt, lx + (L ? -10 : 10), ly + sz * 0.35, sz, col, 900, L ? "end" : "start")); }
// المشاهد مكتوبة على توقيت الصوت التجريبي (OLDW)؛ warpU بيحوّل وقت المشهد لتوقيت كلمات صوت المستخدم
var OLDW = [[0.0, 0.12, 0.75, 0.86, 0.96, 1.11, 1.21, 1.53, 1.64, 1.67, 2.08, 2.24, 2.59, 2.87, 3.18, 3.45], [0.01, 0.15, 0.36, 0.9, 1.3, 1.67, 2.01, 2.17, 2.52, 2.78, 2.94, 3.03, 3.4], [0.0, 0.11, 0.39, 0.49, 0.75, 1.19, 1.36, 1.78, 2.09, 2.4, 2.52, 2.79], [0.0, 0.21, 0.58, 0.98, 1.15, 1.26, 1.93, 2.18, 2.28, 2.38, 2.75], [0.02, 0.34, 0.72, 1.07, 1.64, 1.79, 2.14, 2.5, 2.62, 2.74, 3.11], [0.0, 0.12, 0.42, 0.76, 0.79, 0.97, 1.31, 1.68, 1.79, 2.1, 2.45, 2.55, 3.1], [0.0, 0.1, 0.34, 0.58, 1.11, 1.28, 1.69, 2.05, 2.14, 2.38, 2.74], [0.01, 0.22, 0.68, 1.31, 1.47, 1.51, 1.78, 2.43, 2.7, 2.79, 3.09, 3.54]];
function warpU(i, u) { var l = LN[i], n = l.w.map(function (w) { return w - l.start; }).concat([l.end - l.start]), o = OLDW[i], k = 0; if (u >= n[n.length - 1]) return o[o.length - 1] + u - n[n.length - 1]; while (k < n.length - 2 && n[k + 1] <= u) k++; return lerp(o[k], o[k + 1], (u - n[k]) / Math.max(0.01, n[k + 1] - n[k])); }
var shot0 = shot; shot = function (line, cam, draw) { shot0(line, cam, function (u, d, t) { return draw(warpU(line, u), d, t); }); };
var WALLP = [530, 788, 1.3];   // مكان الحوض في وضع الرجل على الحيطة
// 0: What happens if you put your legs up a wall for five minutes every day?
shot(0, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var k = kk(u, 0.35, 1.55), s = room(t, { mat: 1 }) + plant(36, 850, 0.85, t);
  s += woman(lerp(490, WALLP[0], k), WALLP[1], 1.3, { rot: -90, leg: lerp(-218, -180, k) + (k >= 1 ? Math.sin(t * 2) * 0.6 : 0), split: lerp(9, 3, k), arm: [-20, -4], armF: [-14, 0] }, t);
  s += clock5(326, 345, 90, (u - 1.75) / 1, kk(u, 2.1, 2.9), t) + nbL("5 min", 326, 478, u - 2.24, 27);
  "MTWTFSS".split("").forEach(function (c, i) { s += pbub(92 + i * 70, 190, u - 2.62 - i * 0.07, R(-30, -38, 60, 76, "#f8f2e4", 2.6, 8) + R(-30, -38, 60, 26, ORANGE, 2.6, 8) + T(c, 0, -18, 20, "#fff", 900) + '<path d="M-13 14 L-3 24 L15 2" stroke="' + OLIVE + '" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); });
  return s;
});
// 1: All day long, gravity pulls blood and fluid down into your feet.
shot(1, camPush(320, 522, 1.0, 1.06), function (u, d, t) {
  var a = -Math.PI * (1 - clamp(u / 1.3) * 0.98), pl = kk(u, 1.5, 3.1), s = paper() + '<rect x="-600" y="968" width="1840" height="600" fill="#d8c39c"/><path d="M-600 968 H1240" stroke="' + INK + '" stroke-width="3"/>';
  s += '<path d="M70 330 A250 240 0 0 1 570 330" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-dasharray="4 12"/>' + sunS(320 + Math.cos(a) * 250, 330 + Math.sin(a) * 240, 30, t);
  s += woman(320, 529, 1.3, { x: kk(u, 0.1, 0.7), puff: pl, pool: pl * 0.9, arm: [6, 12], armF: [-6, 10], flow: u > 1.5 ? 0.3 : 0, rev: 1, sad: 1, vw: 10 }, t);
  var g = kk(u, 0.85, 1.4); s += bigDown(110, 430, 330, ORANGE, g, t, 40) + bigDown(530, 430, 330, ORANGE, g, t + 0.5, 40) + tag("gravity", 122, 385, u - 0.95, ORANGE, 32);
  s += labL(338, 880, 455, 850, "fluid", BLUE, kk(u, 2.15, 2.7), 22);
  s += op(pl, ring(342, 928, 66, t, kk(u, 2.6, 3.1)));
  return s;
});
// 2: But flip your legs up, and gravity starts working for you.
shot(2, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var k = kk(u, 0.12, 1.05), s = room(t, { bare: 1, mat: k > 0.9, wx: 200 * (1 - kk(u, 0.62, 0.95)) });
  s += woman(lerp(300, WALLP[0], kk(u, 0.35, 1.2)), lerp(529, WALLP[1], k * k), 1.3, { x: 1, rot: lerp(0, -90, k), leg: lerp(0, -180, k), split: 3 * k, puff: 1 - 0.3 * k, pool: 0.9 * (1 - kk(u, 0.7, 1.8)), arm: [lerp(6, -20, k), lerp(12, -4, k)], armF: [-14, 0], flow: u > 1.1 ? 0.36 : 0, vw: 11 }, t);
  var g = kk(u, 1.3, 1.8); s += bigDown(380, 330, 360, OLIVE, g, t, 46) + tag("gravity", 215, 420, u - 1.36, OLIVE, 34) + check(215, 540, u - 2.1);
  return s;
});
// 3: Blood flows easily through your veins, back to your heart.
shot(3, camMove([400, 470, 1.12], [330, 600, 1.12]), function (u, d, t) {
  var s = room(t, { bare: 1, mat: 1 });
  s += woman(WALLP[0], WALLP[1], 1.3, { x: 1, rot: -90, leg: -180, split: 3, puff: 0.7, arm: [-20, -4], armF: [-14, 0], flow: 0.45, vw: 14, eyes: "closed" }, t);
  // قطاع الوريد: صمامات بتفتح لتحت وكرات الدم نازلة
  var v = '<rect x="-160" y="-160" width="320" height="320" fill="#f1cdb8"/><rect x="-62" y="-170" width="124" height="340" fill="#6f9cc6" stroke="' + INK + '" stroke-width="3"/><rect x="-74" y="-170" width="13" height="340" fill="' + VEIN + '" stroke="' + INK + '" stroke-width="2"/><rect x="61" y="-170" width="13" height="340" fill="' + VEIN + '" stroke="' + INK + '" stroke-width="2"/>';
  for (var i = 0; i < 16; i++) { var p = wrap(t * 0.75 + i / 16, 0, 1); v += G((hash(i) - 0.5) * 62, -190 + p * 380, 1, E(0, 0, 15, 10, "#a33a44", 2) + '<ellipse rx="7" ry="4" fill="#7f2530" opacity=".6"/>', hash(i + 5) * 180 + t * 60); }
  [-70, 70].forEach(function (y) { var w = Math.sin(t * 6 + y) * 4; [-1, 1].forEach(function (q) { v += '<path d="M' + q * 61 + ' ' + (y - 24) + ' C' + q * 50 + ' ' + y + ' ' + f(q * (43 + w)) + ' ' + (y + 20) + ' ' + f(q * (42 + w)) + ' ' + (y + 42) + ' C' + q * 56 + ' ' + (y + 24) + ' ' + q * 60 + ' ' + (y + 6) + ' ' + q * 61 + ' ' + y + ' Z" fill="#dbe8f2" stroke="' + INK + '" stroke-width="2.4"/>'; }); });
  s += op(kk(u, 0.75, 1.1), line(350, 430, 536, 500, INK, 2.4) + circle(536, 500, 7, ORANGE)) + inset(215, 420, 140, v, u - 0.7) + nbL("vein", 215, 588, u - 1.26, 24);
  s += ring(351, 772, 62, t, kk(u, 2.2, 2.8)) + op(kk(u, 1.9, 2.3), arrow(490, 722, 415, 750, ORANGE, 8, kk(u, 1.9, 2.4)));
  return s;
});
// 4: Extra fluid drains away, so puffy ankles can go down.
shot(4, camPush(320, 522, 1.0, 1.06), function (u, d, t) {
  var p = 1 - kk(u, 0.8, 2.9), S = 3.4, s = paper(), dr = legD(1);
  var oy = 330 + 338 * S;   // القدم فوق
  s += '<rect x="520" y="-600" width="800" height="2200" fill="#d9c5a0" stroke="' + INK + '" stroke-width="3"/><rect x="520" y="-600" width="800" height="2200" fill="url(#hatch)"/>';
  s += '<g transform="translate(400 ' + oy + ') scale(' + S + ')">' + legG(180, { puff: p }, false);
  var inn = '<rect x="-80" y="0" width="200" height="345" fill="' + FLU + '" opacity="' + f(0.75 * p) + '"/>';
  for (var i = 0; i < 20; i++) { var q = wrap(t * 0.55 + i / 20, 0, 1), yy = 328 - q * 165; inn += '<g opacity="' + (Math.sin(q * Math.PI) * (0.35 + 0.65 * Math.max(p, 0.15))).toFixed(2) + '" transform="translate(' + f(lerp(-20, 22, hash(i)) + (q < 0.2 ? 10 : 0)) + ' ' + f(yy) + ') rotate(180) scale(.17)"><path d="M0 -34 C14 -12 22 0 22 12 A22 22 0 0 1 -22 12 C-22 0 -14 -12 0 -34 Z" fill="#4f93cc" stroke="' + INK + '" stroke-width="6"/></g>'; }
  s += '<g transform="rotate(180)">' + clipD(legD(p), inn) + op(1 - p, '<path d="' + dr + '" fill="none" stroke="' + ORANGE + '" stroke-width="1.6" stroke-dasharray="6 5" opacity=".9"/>') + '</g></g>';
  s += labL(385, 640, 225, 700, "fluid", BLUE, kk(u, 0.3, 0.9), 26) + bigDown(140, 760, 150, BLUE, kk(u, 0.7, 1.2), t, 34);
  s += u < 2.45 ? tag("puffy", 150, 230, u - 0.1, ORANGE, 38) : tag("less swelling", 185, 230, u - 2.45, OLIVE, 32);
  if (u > 2.5) s += check(150, 560, u - 2.6);
  return s;
});
// 5: Your heart fills a little more, and your body starts to relax.
shot(5, camMove([320, 500, 1.02], [320, 545, 1.06]), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2000" fill="#dfe5d6"/><rect x="-600" y="-600" width="1840" height="2000" fill="url(#grid)" opacity=".5"/><rect x="-600" y="1004" width="1840" height="600" fill="#7fa3a0"/><path d="M-600 1004 H1240" stroke="' + INK + '" stroke-width="3"/>' + R(90, 948, 170, 58, "#f3ead6", 2.6, 24);
  s += woman(700, 928, 1.9, { x: 0.75, rot: -90, leg: -160, arm: [-24, -10], armF: [-14, 0], eyes: u > 1.5 ? "closed" : "", flow: 0.3, vw: 9 }, t);
  var b = Math.pow(Math.max(0, Math.sin(t * lerp(7, 4, clamp(u / 3)))), 4), fl = 0.45 + 0.4 * kk(u, 0.35, 1.3), H = "M-10 -120 C-100 -136 -136 -50 -100 40 C-66 116 10 160 48 172 C112 112 142 20 104 -60 C82 -112 40 -124 -10 -120 Z", lv = 172 - 300 * fl;
  var h = '<path d="M-64 -100 V-240 M-96 60 V250" stroke="' + INK + '" stroke-width="50"/><path d="M-64 -100 V-240 M-90 60 V250" stroke="' + VEIN + '" stroke-width="44"/><path d="M10 -100 C0 -200 110 -200 100 -110" stroke="' + INK + '" stroke-width="48" fill="none"/><path d="M10 -100 C0 -200 110 -200 100 -110" stroke="#d9766a" stroke-width="42" fill="none"/>';
  h += flow([[-92, 240], [-92, 70], [-50, 0]], t, 7, "#dcebf7", 0.6, 9);
  h += '<path d="' + H + '" fill="#f0c6bb" stroke="' + INK + '" stroke-width="4"/>' + clipD(H, '<path d="M-160 ' + f(lv) + ' q40 ' + f(-14 * Math.sin(t * 4)) + ' 80 0 t80 0 t80 0 t80 0 V200 H-160 Z" fill="' + BLOOD + '"/>' + '<path d="M0 -130 C10 -30 20 80 46 180" stroke="#8a342c" stroke-width="9" fill="none" opacity=".75"/>') + '<path d="' + H + '" fill="none" stroke="' + INK + '" stroke-width="5"/>';
  s += line(416, 906, 330, 640, INK, 2.6) + inset(320, 400, 235, '<rect x="-240" y="-240" width="480" height="480" fill="#fbf1e2"/>' + G(0, 5, 1 + 0.05 * b, h), u + 0.3);
  s += arrow(490, 440, 490, 330, ORANGE, 9, kk(u, 0.5, 1.0));
  s += nbL("+ blood", 320, 670, u - 0.8, 24);
  if (u > 1.7) { var r = kk(u, 1.7, 2.1); for (var i = 0; i < 3; i++) { var q = wrap(t * 0.4 + i / 3, 0, 1); s += op(r * Math.sin(q * Math.PI) * 0.9, '<path d="M' + f(120 + q * 10) + ' ' + f(830 - q * 80) + ' q18 -16 36 0 t36 0 t36 0" stroke="' + OLIVE + '" stroke-width="6" fill="none" stroke-linecap="round"/>'); } s += tag("calm", 120, 730, u - 2.3, OLIVE, 34); }
  return s;
});
// 6: It won't burn fat, but tired legs will feel lighter.
shot(6, camPush(320, 522, 1.0, 1.05), function (u, d, t) {
  var k = kk(u, 1.05, 1.4), s = "";
  if (k < 1) {
    var fl = function (z, c) { return shape("M0 0 C-60 0 -80 -50 -50 -100 C-44 -76 -30 -70 -26 -80 C-34 -130 0 -160 16 -190 C14 -150 60 -120 62 -66 C64 -26 40 0 0 0 Z", c, false, 3 / z); };
    s += paper() + G(320, 640, 2.1 + 0.05 * Math.sin(t * 11), fl(2, "#e8843f") + G(2, -4, 0.55 + 0.05 * Math.sin(t * 13), fl(2, "#f6cf62")));
    s += shape("M130 690 H510 Q540 690 540 720 V800 Q540 830 510 830 H130 Q100 830 100 800 V720 Q100 690 130 690 Z", "#d9d3c4", true, 4) + R(230, 715, 180, 70, "#22302e", 3, 8) + T("0.0", 320, 768, 50, "#7ee08a", 900) + T("fat burned", 320, 880, 36, INK, 800);
    s += G(320, 480, 3.4, crossMark(0, 0, 1, (u - 0.5)));
  }
  if (k > 0) {
    var w = Math.sin(t * 5.2), walk = '<rect x="-600" y="-600" width="1840" height="2000" fill="#cfe2ea"/>' + sunS(520, 180, 34, t) + '<path d="M-600 760 C-200 660 100 700 320 730 S800 660 1240 740 V1500 H-600 Z" fill="#a9b878" stroke="' + INK + '" stroke-width="2.4"/><rect x="-600" y="962" width="1840" height="600" fill="#e3d3ae"/><path d="M-600 962 H1240" stroke="' + INK + '" stroke-width="3"/>';
    for (var i = 0; i < 6; i++) walk += G(wrap(i * 180 - t * 170, -160, 920), 968, 0.7, shape("M-60 0 C-70 -50 -30 -80 0 -70 C30 -90 76 -50 60 0 Z", OLIVE, true, 2.6));
    walk += '<ellipse cx="300" cy="975" rx="' + f(120 - 14 * Math.abs(w)) + '" ry="12" fill="#2a2622" opacity=".25"/>' + woman(300, 532 - 16 * (1 - Math.abs(w)), 1.3, { leg: w * 20, split: w * 40, rot: 3, arm: [-w * 26, 24], armF: [w * 26, 24] }, t);
    for (var j = 0; j < 3; j++) { var q = wrap(t * 0.35 + j / 3, 0, 1); walk += op(Math.sin(q * Math.PI), G([110, 480, 545][j] + Math.sin(t * 2 + j) * 24, 860 - q * 330, 1.1, shape("M0 40 C-24 10 -20 -40 6 -66 C26 -34 20 14 0 40 Z", "#fdfaf0", false, 2.4) + line(0, 56, 5, -46, INK, 2), 24 + Math.sin(t * 2 + j) * 16)); }
    walk += sparkle(300, 790, t, kk(u, 1.9, 2.3), 6, 190) + tag("lighter legs", 484, 330, u - 2.2, OLIVE, 26);
    s += '<g transform="translate(' + f((1 - k) * 760) + ' 0)">' + walk + (k < 1 ? '<path d="M-60 -600 V1500" stroke="' + INK + '" stroke-width="5"/>' : "") + '</g>';
  }
  return s;
});
// 7: Heart failure, glaucoma, or a blood clot? Ask your doctor first.
function warnCard(x, k, art, l1, l2) { return pbub(x, 300, k, card(-93, -160, 186, 330, "#f8f2e4") + G(0, -40, 1, art) + T(l1, 0, 104, 27, ORANGE, 900) + (l2 ? T(l2, 0, 138, 27, ORANGE, 900) : "")); }
function doctorW(x, y, s, t, k) {
  var g = shape("M-150 300 C-156 150 -130 104 -60 84 L60 84 C130 104 156 150 150 300 Z", "#fbf8ef", true, 3.4) + shape("M-40 82 L0 170 L40 82 Z", "#5fa39a", false, 3) + shape("M-26 40 V84 C-12 104 12 104 26 84 V40 Z", "#a56e4b", false, 3);
  g += '<path d="M-62 86 L-20 210 L0 172 L20 210 L62 86" fill="none" stroke="' + INK + '" stroke-width="3"/><path d="M-54 92 C-60 170 -30 200 -30 226 M54 92 C64 150 58 190 58 214" stroke="#3b4048" stroke-width="7" fill="none"/>' + circle(58, 226, 15, "#b9bcc0", false, 3);
  for (var i = 0; i < 13; i++) { var a = Math.PI * (0.94 + i / 12 * 1.12); g += circle(Math.cos(a) * 66, -20 + Math.sin(a) * 74, 31, "#33241d", false, 2.6); }
  g += circle(0, -44, 62, "#33241d", false, 0) + shape("M-54 -30 C-54 20 -28 56 0 58 C28 56 54 20 54 -30 C50 -66 -50 -66 -54 -30 Z", "#b87f5a", false, 3) + '<path d="M-54 -26 C-40 -60 30 -66 54 -26 C40 -84 -40 -84 -54 -26 Z" fill="#33241d"/>';
  var bl = Math.sin(t * 1.9) > 0.98 ? 0.8 : 6; g += E(-22, -8, 5, bl, INK, 0) + E(22, -8, 5, bl, INK, 0) + '<path d="M-34 -26 q12 -8 24 0 M10 -26 q12 -8 24 0 M-2 -4 q-6 14 4 14" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>' + '<path d="M-17 26 Q0 ' + f(40 + 5 * Math.sin(t * 9)) + ' 17 26 Z" fill="#fff" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/><ellipse cx="-34" cy="14" rx="9" ry="6" fill="#c4532c" opacity=".35"/><ellipse cx="34" cy="14" rx="9" ry="6" fill="#c4532c" opacity=".35"/>';
  var A = -8 + 8 * Math.sin(t * 5); g += '<g transform="translate(-128 190) rotate(' + f(A) + ')">' + shape("M-30 90 C-50 30 -64 -20 -60 -54 L-26 -60 C-20 -20 0 20 34 60 Z", "#fbf8ef", true, 3.2) + shape("M-62 -52 C-72 -76 -66 -96 -56 -98 L-54 -138 C-52 -148 -40 -148 -39 -138 L-38 -100 C-22 -98 -16 -80 -24 -56 Z", "#b87f5a", false, 3) + '</g>';
  return G(x, y + (1 - k) * 500, s, g);
}
shot(7, camPush(320, 522, 1.0, 1.04), function (u, d, t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2000" fill="#ead9b8"/><rect x="-600" y="-600" width="1840" height="2000" fill="url(#grid)"/>';
  var hrt = G(0, 0, 1.7 + 0.08 * beat(t), heartA(0) + '<path d="M-18 -4 L-4 2 L-10 12 L6 18" stroke="#fff" stroke-width="3" fill="none" stroke-linejoin="round"/>');
  var eye = shape("M-72 0 C-40 -46 40 -46 72 0 C40 46 -40 46 -72 0 Z", "#fff", false, 3) + circle(0, 0, 30, "#6f9c8a", true, 3) + circle(0, 0, 13, INK) + circle(8, -9, 5, "#fff", false, 0) + ring(0, 0, 46, t, 1) + arrow(0, -92, 0, -56, ORANGE, 5, 1) + arrow(0, 80, 0, 54, ORANGE, 5, 1);
  var vn = '<rect x="-36" y="-92" width="72" height="172" fill="#8fb4d6" stroke="' + INK + '" stroke-width="3"/>'; for (var i = 0; i < 5; i++) vn += E(-18 + (i * 13) % 38, 66 - (i * 17 + (t * 30) % 17) * 0.8, 9, 6, "#a33a44", 1.6);
  vn += shape("M-34 -34 C-20 -50 22 -48 34 -30 C36 -10 30 6 10 4 C-10 10 -34 2 -34 -34 Z", "#6e1f27", true, 3) + '<path d="M-24 -28 L20 -12 M-18 -8 L24 -32" stroke="#d99a92" stroke-width="2.4"/>';
  s += warnCard(116, u + 0.12, hrt, "HEART", "FAILURE") + warnCard(320, u - 0.6, eye, "GLAUCOMA") + warnCard(524, u - 1.45, vn, "BLOOD", "CLOT");
  s += doctorW(330, 750, 1.12, t, kk(u, 0.1, 0.6)) + bubble("Ask first!", 480, 565, u - 2.5, 32, -60);
  return s;
});
