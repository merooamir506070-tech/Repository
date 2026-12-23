// ══════════════ تحدي فصل الصوابع: مشهد لكل سطر (0 لـ23). العالم 640×1045، النص (320, 522)، والترجمة فوق لحد y = 125 ══════════════
var CB = "#4f86b5", CO = "#e08a4a", CG = "#7d9a45", RD = "#c9543f", NRV = "#f2c94c", NRVD = "#a87d12", BRN = "#eab7a8", BRND = "#b9776a", HOOD = "#c79a3b", HOODD = "#a37c28";
// ══ كف إيد يمين، الصوابع لفوق، الرسغ (0,0)، الإبهام على اليمين. الترتيب: خنصر، بنصر، وسطى، سبابة: [x, y, طول, عرض] ══
var TL = {}; TL[CB] = "#93bfe6"; TL[CO] = "#f3a868"; TL[CG] = "#abc46c"; TL[NRV] = "#f7d873";
var HF = [[-66, -176, 124, 43], [-24, -194, 162, 46], [20, -198, 176, 47], [62, -188, 158, 45]];
var NEUT = [-13, -5, 2, 10], VEE = [-15, -17, 11, 9.5], SPL = [-10, -10.5, -5, 24], ALLJ = [-3, -3, 0, 1];
function mixP(a, b, k) { return a.map(function (v, i) { return lerp(v, b[i], k); }); }
function wob(a, t, k) { return a.map(function (v, i) { return v + k * Math.sin(t * (9 + i * 2.3) + i * 1.7); }); }
function fgP(L_, w) { var a = w / 2; return "M" + f(-a) + " 34 C" + f(-a * 1.02) + " " + f(-L_ * 0.12) + " " + f(-a * 0.9) + " " + f(-L_ * 0.3) + " " + f(-a * 0.95) + " " + f(-L_ * 0.42) + " C" + f(-a * 0.96) + " " + f(-L_ * 0.55) + " " + f(-a * 0.84) + " " + f(-L_ * 0.62) + " " + f(-a * 0.86) + " " + f(-L_ * 0.74) + " C" + f(-a * 0.88) + " " + f(-L_ * 1.0) + " " + f(-a * 0.5) + " " + f(-L_) + " 0 " + f(-L_) + " C" + f(a * 0.5) + " " + f(-L_) + " " + f(a * 0.88) + " " + f(-L_ * 1.0) + " " + f(a * 0.86) + " " + f(-L_ * 0.74) + " C" + f(a * 0.84) + " " + f(-L_ * 0.62) + " " + f(a * 0.96) + " " + f(-L_ * 0.55) + " " + f(a * 0.95) + " " + f(-L_ * 0.42) + " C" + f(a * 0.9) + " " + f(-L_ * 0.3) + " " + f(a * 1.02) + " " + f(-L_ * 0.12) + " " + f(a) + " 34 Z"; }
var HPALM = "M-58 8 C-66 -28 -92 -66 -93 -116 C-94 -154 -94 -176 -86 -188 C-74 -200 -54 -200 -46 -206 C-34 -216 -12 -214 -3 -211 C8 -220 32 -218 41 -209 C54 -212 76 -206 85 -190 C92 -160 90 -130 86 -108 C94 -60 74 -20 56 4 L-50 4 Z";
var HTHUMB = "M60 -128 C96 -112 116 -126 132 -152 C144 -174 158 -190 174 -183 C191 -175 190 -154 181 -136 C164 -100 142 -62 114 -34 C94 -14 78 -2 64 7 L20 0 Z";
function tipP(x, y, s, i, a, r) { a = a * Math.PI / 180; var q = HF[i], l = q[2] * (r == null ? 1 : r); return [x + s * (q[0] + Math.sin(a) * l), y + s * (q[1] - Math.cos(a) * l)]; }
function mcB(i) { return [HF[i][0] * 0.42, -46]; }
// العضلات بين عظم الكف. D: بتفتح (٤)، P: بتضم (٣): [رقم الصباع, الناحية]
var DOR = [[3, 1], [2, 1], [2, -1], [1, -1]], PAL = [[3, -1], [1, 1], [0, 1]];
function interP(c, big) { var b = mcB(c[0]), h = HF[c[0]], sd = c[1], pt = function (k, off) { return [lerp(b[0], h[0], k) + sd * off, lerp(b[1], h[1], k)]; }; return big ? [[44, -52], [64, -92], [82, -134], [h[0] + 17, h[1] - 8]] : [pt(0.12, 6), pt(0.45, 13), pt(0.75, 17), pt(1.05, 15)]; }
function interMid(x, y, s, c, big) { var q = along(crPts(interP(c, big), 8), 0.5); return [x + s * q[0], y + s * q[1]]; }
var UN = [[-74, 462], [-72, 380], [-64, 250], [-48, 110], [-40, 10], [-34, -58]], UN1 = [[-34, -58], [-58, -130], [-66, -176]], UN2 = [[-34, -58], [-8, -92], [34, -98], [74, -88]];
// o: t, a (زوايا الصوابع)، e (فرد)، tint/tk لون كل صباع، skin، arm، sleeve، sleeveY، xr، bones، D[4]/P[3] ظهور، dg[4]/pg[3] قوة، flex عضلة الدراع، tend، nerve، pulse، back، rot
function ph(x, y, s, o) {
  o = o || {}; var t = o.t || 0, a = o.a || NEUT, e = o.e || [1, 1, 1, 1], xr = o.xr || 0, sk = o.skin || (xr > 0.5 ? "#f6e0cd" : SKINB), g = "", i;
  if (o.arm !== 0) g += shape(ARM, sk, false, 2.6) + '<path d="' + ARM + '" fill="url(#hatch)" opacity=".22"/>';
  if (o.sleeve) g += G(0, o.sleeveY || 0, 1, shape("M-74 118 C-20 132 30 132 82 118 C98 220 110 340 112 700 L-114 700 C-110 340 -92 220 -74 118 Z", HOOD, true, 2.6) + shape("M-76 110 C-20 126 30 126 84 110 L88 148 C30 164 -20 164 -80 148 Z", HOODD, false, 2.4));
  g += shape(HTHUMB, sk, false, 2.6) + '<path d="' + HTHUMB + '" fill="url(#hatch)" opacity=".18"/>';
  if (o.back) g += '<path d="M150 -150 C156 -170 166 -178 176 -172 C184 -164 180 -148 170 -138 C162 -134 152 -138 150 -150 Z" fill="' + NAILC + '" stroke="' + INK + '" stroke-width="1.5"/>';
  else if (xr < 0.5) g += '<path d="M132 -116 q14 4 22 16 M136 -122 q14 4 22 16" stroke="' + INK + '" stroke-width="1.4" fill="none" opacity=".4"/>';
  HF.forEach(function (q, i) {
    var L_ = q[2] * lerp(0.42, 1, e[i]), w = q[3], p = fgP(L_, w), c = '<path d="' + p + '" fill="' + sk + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><path d="' + p + '" fill="url(#hatch)" opacity=".18"/>';
    if (o.tint && o.tint[i]) c += '<path d="' + p + '" fill="' + (TL[o.tint[i]] || o.tint[i]) + '" opacity="' + (clamp(o.tk == null ? 1 : o.tk[i]) * (0.82 + 0.08 * Math.sin(t * 5))).toFixed(2) + '"/>';
    if (o.tint && o.tint[i]) c += '<path d="' + p + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
    if (xr < 0.5 && !o.back) [0.1, 0.42, 0.72].forEach(function (k) { if (e[i] > 0.8) c += '<path d="M' + f(-w * 0.34) + ' ' + f(-L_ * k) + ' q' + f(w * 0.34) + ' 5 ' + f(w * 0.68) + ' 0" stroke="' + INK + '" stroke-width="1.5" fill="none" opacity=".45"/>'; });
    if (xr < 0.5 && o.back) c += '<path d="M' + f(-w * 0.26) + ' ' + f(-L_ + 32) + ' C' + f(-w * 0.3) + ' ' + f(-L_ + 3) + ' ' + f(w * 0.3) + ' ' + f(-L_ + 3) + ' ' + f(w * 0.26) + ' ' + f(-L_ + 32) + ' Q0 ' + f(-L_ + 40) + ' ' + f(-w * 0.26) + ' ' + f(-L_ + 32) + ' Z" fill="' + NAILC + '" stroke="' + INK + '" stroke-width="1.5"/>';
    if (o.bones && e[i] > 0.6) c += op(o.bones, bone(-6, -L_ * 0.42, w * 0.46) + bone(-L_ * 0.46, -L_ * 0.7, w * 0.4) + bone(-L_ * 0.74, -L_ + 10, w * 0.35));
    g += G(q[0], q[1], 1, c, a[i]);
  });
  g += '<path d="' + HPALM + '" fill="' + sk + '" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><path d="' + HPALM + '" fill="url(#hatch)" opacity=".18"/>';
  g += '<path d="M70 -118 L87 -113 L104 -100 L112 -80 L102 -42 L74 -8 L62.5 5 L61 20 L-56 20 L-55 -10 L40 -14 Z" fill="' + sk + '"/>';
  if (xr < 0.5 && !o.back) g += '<path d="M-88 -142 C-44 -118 18 -130 40 -186 M80 -150 C34 -146 -26 -116 -70 -84 M66 -152 C16 -138 4 -70 18 -12" stroke="#b97f63" stroke-width="3" fill="none" stroke-linecap="round" opacity=".75"/>';
  if (xr < 0.5 && o.back) HF.forEach(function (q) { g += '<path d="M' + f(q[0] * 0.4) + ' -34 Q' + f(q[0] * 0.75) + ' -110 ' + q[0] + ' ' + (q[1] + 26) + '" stroke="#dba585" stroke-width="3" fill="none" opacity=".7"/><path d="M' + (q[0] - 13) + ' ' + (q[1] + 12) + ' q13 -11 26 0" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".45"/>'; });
  if (o.bones) { var bb = ""; HF.forEach(function (q, i) { var b = mcB(i), dx = q[0] - b[0], dy = q[1] + 12 - b[1]; bb += G(b[0], b[1], 1, bone(0, -Math.hypot(dx, dy), 21), Math.atan2(dx, -dy) * 180 / Math.PI); }); bb += G(46, -30, 1, bone(0, -82, 24), 46) + G(108, -90, 1, bone(0, -44, 21), 38) + G(138, -126, 1, bone(0, -34, 18), 32); for (i = 0; i < 7; i++) bb += circle(-34 + (i % 4) * 22 + (i > 3 ? 12 : 0), -32 + (i > 3 ? 22 : 0), 11.5, BONE, false, 1.6); g += op(o.bones, bb); }
  if (o.tend) { var m = "", fl = o.flex || 0; HF.forEach(function (q, i) { var r = a[i] * Math.PI / 180, l = q[2] * lerp(0.42, 1, e[i]) * 0.8, ox = (i - 1.5) * 9; m += tendon([[2 + ox * 0.6, 100], [ox, 30], [ox, -10], [lerp(ox, q[0], 0.55), -96], [q[0], q[1]], [q[0] + Math.sin(r) * l, q[1] - Math.cos(r) * l]], 9, TEND, fl * 16, (o.tg || 0)); }); m += muscle([[46, 462], [38, 370], [24, 260], [8, 160], [2, 82]], 88, MUS, MUSD, fl, t) + muscle([[-46, 440], [-42, 350], [-30, 250], [-16, 150]], 46, "#d07a62", MUSD, 1 - fl, t); g += op(o.tend, m); }
  var inter = function (list, ks, gl, col, cd) { list.forEach(function (c, j) { var k = ks[j]; if (!(k > 0)) return; var big = c[0] === 3 && c[1] === 1, P = interP(c, big), pw = gl && gl[j] || 0; if (pw > 0) g += '<path d="' + smooth(P) + '" stroke="' + col + '" stroke-width="' + (big ? 54 : 34) + '" stroke-linecap="round" fill="none" opacity="' + f(0.35 * pw * (0.7 + 0.3 * Math.sin(t * 7))) + '"/>'; g += op(k, muscle(P, big ? 38 : 19, col, cd, pw, t)); }); };
  if (o.D) inter(DOR, o.D, o.dg, CG, "#4f6626"); if (o.P) inter(PAL, o.P, o.pg, RD, "#8a3123");
  if (o.nerve) { var n = "", dr = function (P) { n += '<path d="' + smooth(P) + '" stroke="' + INK + '" stroke-width="10" fill="none" stroke-linecap="round"/><path d="' + smooth(P) + '" stroke="' + NRV + '" stroke-width="7" fill="none" stroke-linecap="round"/>'; }; var pk = [HF[0][0] + Math.sin(a[0] * Math.PI / 180) * 90, HF[0][1] - Math.cos(a[0] * Math.PI / 180) * 90]; dr(UN2); dr(UN1.concat([pk])); dr(UN);
    if (o.pulse) [UN.concat(UN2.slice(1)), UN.concat(UN1.slice(1), [pk])].forEach(function (P, j) { for (var k = 0; k < 3; k++) { var q = along(P, (t * 0.55 + k / 3 + j * 0.15) % 1); n += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="24" fill="url(#glowO)" opacity="' + f(o.pulse) + '"/>' + circle(q[0], q[1], 6, "#fff3c8", false, 1.4); } });
    g += op(o.nerve, n); }
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (o.rot ? ' rotate(' + f(o.rot) + ')' : "") + ' scale(' + f(s * 100) / 100 * (o.mir ? -1 : 1) + ' ' + f(s * 100) / 100 + ')">' + g + '</g>';
}
function glowBg(x, y, r) { return paper() + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#glowW)"/>'; }
function curv(x1, y1, x2, y2, b, col, k) { if (k <= 0) return ""; var mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - b, ex = lerp(x1, x2, k), an = Math.atan2(y2 - my, x2 - mx); return op(k, '<path d="M' + f(x1) + ' ' + f(y1) + ' Q' + f(mx) + ' ' + f(my) + ' ' + f(x2) + ' ' + f(y2) + '" stroke="' + col + '" stroke-width="9" fill="none" stroke-linecap="round"/>' + G(x2, y2, 1, '<path d="M16 0 L-14 -17 L-14 17 Z" fill="' + col + '"/>', an * 180 / Math.PI)); }
function lock(x, y, k, t) { return pbub(x, y, k, G(0, 0, 1, '<path d="M-17 -6 V-24 A17 17 0 0 1 17 -24 V-6" stroke="' + INK + '" stroke-width="9" fill="none"/>' + R(-27, -8, 54, 42, NRV, 2.6, 8) + circle(0, 10, 6, INK, false, 0) + line(0, 12, 0, 24, INK, 5), Math.sin(t * 6) * 3)); }

// ══ راجل جديد من قدام: شعر بني مموّج ودقن خفيفة وهودي خردلي، وإيده اليمين مرفوعة ══
function guy(t, o) {
  var hx = 420, hy = 420 + 4 * Math.sin(t * 2), g = "", tl = o.tilt || 0, lk = o.look == null ? -1 : o.look, bl = (t % 3.1) < 0.12 ? 0.1 : 1, HR = "#6b4226";
  g += shape("M250 1100 C246 900 250 740 292 690 C330 650 380 640 420 640 C470 640 530 652 566 690 C606 740 612 900 614 1100 Z", HOOD, true, 3) + shape("M352 648 C370 700 470 700 490 648 C470 622 372 622 352 648 Z", HOODD, false, 2.6) + '<path d="M388 690 V770 M454 690 V760" stroke="#f3ead2" stroke-width="5" stroke-linecap="round"/><path d="M330 930 C380 910 470 910 520 930 L540 1060 H312 Z" fill="none" stroke="' + INK + '" stroke-width="2.2" opacity=".6"/>';
  g += shape("M388 520 L386 650 C400 672 440 672 456 650 L454 520 Z", "#e6b495", false, 2.6);
  var h = E(-98, 8, 15, 24, SKINB, 2.6) + E(98, 8, 15, 24, SKINB, 2.6) + shape("M-94 -30 C-98 40 -84 92 -48 118 C-20 136 20 136 48 118 C84 92 98 40 94 -30 C90 -100 -90 -100 -94 -30 Z", SKINB, false, 3);
  h += '<path d="M-91 22 C-88 84 -66 112 -44 122 C-16 138 16 138 44 122 C66 112 88 84 91 22 C82 54 66 66 46 62 C24 54 -24 54 -46 62 C-66 66 -82 54 -91 22 Z" fill="' + HR + '" opacity=".38"/>';
  h += shape("M-100 -14 C-118 -84 -92 -128 -50 -134 C-34 -156 14 -158 34 -142 C78 -146 112 -104 100 -14 C94 -40 88 -52 78 -62 C60 -54 44 -60 34 -74 C18 -56 -10 -56 -24 -72 C-40 -54 -66 -52 -80 -62 C-90 -50 -96 -36 -100 -14 Z", HR, true, 3);
  [-38, 38].forEach(function (x, j) { h += E(x, 2, 19, 15 * bl, "#fff", 2.4) + (bl > 0.5 ? circle(x + lk * 8, 5, 8, INK, false, 0) + circle(x + lk * 8 - 2, 2, 2.6, "#fff", false, 0) : ""); var br = o.conf ? (j ? -10 : 5) : -4; h += '<path d="M' + (x - 22) + ' ' + f(-26 + br) + ' Q' + x + ' ' + f(-37 + br) + ' ' + (x + 22) + ' ' + f(-26 + br + (o.conf ? (j ? 2 : -4) : 0)) + '" stroke="' + HR + '" stroke-width="8" fill="none" stroke-linecap="round"/>'; });
  h += '<path d="M-2 10 C-8 28 -14 36 -8 42 Q2 46 10 40" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  h += o.conf ? '<path d="M-24 80 q10 -10 20 0 t20 0 t14 -4" stroke="' + INK + '" stroke-width="4" fill="none" stroke-linecap="round"/>' : shape("M-28 70 Q0 80 28 70 Q20 " + f(96 + 4 * Math.sin(t * 8)) + " 0 " + f(98 + 4 * Math.sin(t * 8)) + " Q-20 96 -28 70 Z", "#8c3b35", false, 2.4);
  if (o.conf) h += dropS(82, -60 + ((t * 30) % 24), 0.45, "#a9d2e6");
  g += G(hx, hy, 1, h, tl);
  g += '<path d="M306 740 L156 900" stroke="' + INK + '" stroke-width="112" stroke-linecap="round"/><path d="M306 740 L156 900" stroke="' + HOOD + '" stroke-width="106" stroke-linecap="round"/><path d="M306 740 L156 900" stroke="url(#hatch)" stroke-width="106" stroke-linecap="round" opacity=".5"/>';
  return g + ph(150, 560, 0.74, Object.assign({ t: t, sleeve: 1 }, o.h));
}
function homeBg(t) { return wall(t) + windowW(440, 150, t); }

// ══ راس من الجنب (الوش ناحية الشمال) والمخ من جوه، ومنطقة الحركة قدام الشق الأوسط ══
var HEADP = "M-66 340 C-66 296 -68 266 -80 242 C-112 250 -148 246 -160 222 C-168 204 -158 194 -164 182 C-174 176 -174 166 -164 161 C-176 154 -176 143 -163 137 C-160 127 -160 121 -166 115 C-192 113 -206 104 -199 90 C-186 62 -170 40 -167 14 C-173 -4 -177 -16 -175 -34 C-177 -130 -110 -216 6 -218 C130 -218 202 -130 198 -20 C196 60 162 100 148 150 C140 200 150 280 176 340 Z";
var BRAINP = "M-138 -30 C-142 -120 -72 -186 10 -186 C112 -186 168 -116 166 -34 C164 20 132 46 92 52 C60 60 22 42 -10 52 C-50 66 -84 52 -92 28 C-120 22 -138 0 -138 -30 Z", MOTP = "M-14 -186 C-22 -140 -8 -120 -26 -84 C-40 -54 -40 -34 -62 -6 L-30 2 C-10 -28 -10 -46 4 -78 C20 -116 8 -140 18 -186 Z";
var GYR = ["M-126 -60 C-100 -80 -90 -50 -70 -72 C-60 -90 -76 -110 -54 -130", "M-128 -14 C-104 -30 -96 -6 -74 -22 C-60 -34 -72 -46 -60 -58", "M-86 22 C-50 6 -10 24 30 2 C60 -14 90 4 124 -12", "M40 -176 C34 -140 56 -128 44 -96 C34 -66 46 -50 30 -26", "M74 -160 C64 -130 92 -120 80 -92 C70 -66 96 -58 86 -34", "M112 -128 C104 -104 130 -98 122 -72 C114 -52 140 -44 134 -22", "M-60 40 C-30 26 0 42 40 24", "M-96 -120 C-84 -108 -92 -96 -104 -92"];
function headIn(x, y, s, t, o) {
  o = o || {}; var g = shape(HEADP, "#f6e0cd", false, 3) + '<path d="' + HEADP + '" fill="url(#hatch)" opacity=".2"/>';
  g += '<path d="M-170 -36 C-178 -140 -100 -232 10 -230 C140 -228 214 -130 202 -10 C198 40 176 80 160 104 C164 60 176 10 170 -40 C160 -140 100 -204 10 -204 C-80 -204 -140 -140 -150 -60 Z" fill="#4a3226" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  g += '<path d="M-150 26 q16 -14 30 0 M-154 10 q18 -14 36 -2" stroke="' + INK + '" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M-162 161 L-128 164" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
  g += tube([[34, 40], [44, 110], [58, 200], [70, 330]], 26, "#f0c9b6") + shape("M60 44 C100 30 152 46 148 76 C142 108 84 110 64 88 C54 74 52 54 60 44 Z", "#dc9f8f", true, 2.4) + '<path d="M70 62 q36 -8 72 6 M68 76 q36 -6 72 6 M76 90 q30 -4 56 2" stroke="' + BRND + '" stroke-width="2.2" fill="none"/>';
  g += shape(BRAINP, BRN, false, 3) + clipD(BRAINP, GYR.map(function (d) { return '<path d="' + d + '" stroke="' + BRND + '" stroke-width="4" fill="none" stroke-linecap="round"/>'; }).join("") + (o.mot ? op(o.mot, '<path d="' + MOTP + '" fill="' + CO + '" stroke="' + INK + '" stroke-width="2.4"/><path d="' + MOTP + '" fill="#ffe2a8" opacity="' + f(0.25 + 0.25 * Math.sin(t * 6)) + '"/>') : ""));
  if (o.sig) { var P = [[-12, -84], [10, -20], [34, 40], [44, 110], [58, 200], [70, 330]]; g += op(o.sig, '<path d="' + smooth(P) + '" stroke="' + NRVD + '" stroke-width="9" fill="none"/><path d="' + smooth(P) + '" stroke="' + NRV + '" stroke-width="6" fill="none"/>'); for (var i = 0; i < 4; i++) { var q = along(P, (t * 0.6 + i / 4) % 1); g += op(o.sig, '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="24" fill="url(#glowO)"/>' + circle(q[0], q[1], 7, "#fff3c8", false, 1.6)); } }
  return G(x, y, s, g);
}
// زرار/مفتاح كهربا
function tog(x, y, on, col, name, st, k) { k = pop(k); return k <= 0 ? "" : G(x, y, k, card(-135, -78, 270, 156) + T(name, 0, -36, 32, INK, 900) + R(-52, -14, 104, 50, on > 0.5 ? col : "#d9d2c2", 2.6, 25) + circle(lerp(-27, 27, on), 11, 20, "#fff", false, 2.6) + T(st, 0, 66, 23, col, 800)); }
// إيد ماسكة حاجة: ٤ صوابع بتقفل مع بعض
function grip(x, y, s, obj, k, t) {
  var g = "", sq = 5 * Math.sin(t * 5); if (obj === 0) g += shape("M-62 -100 L62 -100 L50 104 H-50 Z", "#f8f2e4", true, 2.8) + '<path d="M-58 -30 L58 -30 L53 40 H-53 Z" fill="' + CB + '" stroke="' + INK + '" stroke-width="2.2"/>' + E(0, -100, 62, 14, "#7a4a2a", 2.6) + [0, 1].map(function (i) { return '<path d="M' + (-18 + i * 36) + ' -120 q10 -12 0 -24 t0 -22" stroke="' + GREY + '" stroke-width="4" fill="none" stroke-linecap="round" opacity="' + f(0.4 + 0.4 * Math.sin(t * 3 + i * 2)) + '"/>'; }).join("");
  if (obj === 1) g += R(-58, -112, 116, 226, "#2f343c", 2.8, 16) + R(-50, -96, 100, 194, "#bcd3de", 1.6, 6) + R(-42, -84 + (t * 30) % 40, 60, 14, "#fff", 0, 7) + R(-10, -40 + (t * 30) % 40, 50, 14, CG, 0, 7);
  if (obj === 2) g += R(-190, -120, 130, 240, WOODC, 2.8, 4) + R(-96, -40, 26, 80, "#b9bcc0", 2.4, 6) + R(-84, -14 , 170, 28, "#d9dce0", 2.6, 14);
  var ex = lerp(150, 0, k), h = shape("M40 -70 C80 -84 130 -76 240 -62 L240 66 C130 82 80 84 40 70 Z", SKINB, true, 2.8) + shape("M150 -84 L262 -70 L262 76 L150 86 C140 30 140 -30 150 -84 Z", HOOD, true, 2.8);
  if (obj !== 2) [0, 1, 2, 3].forEach(function (i) { h += '<g transform="translate(' + f(-sq * k) + ' 0)">' + R(-36 - [4, 12, 10, -4][i], -72 + i * 36, 112, 34, SKINB, 2.6, 17) + R(-32 - [4, 12, 10, -4][i], -64 + i * 36, 18, 18, NAILC, 1.4, 8) + '</g>'; });
  else [0, 1, 2, 3].forEach(function (i) { h += '<g transform="translate(0 ' + f(sq * k) + ')">' + R(-40 + i * 27, -36 - [0, 6, 6, 0][i], 26, 84, SKINB, 2.6, 13) + '</g>'; });
  return G(x, y, s, g + '<g transform="translate(' + f(ex) + ' 0)">' + h + '</g>');
}
function cmt(x, y, k, txt, col, t) { k = pop(k); return k <= 0 ? "" : G(x, y + 4 * Math.sin(t * 3 + x), k, card(-215, -52, 430, 104) + circle(165, 0, 32, col, false, 2.6) + circle(165, -8, 11, "#fff", false, 0) + '<path d="M145 20 Q165 -2 185 20" fill="#fff"/>' + T(txt, -28, 11, 30, INK, 800)); }

// ══════════════ المشاهد ══════════════
shot(0, camPush(320, 540, 0.98, 1.1), function (u, d, t) {
  var k = S(u, 0.5, 1.4) * (0.7 + 0.3 * Math.sin(u * 5)), j = S(u, 1.7, 2.2), a = wob(mixP(ALLJ, [-9, -7, -5, 17], k), t, 0.6 + 3.2 * j), X = 290, Y = 830, s = 1.55;
  return glowBg(320, 450, 430) + ph(X, Y, s, { t: t, a: a, sleeve: 1, tint: [0, 0, CB, CB] }) + curv(330, 195, 235, 215, 26, CB, hump(u, 0.6, 0.9, 1.7, 2)) + curv(395, 205, 500, 260, 26, CB, hump(u, 0.6, 0.9, 1.7, 2)) + qMark(545, 520, (u - 2.4) / 0.4, t, 1);
});
shot(1, camPush(320, 560, 1, 1.06), function (u, d, t) {
  var k = S(u, 0.1, 0.8);
  return homeBg(t) + guy(t, { tilt: -4 + 2 * Math.sin(t * 2), h: { a: wob(mixP(ALLJ, NEUT, k), t, 0.8), e: [0, 1, 2, 3].map(function (i) { return S(u, 0.1 + i * 0.12, 0.6 + i * 0.12); }) } }) + sparkle(150, 330, t, hump(u, 0.8, 1.1, 2.2, 2.6), 6, 175) + bubble("جرّب معايا", 230, 215, (u - 1.15) / 0.4, 34, 60);
});
var PX = 295, PY = 800, PS = 1.38;
function pairT(k1, k2) { return { tint: [CO, CO, CB, CB], tk: [k2, k2, k1, k1] }; }
function LT(i, a, r, cx, cy, tx, col, k, sz) { var q = tipP(PX, PY, PS, i, a, r); return LB(q[0], q[1], cx, cy, tx, col, k, sz || 27); }
shot(2, camPush(320, 530, 1, 1.06), function (u, d, t) {
  var k = S(u, 0.15, 0.95), a = mixP(NEUT, [-13, -8, 10, 9], k);
  return glowBg(320, 450, 420) + ph(PX, PY, PS, Object.assign({ t: t, a: wob(a, t, 0.5), sleeve: 1 }, pairT(S(u, 0, 0.4), 0))) + LT(3, a[3], 0.6, 525, 330, "السبابة", CB, S(u, 0.1, 0.6)) + LT(2, a[2], 0.85, 215, 190, "الوسطى", CB, S(u, 0.4, 0.9)) + sparkle(tipP(PX, PY, PS, 3, 9.5, 1)[0] - 20, 280, t, hump(u, 0.9, 1.1, 1.6, 2), 5, 90);
});
shot(3, camMove([320, 530, 1.03], [320, 510, 1.06]), function (u, d, t) {
  var k = S(u, 0.2, 1.0), a = mixP([-13, -8, 10, 9], VEE, k), v = S(u, 2.2, 3.0), b = [PX - 1 * PS, PY - 214 * PS], l = tipP(PX, PY, PS, 1, -17, 1.18), r = tipP(PX, PY, PS, 2, 11, 1.14), p = clamp(v * 2), q = clamp(v * 2 - 1);
  return glowBg(320, 450, 420) + ph(PX, PY, PS, Object.assign({ t: t, a: wob(a, t, 0.4), sleeve: 1 }, pairT(1, S(u, 0, 0.4)))) + op(1 - S(u, 1.9, 2.2), LT(0, a[0], 0.6, 95, 610, "الخنصر", CO, S(u, 0.5, 1)) + LT(1, a[1], 0.8, 110, 200, "البنصر", CO, S(u, 0.15, 0.6))) +
    (v > 0 ? '<path d="M' + f(l[0] + 34) + ' ' + f(l[1]) + ' L' + f(lerp(l[0] + 34, b[0], p)) + ' ' + f(lerp(l[1], b[1], p)) + (q > 0 ? ' L' + f(lerp(b[0], r[0] - 34, q)) + ' ' + f(lerp(b[1], r[1], q)) : "") + '" stroke="' + INK + '" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M' + f(l[0] + 34) + ' ' + f(l[1]) + ' L' + f(lerp(l[0] + 34, b[0], p)) + ' ' + f(lerp(l[1], b[1], p)) + (q > 0 ? ' L' + f(lerp(b[0], r[0] - 34, q)) + ' ' + f(lerp(b[1], r[1], q)) : "") + '" stroke="' + NRV + '" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' : "") + pbub(545, 560, (u - 2.9) / 0.4, circle(0, 0, 62, "#f8f2e4", false, 3) + T("٧", 0, 34, 96, ORANGE, 900));
});
shot(4, camPush(320, 530, 1.02, 1.08), function (u, d, t) {
  var k = S(u, 0.6, 1.7), a = mixP(VEE, SPL, k), st = S(u, 3.4, 3.8), m = tipP(PX, PY, PS, 2, a[2], 1.1), x = tipP(PX, PY, PS, 3, a[3], 1.12), lk = tipP(PX, PY, PS, 0, a[0], 0.45);
  return glowBg(320, 450, 420) + ph(PX, PY, PS, Object.assign({ t: t, a: wob(a, t, 0.5 + 0.7 * k), sleeve: 1 }, pairT(1, 0.35 + 0.65 * st))) + curv(m[0] + 40, m[1] - 8, m[0] - 62, m[1] + 4, 22, CB, S(u, 2.0, 2.4)) + curv(x[0] - 50, x[1] - 14, x[0] + 48, x[1] + 34, 22, CB, S(u, 2.2, 2.6)) + lock(lk[0] + 32, lk[1] + 10, (u - 3.5) / 0.4, t) + tag("لسه لازقين", 150, 640, (u - 4.1) / 0.4, ORANGE, 30) + tag("افصلهم", 530, 470, (u - 0.8) / 0.4, CB, 32);
});
shot(5, camPush(320, 540, 1, 1.08), function (u, d, t) {
  return homeBg(t) + guy(t, { conf: 1, tilt: 6 + 3 * Math.sin(t * 2.4), h: { a: wob([-10, -4, 0, 15], t, 5.5), tint: [CO, CO, CB, CB] } }) + shake(150, 330, 1, t) + tag("بسهولة؟", 140, 180, hump(u, 0.7, 1, 1.45, 1.6) > 0 ? (u - 0.7) / 0.4 : 0, CG, 32) + (u > 1.6 ? tag("اتلخبطت!", 140, 180, (u - 1.6) / 0.35, ORANGE, 32) : "");
});
shot(6, camPush(320, 540, 1, 1.07), function (u, d, t) {
  var g = paper() + headIn(420, 400, 0.98, t, { mot: 0 }) + ph(150, 880, 0.82, { t: t, a: wob([-9, -7, -2, 17], t, 2.5), sleeve: 1, sleeveY: -20 });
  for (var i = 0; i < 6; i++) { var p = (t * 0.6 + i / 6) % 1, q = along([[190, 560], [185, 430], [260, 290], [400, 330]], p); g += op(Math.sin(p * 3.14), circle(q[0], q[1], 9, i % 2 ? CB : CO, false, 1.8)); }
  for (i = 0; i < 3; i++) g += G(420, 330, 1, '<path d="M0 0 a14 14 0 0 1 28 0 a28 28 0 0 1 -56 0 a42 42 0 0 1 84 0 a52 52 0 0 1 -60 52" stroke="' + INK + '" stroke-width="7" fill="none" stroke-linecap="round" opacity="' + f(0.33 * S(u, 0.8, 1.4)) + '"/>', t * 200);
  return g + qMark(130, 260, (u - 0.1) / 0.4, t, 1);
});
// ══ الرسمة المشتركة: الدراع والكف من جوه ══
var QX = 312, QY = 525, QS = 1.03;
function inArm(t, o) { return paper() + ph(QX, QY, QS, Object.assign({ t: t, xr: 1 }, o)); }
shot(7, function (u, d) { var k = S(u, 2.4, 3.5); return [320, lerp(400, 760, k), lerp(1.25, 1.3, k)]; }, function (u, d, t) {
  var fl = 0.5 + 0.5 * Math.sin(t * 4), e = [0, 1, 2, 3].map(function (i) { return 1 - 0.75 * clamp(0.5 + 0.55 * Math.sin(t * 4 - i * 0.25)); });
  return inArm(t, { e: e, xr: 1, tend: S(u, 2.3, 3.0), flex: fl }) + op(1 - S(u, 2.9, 3.3), crossMark(545, 260, 0.9, (u - 2.0) / 0.4)) + LB(340, 790, 485, 690, "العضلات", ORANGE, S(u, 3.1, 3.6), 27) + LB(262, 860, 160, 965, "دراعك", CB, S(u, 3.4, 3.9), 27);
});
function doll(x, y, s, t) {   // عروسة خيوط بنت: فستان أزرق وضفاير
  var a = Math.sin(t * 4) * 16, b = Math.sin(t * 4 + 2) * 16, g = G(0, -170, 1, R(-80, -7, 160, 14, WOODD, 2.4, 6) + R(-7, -30, 14, 60, WOODD, 2.4, 6), Math.sin(t * 4) * 6);
  [[-76, -165, -66, 4 + a], [76, -165, 66, 4 + b], [-20, -165, -24, 96 + b], [20, -165, 24, 96 + a], [0, -145, 0, -88]].forEach(function (q) { g += line(q[0], q[1], q[2], q[3], INK, 1.8); });
  g += tube([[-14, 60], [-24, 96 + b], [-20, 130 + b * 0.5]], 11, "#e7c08c") + tube([[14, 60], [24, 96 + a], [20, 130 + a * 0.5]], 11, "#e7c08c") + E(-26, 136 + b * 0.5, 15, 8, RD, 2) + E(26, 136 + a * 0.5, 15, 8, RD, 2);
  g += tube([[-20, -14], [-46, 2 + a * 0.4], [-66, 6 + a]], 10, "#e7c08c") + tube([[20, -14], [46, 2 + b * 0.4], [66, 6 + b]], 10, "#e7c08c") + shape("M-20 -26 H20 L46 72 Q0 88 -46 72 Z", CB, true, 2.4) + circle(-10, 20, 5, "#fff", false, 0) + circle(14, 44, 5, "#fff", false, 0) + circle(-20, 56, 5, "#fff", false, 0);
  g += tube([[-26, -58], [-44, -36], [-40 + a * 0.3, -10]], 11, "#8a4f22") + tube([[26, -58], [44, -36], [40 + a * 0.3, -10]], 11, "#8a4f22") + circle(0, -56, 31, "#f0cfa4", false, 2.4) + shape("M-33 -56 C-34 -98 34 -98 33 -56 C20 -76 -20 -76 -33 -56 Z", "#8a4f22", false, 2.2) + circle(-11, -52, 3.6, INK, false, 0) + circle(11, -52, 3.6, INK, false, 0) + '<path d="M-9 -40 q9 8 18 0" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' + circle(-19, -43, 5, "#e59a80", false, 0) + circle(19, -43, 5, "#e59a80", false, 0);
  return G(x, y, s, g);
}
shot(8, camPush(320, 530, 1, 1.03), function (u, d, t) {
  var m = S(u, 1.9, 2.5), fl = 0.5 + 0.5 * Math.sin(t * 4), e = [0, 1, 2, 3].map(function (i) { return 1 - 0.6 * clamp(0.5 + 0.55 * Math.sin(t * 4 - i * 0.7)); });
  return paper() + ph(lerp(QX, 170, m), lerp(QY, 540, m), lerp(QS, 0.92, m), { t: t, xr: 1, e: e, tend: 1, flex: fl, tg: hump(u, 0.7, 1.1, 1.8, 2.2) }) + LB(300, 430, 530, 480, "أوتار", CB, hump(u, 1.1, 1.5, 1.9, 2.1), 30) + (m > 0 ? G(lerp(780, 470, m), 560, 1, card(-145, -300, 290, 540, "#e6efe9") + doll(0, 10, 1.45, t)) : "");
});
var KX = 300, KY = 850, KS = 1.72;   // الكف مكبّر
function inPalm(t, o) { return paper() + ph(KX, KY, KS, Object.assign({ t: t, xr: 1, bones: 1 }, o)); }
shot(9, camMove([320, 540, 0.9], [325, 610, 1.18]), function (u, d, t) {
  var w = 0.5 + 0.5 * Math.sin(t * 3.4), ks = function (n, o) { return Array.apply(0, Array(n)).map(function (_, i) { return S(u, 1.7 + o + i * 0.22, 2.0 + o + i * 0.22); }); };
  return inPalm(t, { a: mixP(ALLJ, [-19, -7, 3, 17], w), D: ks(4, 0), P: ks(3, 0.5), dg: [w, w, w, w], pg: [1 - w, 1 - w, 1 - w] }) + LB(KX + 8 * KS, KY - 120 * KS, 172, 880, "عضم الكف", CB, S(u, 3.1, 3.7), 27);
});
shot(10, camPush(320, 560, 0.94, 0.99), function (u, d, t) {
  var c = S(u, 1.35, 1.75), o = clamp(u / 0.9) * (1 - c), sp = lerp(0.5 + 0.5 * Math.sin(Math.min(u, 1.2) * 3 - 1.2), 0.0, c) , g = inPalm(t, { a: mixP(ALLJ, [-21, -8, 3, 19], sp), D: [0, 1, 2, 3].map(function (i) { return S(u, 0, 0.2) * (1 - 0.7 * c); }), P: [0, 1, 2].map(function () { return 0.12 + 0.88 * c; }), dg: [o, o, o, o], pg: [c, c, c] });
  if (c < 0.5) DOR.forEach(function (q, i) { var p = interMid(KX, KY, KS, q, i === 0); g += G(p[0], p[1], 1.5, callout(["١", "٢", "٣", "٤"][i], 0, 0, (u - 0.1 - i * 0.18) / 0.3)); });
  else PAL.forEach(function (q, i) { var p = interMid(KX, KY, KS, q); g += G(p[0], p[1], 1.5, callout(["١", "٢", "٣"][i], 0, 0, (u - 1.6 - i * 0.18) / 0.3)); });
  return g + (c < 0.5 ? tag("٤ بتفتح", 320, 945, (u - 0.2) / 0.35, "#5c7a26", 38) : tag("٣ بتضم", 320, 945, (u - 1.55) / 0.35, RD, 38));
});
shot(11, camMove([320, 550, 0.92], [320, 560, 0.98]), function (u, d, t) {
  var k = S(u, 1.2, 2.1), h = S(u, 3.0, 3.5), a = mixP(VEE, SPL, k), p1 = interMid(KX, KY, KS, DOR[0], 1), p2 = interMid(KX, KY, KS, PAL[2]), x = tipP(KX, KY, KS, 3, a[3], 0.6), q = tipP(KX, KY, KS, 0, a[0], 0.55);
  return inPalm(t, { a: wob(a, t, 0.4), tint: [CO, CO, CB, CB], D: [1, 0.3, 0.3, 0.3 + 0.7 * h], P: [0.3, 0.3, 0.3 + 0.7 * h], dg: [k, 0, 0, h], pg: [0, 0, h] }) + curv(x[0] + 45, x[1] - 60, x[0] + 135, x[1] + 10, 24, "#5c7a26", S(u, 1.6, 2)) + LB(p1[0], p1[1], 498, 840, "بتشد السبابة", "#5c7a26", S(u, 1.5, 2.1), 24) + LB(p2[0], p2[1], 118, 900, "ماسكينهم", RD, S(u, 3.3, 3.9), 27) + lock(q[0] + 30, q[1], (u - 3.6) / 0.4, t);
});
shot(12, camMove([300, 700, 1.25], [320, 560, 1.0]), function (u, d, t) {
  return inArm(t, { a: wob(SPL, t, 0.8), bones: 0.5, D: [0.6, 0.6, 0.6, 0.6], P: [0.6, 0.6, 0.6], nerve: S(u, 0, 0.6), pulse: S(u, 0.4, 0.9) }) + LB(QX - 60 * QS, QY + 230 * QS, 118, 640, "العصب الزندي", NRVD, S(u, 2.3, 2.9), 25);
});
shot(13, camPush(320, 560, 1, 1.06), function (u, d, t) {
  var hit = 1.35, y = u < hit ? lerp(-60, 0, Math.pow(clamp(u / hit), 3)) : -16 * Math.abs(Math.sin((u - hit) * 9)) * Math.exp(-(u - hit) * 4), z = S(u, hit, hit + 0.1), X = 370, Y = 455, s = 0.86, eb = [X - 30, Y + 400], g = wall(t), j = z * 4 * Math.sin(t * 40);
  g += R(-60, 872, 760, 34, WOODC, 3, 4) + R(60, 906, 34, 240, WOODD, 2.6) + R(560, 906, 34, 240, WOODD, 2.6);
  var ad = "M" + (X + 6) + " " + (Y + 338) + " L-70 540", arm = '<path d="' + ad + '" stroke="' + INK + '" stroke-width="152" stroke-linecap="round"/><path d="' + ad + '" stroke="' + HOOD + '" stroke-width="146" stroke-linecap="round"/><path d="' + ad + '" stroke="url(#hatch)" stroke-width="146" stroke-linecap="round" opacity=".5"/>';
  g += '<g transform="translate(' + f(j) + ' ' + f(y) + ')">' + G(X, Y, 1, "") + clipD("M-100 -400 H900 V" + (Y + 345) + " H-100 Z", ph(X, Y, s, { t: t, xr: 0.4, a: wob(NEUT, t, 1 + 3 * z), nerve: 1, tint: [NRV, NRV, 0, 0], tk: [z, z, 0, 0] })) + arm + '<path d="M' + (X - 70) + ' ' + (Y + 262) + ' Q' + X + ' ' + (Y + 282) + ' ' + (X + 76) + ' ' + (Y + 326) + '" stroke="' + HOODD + '" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M' + (X - 55) + ' ' + (Y + 268) + ' Q' + (X - 62) + ' ' + (Y + 340) + ' ' + (X - 22) + ' ' + (Y + 396) + '" stroke="' + NRV + '" stroke-width="8" fill="none" stroke-dasharray="13 10" stroke-linecap="round"/>';
  if (z > 0) for (var i = 0; i < 3; i++) { var q = along(UN.concat(UN1.slice(1), [[-88, -270]]), clamp(((u - hit) * 1.3 + i / 3) % 1)); g += '<circle cx="' + f(X + q[0] * s) + '" cy="' + f(Y + q[1] * s) + '" r="40" fill="url(#glowO)"/>' + star(X + q[0] * s, Y + q[1] * s, 15, "#fff3c8", t * 5); }
  g += '</g>';
  if (z > 0) for (i = 0; i < 7; i++) { var a = 3.3 + i * 0.4, r = 60 + 16 * Math.sin(t * 20 + i); g += line(eb[0] + 30 + Math.cos(a) * r, eb[1] + 6 + Math.sin(a) * r * 0.8, eb[0] + 30 + Math.cos(a) * (r + 40), eb[1] + 6 + Math.sin(a) * (r + 40) * 0.8, ORANGE, 7); }
  return g + G(130, 330, pop((u - hit) / 0.3), star(0, 0, 118, NRV, 0.2) + T("آه!", 0, 18, 50, INK, 900));
});
shot(14, camMove([320, 800, 1.5], [320, 520, 1.12]), function (u, d, t) {
  var m = S(u, 1.9, 2.6);
  return paper() + '<circle cx="320" cy="430" r="380" fill="url(#glowW)"/>' + headIn(325, 500, 1.22, t, { mot: m, sig: S(u, 0, 0.4) }) + LB(312, 400, 440, 185, "منطقة الحركة", ORANGE, S(u, 2.3, 2.9), 27);
});
// 15: من ورا: النص الشمال بيحرك الإيد اليمين
shot(15, camPush(320, 540, 1, 1.05), function (u, d, t) {
  var g = paper(), l = S(u, 1.9, 2.4), hx = 250, hy = 380;
  g += shape("M30 1110 C24 880 34 730 100 690 C150 664 210 660 250 660 C300 660 350 666 396 690 C452 730 466 880 470 1110 Z", HOOD, true, 3);
  g += '<path d="M400 760 L520 900" stroke="' + INK + '" stroke-width="112" stroke-linecap="round"/><path d="M400 760 L520 900" stroke="' + HOOD + '" stroke-width="106" stroke-linecap="round"/><path d="M400 760 L520 900" stroke="url(#hatch)" stroke-width="106" stroke-linecap="round" opacity=".5"/>';
  g += ph(520, 580, 0.72, { t: t, a: wob(SPL, t, 1), sleeve: 1, back: 1, mir: 1, tint: [CO, CO, CB, CB], tk: [0.6, 0.6, 1, 1] });
  g += shape("M212 500 L208 680 C224 700 276 700 292 680 L288 500 Z", "#e6b495", false, 2.6);
  g += E(hx - 122, hy + 10, 16, 28, SKINB, 2.6) + E(hx + 122, hy + 10, 16, 28, SKINB, 2.6) + shape("M130 380 C126 270 180 216 250 216 C320 216 374 270 370 380 C368 470 316 530 250 530 C184 530 132 470 130 380 Z", "#7d5238", true, 3);
  var hemi = "M0 -122 C-60 -128 -98 -80 -98 -14 C-98 50 -56 92 -6 88 C-2 40 -2 -60 0 -122 Z", gy = '<path d="M-20 -104 C-40 -80 -16 -64 -36 -40 C-54 -20 -22 0 -34 26 C-42 48 -18 56 -20 78 M-62 -94 C-80 -66 -52 -52 -70 -24 C-84 0 -56 14 -66 44" stroke="' + BRND + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  g += G(hx, hy - 6, 1.06, tube([[0, 70], [0, 130], [0, 200], [0, 262]], 24, "#f0c9b6") + shape(hemi, l > 0.05 ? "#f0a678" : BRN, false, 3) + gy + '<path d="' + hemi + '" fill="' + CO + '" opacity="' + f(l * (0.3 + 0.2 * Math.sin(t * 6))) + '"/><g transform="scale(-1 1)">' + shape(hemi, BRN, false, 3) + gy + '</g>');
  var P = [[178, 330], [214, 420], [240, 500], [262, 560], [268, 650], [330, 730], [440, 820], [510, 880], [520, 740], [520, 580], [505, 420]], k = S(u, 2.2, 3.2);
  g += op(k, '<path d="' + smooth(P) + '" stroke="' + NRVD + '" stroke-width="12" fill="none" stroke-linecap="round"/><path d="' + smooth(P) + '" stroke="' + NRV + '" stroke-width="8" fill="none" stroke-linecap="round"/>');
  for (var i = 0; i < 5; i++) { var q = along(P, (t * 0.4 + i / 5) % 1); g += op(k, '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="26" fill="url(#glowO)"/>' + circle(q[0], q[1], 8, "#fff3c8", false, 1.6)); }
  return g + tag("الشمال", 105, 185, (u - 2.8) / 0.4, ORANGE, 32) + tag("اليمين", 520, 215, (u - 0.7) / 0.4, CB, 32);
});
var FN = ["الخنصر", "البنصر", "الوسطى", "السبابة"], FC = ["#d9a441", CO, CB, CG];
shot(16, camPush(320, 540, 1, 1.04), function (u, d, t) {
  var g = paper(), b = S(u, 2.2, 2.8), i;
  if (b < 1) { var p = card(60, 230, 520, 520); for (i = 0; i < 4; i++) { var x = 195 + (i % 2) * 250, y = 365 + (i > 1 ? 230 : 0), pr = Math.max(0, Math.sin(t * 5 - i * 1.5)) * 8; p += circle(x, y + 10, 66, INK, false, 0) + circle(x, y + pr, 64, FC[i], true, 3) + E(x - 18, y - 28 + pr, 20, 9, "rgba(255,255,255,.45)", 0) + T(FN[i], x, y + 110, 30, INK, 900); } g += op(1 - b, p + crossMark(320, 490, 5.2, (u - 1.0) / 0.4)); }
  if (b > 0) { var q = clipD("M40 170 H600 V930 H40 Z", '<rect x="40" y="170" width="560" height="760" fill="' + BRN + '"/>' + G(330, 640, 3.1, GYR.map(function (z) { return '<path d="' + z + '" stroke="' + BRND + '" stroke-width="3" fill="none" stroke-linecap="round" opacity=".5"/>'; }).join("") + '<path d="' + MOTP + '" fill="#f3c9a8" stroke="' + INK + '" stroke-width="1.6"/>'));
    [[330, 285], [295, 395], [275, 505], [245, 615]].forEach(function (c, i) { var r = 112 + 8 * Math.sin(t * 4 + i * 1.4), kk = pop((u - 2.6 - i * 0.18) / 0.35); q += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + f(r * kk) + '" fill="' + FC[i] + '" opacity=".5" stroke="' + INK + '" stroke-width="2.6"/>'; });
    [[330, 285], [295, 395], [275, 505], [245, 615]].forEach(function (c, i) { q += LB(c[0] + 60, c[1], 510, c[1] + 10, FN[i], INK, S(u, 2.9 + i * 0.18, 3.3 + i * 0.18), 25); });
    g += op(b, q + '<rect x="40" y="170" width="560" height="760" fill="none" stroke="' + INK + '" stroke-width="3"/>') + tag("متداخلة", 320, 850, (u - 3.5) / 0.35, ORANGE, 38); }
  return g;
});
shot(17, camPush(320, 540, 1, 1.03), function (u, d, t) {
  var g = paper(); [["كوباية", 0.1], ["موبايل", 0.8], ["باب", 1.5]].forEach(function (q, i) { var k = pop((u - q[1]) / 0.35); if (k > 0) g += G(320, 270 + i * 268, k, card(-270, -124, 540, 248, ["#e6efe9", "#efe6d2", "#e8e3ee"][i]) + clipD("M-268 -122 H268 V122 H-268 Z", grip(20, 6, 0.86, i, S(u, q[1] + 0.2, q[1] + 0.7), t)) + (i < 2 ? T(q[0], -180, 14, 34, INK, 900) : "")); });
  var k = S(u, 2.7, 3.2); return g + op(k, [0, 1, 2].map(function (i) { return '<rect x="50" y="' + (146 + i * 268) + '" width="540" height="248" rx="14" fill="none" stroke="' + CG + '" stroke-width="' + f(8 + 4 * Math.sin(t * 6)) + '"/>'; }).join("")) + tag("كلهم مع بعض", 320, 962, (u - 3.6) / 0.35, "#5c7a26", 38);
});
shot(18, camPush(320, 545, 1, 1.03), function (u, d, t) {
  var on = S(u, 2.7, 3.0), dn = S(u, 4.0, 4.3), X = 290, Y = 1010, s = 1.2, a = mixP(ALLJ, [-3, -3, -1, 23], on), g = paper(), i3 = tipP(X, Y, s, 3, a[3], 1), i2 = tipP(X, Y, s, 2, a[2], 1);
  g += '<path d="M470 345 C470 430 ' + f(i3[0] + 60) + ' 440 ' + f(i3[0]) + ' ' + f(i3[1] + 8) + '" stroke="' + CG + '" stroke-width="8" fill="none" stroke-dasharray="16 12" stroke-dashoffset="' + f(-t * 60 * on) + '" opacity="' + f(0.3 + 0.7 * on) + '"/><path d="M170 345 C170 450 ' + f(i2[0] - 80) + ' 460 ' + f(i2[0]) + ' ' + f(i2[1] + 8) + '" stroke="' + CB + '" stroke-width="8" fill="none" stroke-dasharray="16 12" stroke-dashoffset="' + f(-t * 60 * (1 - dn)) + '" opacity="' + f(1 - 0.65 * dn) + '"/>';
  g += ph(X, Y, s, { t: t, a: wob(a, t, 2 * on * (1 - dn) + 0.4), sleeve: 1, tint: [0, 0, CB, CG], tk: [0, 0, 1 - 0.5 * dn, on] });
  g += tog(470, 265, on, "#5c7a26", "السبابة", on > 0.5 ? "شغّل" : "مقفول", (u - 0.3) / 0.4) + tog(170, 265, 1 - dn, CB, "اللي جنبها", dn > 0.5 ? "اهدى" : "شغّال", (u - 0.6) / 0.4);
  return g + (on > 0 ? curv(i3[0] - 40, i3[1] - 26, i3[0] + 58, i3[1] + 30, 22, "#5c7a26", S(u, 2.9, 3.3)) : "") + tag("في نفس اللحظة", 320, 440, (u - 5.0) / 0.35, ORANGE, 34);
});
shot(19, camMove([320, 560, 1.06], [320, 540, 0.98]), function (u, d, t) {
  var SK = ["#f2c7a6", "#c98d63", "#8a5a3c", "#e6b08a", "#f6d6bd", "#a8714b"], PO = [SPL, [-12, 2, 3, 20], VEE, [-3, -5, -2, 8], SPL, [-20, -4, 5, 17]], WB = [0.6, 5, 0.6, 5, 0.6, 5], g = paper();
  SK.forEach(function (c, i) { var x = 120 + (i % 3) * 200, y = 440 + (i > 2 ? 400 : 0), k = pop((u - i * 0.1) / 0.35); g += G(x, y, k, card(-94, -272, 188, 362, i % 2 ? "#efe6d2" : "#e6efe9") + clipD("M-92 -270 H92 V88 H-92 Z", ph(-24, 0, 0.55, { t: t + i, a: wob(PO[i], t + i, WB[i]), skin: c }))); });
  return g + (u < 2.4 ? tag("مش مشكلة", 320, 545, (u - 1.2) / 0.35, "#5c7a26", 40) : tag("الناس بتختلف", 320, 545, (u - 2.45) / 0.35, ORANGE, 38));
});
shot(20, camPush(320, 540, 1, 1.05), function (u, d, t) {
  var g = paper(), X = 320, Y = 1000, s = 1.5, act = Math.floor(t * 4) % 4, seq = [0, 2, 1, 3][act], fr = (t * 4) % 1, pr = Math.sin(fr * 3.14), i, X0 = -40;
  g += R(-600, 60, 1840, 90, "#5a2f22", 3) + R(-600, 150, 1840, 500, "#2a2622", 0);
  var tips = [0, 1, 2, 3].map(function (i) { return tipOf(X, Y, s, i); }), ki = tips.map(function (q) { return Math.floor((q[0] - X0) / 98); });
  for (i = -1; i < 9; i++) { var on = i === ki[seq] ? pr : 0; g += R(X0 + i * 98, 150, 96, 480 + 10 * on, on > 0.1 ? "#f6dfae" : "#fbf8ef", 2.6, 6); }
  for (i = -1; i < 9; i++) if ([1, 2, 4, 5, 6, 8].indexOf(i) >= 0) g += R(X0 + i * 98 - 28, 150, 56, 210, "#2a2622", 2.6, 5) + R(X0 + i * 98 - 18, 154, 12, 180, "#5a554d", 0, 5);
  g += '<circle cx="' + f(tips[seq][0]) + '" cy="' + f(tips[seq][1]) + '" r="80" fill="url(#glowO)" opacity="' + f(pr) + '"/>' + dhand(X, Y, s, { t: t, sleeve: 1, e: [0, 1, 2, 3].map(function (i) { return i === seq ? 1 - 0.08 * pr : 1; }), lift: [0, 1, 2, 3].map(function (i) { return i === seq ? 0 : 0.35; }), hot: seq });
  for (i = 0; i < 4; i++) { var p = (t * 0.6 + i / 4) % 1; g += op(Math.sin(p * 3.14), note(130 + i * 130 + 20 * Math.sin(p * 6), 330 - p * 170, 1.3, [ORANGE, CB, CG, RD][i], i % 2)); }
  return g + G(320, 880, pop((u - 0.1) / 0.35), card(-220, -52, 440, 104) + T("تمرين", 150, 12, 30, INK, 900) + R(-196, -17, 270, 34, "#e3d9c4", 2.4, 17) + R(74 - 270 * (0.1 + 0.9 * S(u, 0.2, 3.4)), -17, 270 * (0.1 + 0.9 * S(u, 0.2, 3.4)), 34, CG, 2.4, 17));
});
shot(21, camPush(320, 540, 1, 1.05), function (u, d, t) {
  var hz = lerp(1.1, 2.1, S(u, 1, 2)), w = ease(0.5 + 0.75 * Math.sin(u * hz * 3.14159)), a = mixP(VEE, SPL, w), tw = S(u, 2.6, 3.1), o = { t: t, a: a, sleeve: 1, tint: [CO, CO, CB, CB] }, g = glowBg(320, 480, 430);
  g += ph(lerp(290, 450, tw), lerp(830, 780, tw), lerp(1.35, 0.8, tw), o) + (tw > 0 ? ph(lerp(-250, 190, tw), 780, 0.8, Object.assign({}, o, { mir: 1, a: mixP(VEE, SPL, 1 - w) })) : "");
  return g + tag("الأصعب!", 320, 180, u < 1.0 ? (u - 0.1) / 0.35 : 0, ORANGE, 40) + (u >= 1.0 && u < 2.6 ? tag("بدّل بسرعة", 320, 180, (u - 1.0) / 0.35, CB, 36) : "") + (u >= 2.6 ? tag("بالإيدين سوا", 320, 260, (u - 2.8) / 0.35, ORANGE, 38) : "");
});
shot(22, camPush(320, 540, 1, 1.04), function (u, d, t) {
  var g = glowBg(320, 700, 430) + ph(300, 1010, 1.05, { t: t, a: mixP(VEE, SPL, ease(0.5 + 0.7 * Math.sin(t * 4))), sleeve: 1, tint: [CO, CO, CB, CB], rot: 5 * Math.sin(t * 3) });
  for (var i = 0; i < 4; i++) { var p = (t * 0.4 + i / 4) % 1; g += op(Math.sin(p * 3.14) * S(u, 0.4, 0.8), heart(i % 2 ? 585 : 60, 900 - p * 400, 0.9, "#e0424b")); }
  return g + tag("اكتبلي هنا", 320, 180, (u - 0.2) / 0.35, CB, 36) + cmt(320, 300, (u - 0.95) / 0.35, "عملتها من أول مرة", CG, t) + cmt(320, 430, (u - 1.95) / 0.35, "صوابعي عصلجت!", CO, t);
});
function handP(x, y, s, rot) { return G(x, y, s, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), rot); }
shot(23, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var tp = 2.25, pr = u > tp, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.4)), hp = ease((u - (tp - 0.7)) / 0.6) - ease((u - (tp + 0.35)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tp) < 0.1 ? 8 : 0);
  s += likeIcon(130, 890, (u - 1.6) / 0.35, t); for (var i = 0; i < 3; i++) { var q = (t * 0.7 + i / 3) % 1; s += op(ease((u - 1.7) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  if (pr) s += sparkle(450, 655, t, ease((u - tp) / 0.4), 6, 170); if (hp > 0.01) s += handP(hx, hy, 1.1, -20); return s;
});
