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
