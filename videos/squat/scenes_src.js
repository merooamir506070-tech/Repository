// القعدة الإفرنجي ولا البلدي: مشهد لكل سطر (0 لـ23)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom].
// رسومات مشتركة: الحمام من الجنب bath() بالإفرنجي toiletW() والبلدي toiletB()، وقطاع الحوض pelSec() (المستقيم والعضلة والزاوية).
// الشخصية: راجل جديد (who "sq"): شعر بني مموّج، دقن قصيرة، قميص موف، بنطلون رمادي غامق.
var FY = 930, MS = 2.6;
var WALLC = "#e9e1cc", TILE = "#dfe8e6", TILEL = "#c5d1ce", FLOORT = "#d9cdb3", CERA = "#f7f6f1", CERAD = "#d9d9d2", WATER = "#8fc3dc", WATERL = "#d3eaf3";
var WALLR = "#d9897f", LUMEN = "#f6d9cf", SLING = "#c4532c", SLINGR = "#e0a08f", BONEC = "#f1e9d4", BLADD = "#f3e3a2", STOOL = "#8a5a36", VEINC = "#7a5a9c", BODYC = "#f2d6c2";
var GOLD = "#d9a92f", SEP = "#e8d5aa", SEPD = "#b99a66", OKG = "#6b8f3c";
function clipC(cx, cy, r, inner) { var id = "cc" + (++CLIPN); return '<clipPath id="' + id + '"><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(Math.max(0.1, r)) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipR(x, y, w, h, inner) { var id = "cr" + (++CLIPN); return '<clipPath id="' + id + '"><rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clampR(v, a, b) { return Math.max(a, Math.min(b, v)); }
function arcPath(cx, cy, r, a0, a1) { var p0 = [cx + Math.cos(a0 * Math.PI / 180) * r, cy + Math.sin(a0 * Math.PI / 180) * r], p1 = [cx + Math.cos(a1 * Math.PI / 180) * r, cy + Math.sin(a1 * Math.PI / 180) * r]; return "M" + f(p0[0]) + " " + f(p0[1]) + " A" + f(r) + " " + f(r) + " 0 " + (Math.abs(a1 - a0) > 180 ? 1 : 0) + " " + (a1 > a0 ? 1 : 0) + " " + f(p1[0]) + " " + f(p1[1]); }
function sweat(x, y, t, k) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 3; i++) { var p = (t * 0.9 + i / 3) % 1; s += op(k * (1 - p), G(x + i * 10 - 8, y + p * 30, 0.5, shape("M0 -14 C6 -5 9 0 9 5 A9 9 0 0 1 -9 5 C-9 0 -6 -5 0 -14 Z", WATER, false, 1.6))); } return s; }
function strainLines(x, y, t, k) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 3; i++) { var a = -150 + i * 30 + Math.sin(t * 9) * 4, r1 = 28 + Math.sin(t * 12 + i) * 3; s += line(x + Math.cos(a * Math.PI / 180) * r1, y + Math.sin(a * Math.PI / 180) * r1, x + Math.cos(a * Math.PI / 180) * (r1 + 14), y + Math.sin(a * Math.PI / 180) * (r1 + 14), ORANGE, 3); } return op(k, s); }
function starsAround(x, y, t, k, n) { if (k <= 0) return ""; var s = ""; n = n || 4; for (var i = 0; i < n; i++) { var a = t * 3 + i / n * 6.283; s += star(x + Math.cos(a) * 34, y + Math.sin(a) * 12, 8, "#f2c14e", t * 90); } return op(k, s); }

// ══════════════ الراجل: وضعيات ══════════════
// legIK: يحط الكعب عند نقطة A (نسبة للحوض، بوحدات الهيكل) والركبة لقدام
function legIK(P, A, A2) {
  var o = {}; for (var k in P) o[k] = P[k];
  function one(Ap) { var d = Math.min(Math.hypot(Ap[0], Ap[1]), LEN.th + LEN.sh - 0.5), a0 = Math.atan2(Ap[1], Ap[0]) * 180 / Math.PI, al = Math.acos(clampR((LEN.th * LEN.th + d * d - LEN.sh * LEN.sh) / (2 * LEN.th * d), -1, 1)) * 180 / Math.PI, th = a0 - al, K = add([0, 0], th, LEN.th); return [th, Math.atan2(Ap[1] - K[1], Ap[0] - K[0]) * 180 / Math.PI]; }
  var a = one(A), b = one(A2 || [A[0] - 4, A[1]]); o.th1 = a[0]; o.sh1 = a[1]; o.th2 = b[0]; o.sh2 = b[1]; return o;
}
var SEATY = FY - 112, HIPW = SEATY - 18, HIPB = FY - 96;   // ارتفاع الحوض على الإفرنجي وعلى البلدي
var PSIT = legIK({ tr: -86, ua1: 72, fa1: 4, ua2: 78, fa2: 8, hd: 4 }, [44, (FY - 8 - HIPW) / MS]);
var PSTRAIN = legIK({ tr: -80, ua1: 58, fa1: -24, ua2: 62, fa2: -20, hd: 14 }, [44, (FY - 8 - HIPW) / MS]);
var PRELAX = legIK({ tr: -94, ua1: 88, fa1: 40, ua2: 92, fa2: 44, hd: -4 }, [52, (FY - 8 - HIPW) / MS]);
var STOOLH = 30;   // الكرسي الصغير بوحدات العالم÷MS
var PLEAN = legIK({ tr: -60, ua1: 52, fa1: 20, ua2: 58, fa2: 24, hd: 22 }, [40, (FY - 8 - 80 - HIPW) / MS]);
var PSQUAT = legIK({ tr: -56, ua1: 62, fa1: -8, ua2: 68, fa2: -4, hd: 22 }, [12, (FY - 30 - HIPB) / MS], [8, (FY - 30 - HIPB) / MS]);
var PSTAND = POSE.STAND;
function man(x, y, P, o) { o = o || {}; o.who = o.who || "sq"; return person(x, y, MS, P, o); }

// ══════════════ الحمام من الجنب ══════════════
// o: wet (أرض مبلولة 0..1)، win (شباك)، dark
function bath(t, o) {
  o = o || {}; var s = R(-600, -600, 1840, FY + 600, WALLC, 0);
  var tl = ""; for (var y = FY - 520; y < FY; y += 52) for (var x = -600; x < 1240; x += 52) tl += R(x, y, 52, 52, TILE, 0.8);
  s += tl + line(-600, FY - 520, 1240, FY - 520, INK, 2.4);
  if (o.win !== 0) s += R(430, 110, 150, 120, "#cfe3ea", 2.6, 3) + line(505, 110, 505, 230, INK, 2) + line(430, 170, 580, 170, INK, 2) + R(420, 230, 170, 12, CERAD, 2);
  s += R(40, 210, 18, 60, "#b9bcc0", 2, 6) + R(20, 260, 60, 120, "#e8b9a0", 2.2, 8) + '<rect x="20" y="260" width="60" height="120" rx="8" fill="url(#hatch)" opacity=".3"/>' + line(20, 300, 80, 300, "#fff", 4, ' opacity=".7"');   // فوطة
  s += R(-600, FY, 1840, 700, FLOORT, 0) + '<rect x="-600" y="' + FY + '" width="1840" height="700" fill="url(#hatch)" opacity=".35"/>' + line(-600, FY, 1240, FY, INK, 3);
  for (var i = -10; i < 26; i++) s += line(i * 60, FY, i * 60 - 40, FY + 120, INK, 1, ' opacity=".25"');
  if (o.wet) for (var j = 0; j < 4; j++) s += op(o.wet, E(120 + j * 130, FY + 26 + (j % 2) * 18, 60, 10, WATERL, 1.6) + E(110 + j * 130, FY + 24 + (j % 2) * 18, 20, 3, "#fff", 0));
  return s;
}
// إفرنجي من الجنب، الوش لليمين. x = نص القاعدة، y = الأرض
function toiletW(x, y) {
  var s = R(x - 120, y - 300, 70, 150, CERA, 2.6, 8) + R(x - 128, y - 312, 86, 16, CERA, 2.4, 6) + R(x - 108, y - 322, 26, 10, "#b9bcc0", 2, 3);   // السيفون
  s += shape("M" + f(x - 60) + " " + f(y) + " L" + f(x + 34) + " " + f(y) + " C" + f(x + 36) + " " + f(y - 40) + " " + f(x + 80) + " " + f(y - 60) + " " + f(x + 82) + " " + f(y - 104) + " L" + f(x - 70) + " " + f(y - 104) + " C" + f(x - 70) + " " + f(y - 70) + " " + f(x - 52) + " " + f(y - 40) + " " + f(x - 60) + " " + f(y) + " Z", CERA, false, 2.6);
  s += '<path d="M' + f(x - 40) + ' ' + f(y - 20) + ' C' + f(x - 30) + ' ' + f(y - 60) + ' ' + f(x + 40) + ' ' + f(y - 70) + ' ' + f(x + 60) + ' ' + f(y - 96) + '" stroke="' + CERAD + '" stroke-width="3" fill="none"/>';
  s += R(x - 78, y - 118, 168, 14, "#f3f1ea", 2.4, 7) + R(x - 84, y - 124, 20, 8, "#b9bcc0", 1.6, 3);   // الكرسي
  return s;
}
// بلدي من الجنب: قاعدة سيراميك في الأرض ومساند للرجلين بخطوط
function toiletB(x, y, wet) {
  var s = R(x - 150, y - 24, 300, 24, CERA, 2.6, 6) + '<rect x="' + f(x - 150) + '" y="' + f(y - 24) + '" width="300" height="24" rx="6" fill="url(#hatch)" opacity=".15"/>';
  s += R(x - 40, y - 26, 80, 10, "#cfd3d0", 2, 5);   // الفتحة
  for (var i = 0; i < 4; i++) { s += line(x - 130 + i * 18, y - 24, x - 136 + i * 18, y - 30, INK, 2); s += line(x + 70 + i * 18, y - 24, x + 64 + i * 18, y - 30, INK, 2); }
  s += R(x + 180, y - 70, 46, 70, "#5b8fb8", 2.4, 8) + R(x + 222, y - 60, 16, 30, "#5b8fb8", 2, 6);   // كوز مية
  return s;
}
function toiletBTop(x, y, s) {   // من فوق (للمقارنة)
  return G(x, y, s || 1, E(0, 0, 70, 110, CERA, 2.6) + E(0, 10, 26, 50, "#cfd3d0", 2) + R(-62, -60, 32, 70, CERAD, 2, 8) + R(30, -60, 32, 70, CERAD, 2, 8));
}
function stoolBox(x, y, k) { k = k == null ? 1 : k; if (k <= 0) return ""; return R(x - 60, y - 80, 120, 80, "#8fb07a", 2.6, 8) + '<rect x="' + f(x - 60) + '" y="' + f(y - 80) + '" width="120" height="80" rx="8" fill="url(#hatch)" opacity=".3"/>' + R(x - 50, y - 92, 100, 16, "#a7c690", 2.2, 6); }

// ══════════════ قطاع الحوض من الجنب (القدام ناحية اليمين) ══════════════
// o: ang (زاوية المستقيم مع القناة بالدرجات)، relax (0 مشدودة، 1 مرتخية)، glow (تلوين العضلة)، stool (مكان الفضلات على المسار 0..1)، veins (انتفاخ العروق 0..1)، push (ضغط من فوق 0..1)، lab (ظهور الأسامي)، straight (خط مستقيم غلط)، arc (رقم الزاوية)
function pelGeo(ang) {
  var J = [-6, 96], R0 = [[-70, -300], [-104, -200], [-108, -90], [-82, 10], [-46, 62], J], dA = 225 - ang, C1 = [J[0] + Math.cos(dA * Math.PI / 180) * 135, J[1] + Math.sin(dA * Math.PI / 180) * 135];
  return { J: J, R: R0, dA: dA, C: C1, path: R0.concat([C1]) };
}
function pelSec(cx, cy, sc, t, o) {
  o = o || {}; var ang = o.ang == null ? 85 : o.ang, g = pelGeo(ang), J = g.J, relax = o.relax || 0, s = "";
  // الجسم
  s += shape("M-230 -340 L-150 -340 C-160 -220 -170 -60 -130 60 C-110 120 -60 170 -20 220 L40 220 C70 180 110 160 150 150 L230 150 L230 -340 Z", BODYC, false, 2.6);
  s += '<path d="M-230 -340 L-150 -340 C-160 -220 -170 -60 -130 60 C-110 120 -60 170 -20 220 L40 220 C70 180 110 160 150 150 L230 150 L230 -340 Z" fill="url(#hatch)" opacity=".12"/>';
  // العضم: العجز والعصعص
  var SAC = [[-140, -320], [-158, -220], [-160, -110], [-140, -10], [-110, 60], [-76, 112]];
  s += tube(SAC, 30, BONEC); for (var i = 0; i < SAC.length - 1; i++) { var m = lp(SAC[i], SAC[i + 1], 0.5); s += circle(m[0], m[1], 2.4, INK, false, 0); }
  // المثانة وعضمة العانة
  s += shape("M40 -40 C40 -110 160 -120 170 -40 C176 20 140 50 100 50 C60 50 40 20 40 -40 Z", BLADD, true, 2.4);
  s += G(150, 112, 1, E(0, 0, 34, 52, BONEC, 2.6) + '<ellipse cx="0" cy="0" rx="34" ry="52" fill="url(#hatch)" opacity=".3"/>', -24);
  // العضلة (الحزام) ملفوفة ورا الوصلة ورايحة لعضمة العانة
  var back = [J[0] - 46 - relax * 26, J[1] + 22 + relax * 26], slCol = relax > 0.5 ? SLINGR : SLING, gl = o.glow || 0;
  var dS = "M132 92 C80 " + f(150 + relax * 20) + " " + f(back[0] + 20) + " " + f(back[1] + 40) + " " + f(back[0]) + " " + f(back[1]) + " C" + f(back[0] - 18) + " " + f(back[1] - 20) + " " + f(J[0] - 34) + " " + f(J[1] - 14) + " " + f(J[0] - 22) + " " + f(J[1] - 20);
  if (gl > 0) s += op(gl * (0.5 + 0.3 * Math.sin(t * 6)), '<path d="' + dS + '" stroke="#ffb27a" stroke-width="34" fill="none" stroke-linecap="round" opacity=".6"/>');
  // المستقيم والقناة: جدار ولُب
  var pinch = clamp((128 - ang) / 42) * (1 - relax * 0.6), P = g.path;
  s += tube(P, 64, WALLR) + '<path d="' + smooth(P) + '" stroke="url(#hatch)" stroke-width="60" fill="none" opacity=".15"/>';
  var RL = g.R.slice(0, -1).concat([lp(g.R[g.R.length - 2], J, 0.55)]), CL = [lp(J, g.C, 0.28), lp(J, g.C, 0.92)];
  s += '<path d="' + smooth(RL) + '" stroke="' + LUMEN + '" stroke-width="30" fill="none" stroke-linecap="round"/>';
  s += '<path d="M' + f(CL[0][0]) + ' ' + f(CL[0][1]) + ' L' + f(CL[1][0]) + ' ' + f(CL[1][1]) + '" stroke="' + LUMEN + '" stroke-width="22" fill="none" stroke-linecap="round"/>';
  var cw = Math.max(1.5, 26 * (1 - pinch)), q0 = RL[RL.length - 1];
  s += '<path d="M' + f(q0[0]) + ' ' + f(q0[1]) + ' L' + f(J[0]) + ' ' + f(J[1]) + ' L' + f(CL[0][0]) + ' ' + f(CL[0][1]) + '" stroke="' + LUMEN + '" stroke-width="' + f(cw) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  // العروق (الوسائد) حوالين القناة
  var vk = o.veins || 0; if (vk > 0) { var nx = -Math.sin(g.dA * Math.PI / 180), ny = Math.cos(g.dA * Math.PI / 180); [0.62, 0.85].forEach(function (pp, i) { var c = lp(J, g.C, pp), r = 6 + 10 * vk + Math.sin(t * 7 + i) * 1.5 * vk; s += circle(c[0] + nx * 26, c[1] + ny * 26, r, VEINC, false, 1.8) + circle(c[0] - nx * 26, c[1] - ny * 26, r, VEINC, false, 1.8); }); }
  // الحزام نفسه فوق
  s += '<path d="' + dS + '" stroke="' + INK + '" stroke-width="' + f(17 - relax * 3) + '" fill="none" stroke-linecap="round"/><path d="' + dS + '" stroke="' + slCol + '" stroke-width="' + f(13 - relax * 3) + '" fill="none" stroke-linecap="round"/>';
  if (relax < 0.5) for (var k = 0; k < 4; k++) { var pp = along([[132, 92], [70, 150], back, [J[0] - 22, J[1] - 20]], 0.2 + k * 0.2); s += line(pp[0] - 4, pp[1] - 4, pp[0] + 4, pp[1] + 4, "#fff", 1.4, ' opacity=".6"'); }
  // الفضلات
  if (o.stool != null) { var sp = o.stool, q = along(P, sp); s += G(q[0], q[1], 1, E(0, 0, 13, 20, STOOL, 2) + E(-4, -6, 4, 6, "#a87650", 0)); }
  // ضغط من فوق
  if (o.push) s += op(o.push, arrows(t, -40, -330, -60, -200, 3, ORANGE, 70));
  // خط مستقيم غلط
  if (o.straight) s += op(o.straight, '<path d="M-80 -300 L-80 220" stroke="' + ORANGE + '" stroke-width="5" stroke-dasharray="14 10" fill="none"/>');
  // الزاوية
  if (o.arc) { var aU = 225, a1 = g.dA, r = 58; s += op(o.arc, '<path d="' + arcPath(J[0], J[1], r, a1, aU) + '" stroke="' + BLUE + '" stroke-width="5" fill="none"/>' + line(J[0], J[1], J[0] + Math.cos(aU * Math.PI / 180) * 90, J[1] + Math.sin(aU * Math.PI / 180) * 90, BLUE, 2, ' stroke-dasharray="6 5"') + line(J[0], J[1], J[0] + Math.cos(a1 * Math.PI / 180) * 90, J[1] + Math.sin(a1 * Math.PI / 180) * 90, BLUE, 2, ' stroke-dasharray="6 5"')); }
  var L_ = o.lab || {};
  var lb = (L_.rect ? label(-104, -170, 40, -230, "المستقيم", OLIVE, L_.rect, 24) : "") + (L_.sling ? label(back[0], back[1], 40, 270, "العضلة (الحزام)", ORANGE, L_.sling, 24) : "") + (L_.pub ? label(160, 120, 60, 270, "عضمة العانة", GREY, L_.pub, 19) : "") + (L_.sac ? label(-158, -100, -210, -160, "العصعص", GREY, L_.sac, 19) : "") + (L_.bend ? label(J[0], J[1], 120, 300, "الثنية", OLIVE, L_.bend, 24) : "") + (L_.anus ? label(g.C[0], g.C[1], -200, 270, "فتحة الشرج", OLIVE, L_.anus, 21) : "") + (L_.vein ? label(lp(J, g.C, 0.7)[0] + 30, lp(J, g.C, 0.7)[1], 150, 300, "العروق", VEINC, L_.vein, 24) : "");
  return G(cx, cy, sc, s + lb);
}
function angBox(text, x, y, k, col) { return nb(text, x, y, k, 26); }
function miniPose(x, y, P, k, o) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G(x, y, k, card(-80, -120, 160, 150, "#f8f2e4") + person(0, 6, 0.75, P, { who: "sq" })); }

// ══════════════ حاجات صغيرة ══════════════
function hose(x, y, w, kink, t) {   // خرطوم مية، kink 0 مفرود 1 مطبوق
  var k = clamp(kink), tip = [0, -150 * k], P = [[-w / 2, 0], [-w * 0.25, -10 * k], lp([-10, -60], [-1, -6], 0), tip, [10, -60 * k], [w * 0.25, -10 * k], [w / 2, 0]];
  if (k < 0.02) P = [[-w / 2, 0], [0, 0], [w / 2, 0]];
  else P = [[-w / 2, 0], [-w * 0.22, -6 * k], [-16 * k, -110 * k], tip, [16 * k, -110 * k], [w * 0.22, -6 * k], [w / 2, 0]];
  var s = R(-w / 2 - 70, -30, 50, 60, "#b9bcc0", 2.4, 6) + R(-w / 2 - 30, -14, 24, 28, "#9fa3a6", 2, 4);   // حنفية
  s += tube(P, 26, "#6f9a3e") + '<path d="' + smooth(P) + '" stroke="#9cc46a" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>';
  if (k > 0.4) s += E(tip[0], tip[1] + 6, 14, 6, "#4f7a2e", 2);
  var flowK = clamp(1 - k * 1.3);
  if (flowK > 0) { for (var i = 0; i < 8; i++) { var p = (t * 1.6 + i / 8) % 1; s += op(flowK * (1 - p), circle(w / 2 + 20 + p * 120, -4 + p * p * 90 + Math.sin(i) * 6, 5, WATER, false, 1.2)); } s += op(flowK, '<path d="M' + f(w / 2 + 8) + ' -4 Q' + f(w / 2 + 80) + ' -14 ' + f(w / 2 + 130) + ' 70" stroke="' + WATER + '" stroke-width="' + f(10 * flowK) + '" fill="none" stroke-linecap="round"/>'); }
  else { var pd = (t * 0.8) % 1; s += op(1 - pd, circle(w / 2 + 12, 10 + pd * 60, 4, WATER, false, 1.2)); }
  return G(x, y, 1, s);
}
function stopwatch(x, y, r, sec, col, k, done) {
  k = pop(k == null ? 1 : k); if (k <= 0) return ""; var a = (sec % 60) / 60 * 6.283 - 1.5708, mm = Math.floor(sec / 60), ss = Math.floor(sec % 60);
  var g = R(-14, -r - 26, 28, 18, INK, 0, 4) + circle(0, 0, r + 8, col, false, 3) + circle(0, 0, r, "#f8f2e4", false, 2.4);
  for (var i = 0; i < 12; i++) { var b = i / 12 * 6.283; g += line(Math.cos(b) * r * 0.84, Math.sin(b) * r * 0.84, Math.cos(b) * r * 0.95, Math.sin(b) * r * 0.95, INK, 2.4); }
  g += '<path d="M0 0 L0 ' + f(-r * 0.8) + ' A' + f(r * 0.8) + ' ' + f(r * 0.8) + ' 0 ' + ((sec % 60) > 30 ? 1 : 0) + ' 1 ' + f(Math.cos(a) * r * 0.8) + ' ' + f(Math.sin(a) * r * 0.8) + ' Z" fill="' + col + '" opacity=".3"/>';
  g += line(0, 0, Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78, INK, 4) + circle(0, 0, 6, INK, false, 0);
  g += nb(ar(mm) + ":" + ar(ss < 10 ? "0" + ss : ss), 0, r + 56, 1, 24);
  if (done) g += check(r * 0.8, -r * 0.8, done);
  return G(x, y, k, g);
}
function scale2(x, y, lean, t, lt, rt) {   // ميزان بكفتين
  var a = lean * 14, s = shape("M" + f(x - 40) + " " + f(y + 230) + " L" + f(x + 40) + " " + f(y + 230) + " L" + f(x + 12) + " " + f(y + 200) + " L" + f(x + 8) + " " + f(y) + " L" + f(x - 8) + " " + f(y) + " L" + f(x - 12) + " " + f(y + 200) + " Z", GOLD, true, 2.4);
  var c = Math.cos(a * Math.PI / 180), sn = Math.sin(a * Math.PI / 180), L0 = [x - 190 * c, y - 190 * sn], R0 = [x + 190 * c, y + 190 * sn];
  s += line(L0[0], L0[1], R0[0], R0[1], INK, 12) + line(L0[0], L0[1], R0[0], R0[1], GOLD, 7) + circle(x, y, 12, GOLD, false, 2.4);
  [[L0, lt], [R0, rt]].forEach(function (q) { var p = q[0]; s += line(p[0], p[1], p[0] - 60, p[1] + 110, INK, 2) + line(p[0], p[1], p[0] + 60, p[1] + 110, INK, 2) + shape("M" + f(p[0] - 80) + " " + f(p[1] + 110) + " L" + f(p[0] + 80) + " " + f(p[1] + 110) + " C" + f(p[0] + 70) + " " + f(p[1] + 150) + " " + f(p[0] - 70) + " " + f(p[1] + 150) + " " + f(p[0] - 80) + " " + f(p[1] + 110) + " Z", GOLD, false, 2.4) + q[1](p[0], p[1] + 108); });
  return s;
}
function preg(x, y, s, t) {   // ست حامل بطرحة من الجنب
  var g = shape("M-30 -150 C-34 -110 -40 -60 -46 0 L46 0 C48 -30 64 -60 66 -90 C68 -116 40 -130 30 -150 Z", "#8fa7c4", true, 2.4);   // فستان وبطن
  g += E(4, -168, 28, 34, "#c98a8a", 2.4) + E(14, -166, 17, 21, SKINB, 1.8) + circle(22, -170, 1.6, INK, false, 0) + '<path d="M20 -158 q4 2 7 0" stroke="#9a5a4a" stroke-width="1.4" fill="none"/>';   // طرحة ووش
  g += '<path d="M10 -130 C30 -110 46 -94 52 -80" stroke="' + INK + '" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M10 -130 C30 -110 46 -94 52 -80" stroke="#8fa7c4" stroke-width="8" fill="none" stroke-linecap="round"/>' + circle(54, -78, 6, SKINB, false, 1.6);
  g += R(-34, -4, 28, 8, "#5a4a3e", 1.6, 3) + R(4, -4, 28, 8, "#5a4a3e", 1.6, 3);
  return G(x, y, s, g, Math.sin(t * 2) * 1);
}
function bandage(x, y, s) { return G(x, y, s || 1, R(-16, -10, 32, 20, "#f8f2e4", 1.6, 3) + line(-10, 0, 10, 0, "#c0392b", 2) + line(0, -6, 0, 6, "#c0392b", 2)); }
function cane(x, y, s) { return G(x, y, s || 1, '<path d="M0 0 L0 -150 C0 -172 -24 -172 -24 -152" stroke="' + INK + '" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M0 0 L0 -150 C0 -172 -24 -172 -24 -152" stroke="#8a5a36" stroke-width="5" fill="none" stroke-linecap="round"/>'); }
function personIcon(x, y, s, col) { return G(x, y, s, circle(0, -44, 14, col, false, 2) + shape("M-20 0 L-16 -26 C-14 -32 14 -32 16 -26 L20 0 Z", col, false, 2)); }
function castle(x, y, s) {
  var g = R(-160, -160, 320, 160, SEP, 2.6) + '<rect x="-160" y="-160" width="320" height="160" fill="url(#hatch)" opacity=".25"/>';
  [-160, 100].forEach(function (tx) { g += R(tx, -260, 60, 260, SEP, 2.6); for (var i = 0; i < 3; i++) g += R(tx + i * 22, -280, 16, 22, SEP, 2.2); });
  for (var j = 0; j < 7; j++) g += R(-150 + j * 44, -182, 24, 22, SEP, 2.2);
  g += shape("M-34 0 L-34 -70 C-34 -110 34 -110 34 -70 L34 0 Z", SEPD, false, 2.4) + R(-130, -270 + 60, 20, 30, SEPD, 2) + R(120, -210, 20, 30, SEPD, 2);
  g += line(130, -260, 130, -340, INK, 3) + shape("M130 -340 L190 -322 L130 -304 Z", "#b8483e", false, 2);
  return G(x, y, s, g);
}
function crown(x, y, s, t) { return G(x, y, s, shape("M-40 0 L-46 -40 L-22 -18 L0 -50 L22 -18 L46 -40 L40 0 Z", GOLD, true, 2.6) + circle(0, -50, 6, "#b8483e", false, 1.6) + circle(-46, -40, 5, "#5b8fb8", false, 1.4) + circle(46, -40, 5, "#5b8fb8", false, 1.4) + R(-42, -2, 84, 12, GOLD, 2.2, 3), Math.sin(t * 2) * 4); }
function oldToilet(x, y, t, flush) {   // حمام خشب بسيفون عالي (١٥٩٦)
  var s = R(x - 90, y - 120, 180, 120, "#a8763f", 2.6, 6) + '<rect x="' + f(x - 90) + '" y="' + f(y - 120) + '" width="180" height="120" rx="6" fill="url(#hatch)" opacity=".35"/>' + R(x - 100, y - 134, 200, 18, "#c9965a", 2.4, 6) + E(x, y - 128, 50, 6, "#5a3a22", 1.6);
  s += R(x - 70, y - 470, 140, 90, "#9fa6a8", 2.6, 6) + line(x + 40, y - 380, x + 40, y - 134, INK, 9) + line(x + 40, y - 380, x + 40, y - 134, "#9fa6a8", 5) + line(x - 50, y - 420, x - 90, y - 380, INK, 3) + circle(x - 92, y - 376, 8, GOLD, false, 2);
  if (flush > 0) for (var i = 0; i < 5; i++) { var p = (t * 1.6 + i / 5) % 1; s += op(flush * (1 - p), circle(x + 40, y - 380 + p * 240, 5, WATER, false, 1.2)); }
  return s;
}
function laughFig(x, y, s, t, col, ph) { var b = Math.abs(Math.sin(t * 8 + ph)) * 6; return G(x, y - b, s, shape("M-26 0 L-20 -70 C-18 -84 18 -84 20 -70 L26 0 Z", col, true, 2.4) + circle(0, -104, 24, SKINB, false, 2.2) + '<path d="M-10 -100 q10 12 20 0 Z" fill="#7a3a33" stroke="' + INK + '" stroke-width="1.6"/>' + '<path d="M-12 -112 q4 -4 8 0 M4 -112 q4 -4 8 0" stroke="' + INK + '" stroke-width="2" fill="none"/>' + line(-20, -64, -44, -90 - b, INK, 6) + line(20, -64, 44, -90 - b, INK, 6)); }
function uniBuilding(x, y, s) { var g = R(-150, -120, 300, 120, "#e6d8bd", 2.6) + shape("M-170 -120 L0 -190 L170 -120 Z", "#b8483e", true, 2.6); for (var i = 0; i < 5; i++) g += R(-130 + i * 56, -100, 28, 100, "#f8f2e4", 2); return G(x, y, s, g + R(-180, -6, 360, 14, "#c9b998", 2.2)); }

// ══════════════ المشاهد ══════════════
var WX = 230, BXq = 430;   // مكان الإفرنجي والبلدي
// 0: «الإفرنجي ولا البلدي… مين الأحسن؟» شاشة مقسومة
shot(0, camMove([320, 600, 1.0], [320, 620, 1.06]), function (u, d, t) {
  var s = bath(t, { win: 0 });
  var R1 = toiletW(450, FY) + man(450 + 2, HIPW, lerpPose(PSIT, PRELAX, 0.3 + 0.2 * Math.sin(t * 1.4)), {});
  var L1 = toiletB(90, FY) + man(70, HIPB, PSQUAT, {});
  s += clipR(-600, -600, 920, 2000, L1) + clipR(320, -600, 920, 2000, R1);
  s += line(320, 80, 320, 1100, INK, 5) + tag("إفرنجي", 480, 210, (u - 0.2) / 0.4, BLUE, 30) + tag("بلدي", 160, 210, (u - 0.8) / 0.4, OLIVE, 30);
  s += pbub(320, 420, (u - 1.4) / 0.4, circle(0, 0, 48, ORANGE, false, 3) + T("؟", 0, 26, 70, "#fff", 900));
  return s;
});
// 1: «ليه في ناس بتقول إن البلدي هو الطبيعي؟»
shot(1, camMove([400, 640, 1.2], [420, 660, 1.3]), function (u, d, t) {
  var s = bath(t, {}) + toiletB(BXq, FY) + man(BXq - 6, HIPB, PSQUAT, {});
  s += bubble("البلدي هو الطبيعي!", 300, 330, (u - 0.3) / 0.4, 28, 60) + qMark(560, 450, (u - 1.2) / 0.4, t, 0.8);
  return s;
});
// 2: «آخر جزء في المصران مش ماشي على خط مستقيم»
shot(2, camMove([320, 560, 0.95], [300, 600, 1.05]), function (u, d, t) {
  var s = paper() + pelSec(320, 560, 0.95, t, { ang: 88, straight: clamp((u - 0.3) / 0.4) * (u < 2.6 ? 1 : 1 - clamp((u - 2.6) / 0.4)), lab: { rect: ease((u - 2.4) / 0.8), sac: ease((u - 3) / 0.8) } });
  s += crossMark(240, 300, 1.2, (u - 1.4) / 0.35) + tag("مش مستقيم!", 330, 160, (u - 1.8) / 0.4, ORANGE, 30);
  return s;
});
// 3: «فيه عضلة ملفوفة حوالين المستقيم زي الحزام»
shot(3, camMove([320, 600, 1.0], [320, 620, 1.08]), function (u, d, t) {
  return paper() + pelSec(320, 560, 0.95, t, { ang: 88, glow: ease((u - 0.3) / 0.6), lab: { rect: 1, sling: ease((u - 0.6) / 0.8), pub: ease((u - 1.2) / 0.8) } });
});
// 4: «بتشد المستقيم لقدام وبتعمل ثنية، زي خرطوم المية»
shot(4, camMove([320, 600, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var k = ease((u - 0.3) / 1.2), s = paper() + pelSec(330, 420, 0.85, t, { ang: lerp(140, 85, k), glow: 0.6, lab: { bend: ease((u - 1.4) / 0.6) } });
  s += arrow(400, 560, 470, 540, ORANGE, 5, k) + card(40, 690, 560, 300, "#f8f2e4") + hose(300, 900, 320, ease((u - 2.4) / 0.8), t);
  return s;
});
// 5: «الثنية هي اللي بتمسكك طول اليوم وإنت واقف أو قاعد»
shot(5, camMove([320, 600, 1.0], [320, 600, 1.04]), function (u, d, t) {
  var ph = (Math.sin(t * 1.6) + 1) / 2, P = lerpPose(PSTAND, legIK({ tr: -86, ua1: 72, fa1: 4, ua2: 78, fa2: 8, hd: 4 }, [44, 44]), ph);
  var s = paper() + pelSec(380, 520, 0.9, t, { ang: 86, glow: 0.4, stool: 0.36 + 0.02 * Math.sin(t * 3), lab: { bend: ease((u - 0.3) / 0.6) } });
  s += G(110, 880 - ph * 40, 1, card(-90, -440, 180, 470, "#f8f2e4") + person(0, -170 + ph * 70, 1.5, P, { who: "sq" }));
  s += pbub(410, 660, (u - 1.0) / 0.4, R(-26, -10, 52, 40, GOLD, 2.4, 6) + '<path d="M-16 -10 L-16 -24 C-16 -44 16 -44 16 -24 L16 -10" stroke="' + INK + '" stroke-width="5" fill="none"/>' + circle(0, 8, 5, INK, false, 0));
  return s;
});
// 6: «على الإفرنجي الزاوية حوالي تمانين لتسعين درجة»
shot(6, camMove([300, 600, 1.0], [300, 600, 1.04]), function (u, d, t) {
  var s = bath(t, {}) + toiletW(170, FY) + man(172, HIPW, PSIT, {});
  s += G(0, 0, 1, card(320, 170, 300, 400, "#f8f2e4")) + clipR(324, 174, 292, 392, pelSec(470, 330, 0.52, t, { ang: 86, arc: ease((u - 0.6) / 0.6) }));
  s += angBox("٨٠–٩٠°", 470, 520, (u - 1.2) / 0.4) + line(240, HIPW, 330, 420, INK, 2, ' stroke-dasharray="6 6"');
  return s;
});
// 7: «الخرطوم لسه مطبوق شوية، فبتضطر تزق»
shot(7, camMove([320, 600, 1.0], [320, 610, 1.05]), function (u, d, t) {
  var stuck = 0.62 + 0.03 * Math.sin(t * 8);
  var s = paper() + pelSec(320, 520, 0.95, t, { ang: 86, push: ease((u - 0.6) / 0.4), stool: stuck, lab: { bend: 1 } });
  s += G(520, 860, 1, card(-100, -170, 200, 200, "#f8f2e4") + person(0, -30, 0.9, PSTRAIN, { who: "sq" }) + sweat(30, -150, t, 1) + strainLines(18, -138, t, 1));
  s += tag("بتزق!", 150, 860, (u - 0.9) / 0.4, ORANGE, 32);
  return s;
});
// 8: «لما بتقعد بلدي وركبك قريبة من صدرك، العضلة بترتخي»
shot(8, camMove([300, 600, 1.0], [300, 600, 1.04]), function (u, d, t) {
  var k = ease((u - 0.8) / 1.2), s = bath(t, {}) + toiletB(200, FY) + man(194, HIPB, PSQUAT, {});
  s += label(240, 640, 140, 470, "الركب قريبة من الصدر", BLUE, ease((u - 0.3) / 0.6), 20);
  s += card(330, 150, 290, 420, "#f8f2e4") + clipR(334, 154, 282, 412, pelSec(470, 330, 0.5, t, { ang: lerp(86, 105, k), relax: k }));
  s += tag("بترتخي", 475, 610, (u - 1.6) / 0.4, OLIVE, 28);
  return s;
});
// 9: «الزاوية بتفتح لحد مية وعشرين درجة، والطريق بيبقى شبه مستقيم»
shot(9, camMove([320, 580, 1.0], [320, 600, 1.05]), function (u, d, t) {
  var k = ease((u - 0.3) / 1.6), a = Math.round(lerp(86, 120, k)), s = paper() + pelSec(320, 520, 1.0, t, { ang: lerp(86, 120, k), relax: 1, arc: 1, stool: clamp((u - 2.2) / 2) * 0.7 + 0.25 });
  s += angBox(ar(a) + "°", 430, 760, 1) + miniPose(520, 230, PSQUAT, (u - 0.2) / 0.4);
  return s;
});
// 10: «دراسة ٢٠٠٣: بلدي في حوالي خمسين ثانية»
shot(10, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper() + nb("دراسة سنة ٢٠٠٣", 320, 170, (u - 0.1) / 0.4, 24);
  s += miniPose(470, 440, PSQUAT, (u - 0.4) / 0.4) + miniPose(170, 440, PSIT, (u - 0.6) / 0.4);
  var sec = clamp((u - 1.0) / 2.6) * 51; s += stopwatch(470, 690, 100, sec, OKG, (u - 0.8) / 0.4, sec >= 50.9 ? (u - 3.7) / 0.4 : 0) + stopwatch(170, 690, 100, sec * 1.0, ORANGE, (u - 0.9) / 0.4);
  return s;
});
// 11: «وعلى الإفرنجي أخدوا أكتر من دقيقتين، وزقوا أكتر»
shot(11, camMove([320, 600, 1.0], [300, 610, 1.06]), function (u, d, t) {
  var sec = 51 + clamp(u / 2.4) * 80, s = paper() + miniPose(470, 440, PSQUAT, 1) + G(170, 440, 1, card(-80, -120, 160, 150, "#f8f2e4") + person(0, 6, 0.75, PSTRAIN, { who: "sq" }) + sweat(24, -100, t, 1));
  s += stopwatch(470, 690, 100, 51, OKG, 1, 1) + stopwatch(170, 690, 100, sec, ORANGE, 1);
  s += tag("+٢ دقيقة", 170, 960, (u - 1.4) / 0.4, ORANGE, 28);
  return s;
});
// 12: «الزق الكتير بيضغط على عروق فتحة الشرج، وده مرتبط بالبواسير»
shot(12, camMove([320, 700, 1.25], [330, 740, 1.45]), function (u, d, t) {
  var v = ease((u - 0.8) / 1.2);
  return paper() + pelSec(320, 520, 1.0, t, { ang: 86, push: 1, veins: v, lab: { anus: ease((u - 0.3) / 0.6), vein: ease((u - 1.6) / 0.6) } }) + nb("البواسير", 330, 900, (u - 2.4) / 0.4, 24);
});
// 13: «يبقى البلدي كسب؟ مش بالظبط»
shot(13, camMove([320, 580, 1.0], [320, 580, 1.04]), function (u, d, t) {
  var lean = u < 1.0 ? ease(u / 0.8) : 1 - ease((u - 1.0) / 0.6) + Math.sin(t * 6) * 0.15 * clamp(u - 1.0);
  var s = paper() + scale2(320, 380, lean, t, function (x, y) { return G(x, y - 50, 0.38, toiletW(0, 120)); }, function (x, y) { return toiletBTop(x, y - 40, 0.45); });
  s += tag("مش بالظبط!", 320, 820, (u - 1.1) / 0.4, ORANGE, 32);
  return s;
});
// 14: «صعب على كبار السن واللي عندهم خشونة في الركبة»
shot(14, camMove([320, 600, 1.0], [300, 620, 1.1]), function (u, d, t) {
  var k = ease((u - 0.4) / 1.4) * 0.55, P = lerpPose(PSTAND, legIK({ tr: -70, ua1: 30, fa1: 10, ua2: 40, fa2: 20, hd: 10 }, [10, 60]), k + 0.05 * Math.sin(t * 5));
  var s = bath(t, {}) + toiletB(300, FY) + man(300, lerp(FY - 236, FY - 170, k), P, { who: "old" });
  var kn = jw(300, lerp(FY - 236, FY - 170, k), MS, P, "K1"); s += cane(420, FY, 1.2);
  s += op(ease((u - 1.0) / 0.4), circle(kn[0], kn[1], 34 + 4 * Math.sin(t * 8), "url(#glowO)", false, 0)) + starsAround(kn[0], kn[1] - 10, t, ease((u - 1.2) / 0.4), 3);
  s += label(kn[0], kn[1], 500, 480, "خشونة", ORANGE, ease((u - 1.6) / 0.6), 26);
  return s;
});
// 15: «الحامل، واللي عامل عملية، واللي بيدوخ لما يقوم فجأة»
shot(15, camMove([320, 580, 1.0], [320, 580, 1.04]), function (u, d, t) {
  var s = paper(), cards = [[530, "الحامل"], [320, "بعد عملية"], [110, "بيدوخ"]];
  cards.forEach(function (c, i) {
    var k = pop((u - 0.2 - i * 0.8) / 0.4); if (k <= 0) return;
    var inner = card(-95, -300, 190, 420, "#f8f2e4");
    if (i === 0) inner += preg(0, 80, 1.2, t);
    if (i === 1) inner += person(0, -40, 1.25, lerpPose(PSTAND, { tr: -80, th1: 92, sh1: 90, th2: 86, sh2: 90, ua1: 60, fa1: 150, ua2: 70, fa2: 160, hd: 14 }, 1), { who: "nw" }) + bandage(10, -80, 1.2);
    if (i === 2) inner += person(0, -40, 1.25, lerpPose(PSTAND, POSE.DIZZY, 0.6 + 0.2 * Math.sin(t * 3)), { who: "sq", eyes: 0 }) + starsAround(4, -170, t, 1, 4);
    s += G(c[0], 520, k, inner + T(c[1], 0, 160, 30, ORANGE, 900));
  });
  return s;
});
// 16: «وأرضيته المبلولة ممكن تتزحلق عليها»
shot(16, camMove([320, 640, 1.05], [320, 680, 1.15]), function (u, d, t) {
  var sl = ease((u - 0.6) / 0.8), P = lerpPose(PSTAND, { tr: -110, th1: 40, sh1: 20, th2: 100, sh2: 110, ua1: -120, fa1: -150, ua2: -60, fa2: -30, hd: -10 }, sl);
  var s = bath(t, { wet: 1 }) + toiletB(330, FY) + man(260 + sl * 30, FY - 236 + sl * 70, P, {});
  s += warnSign(520, 400, 1.3, t) + tag("أرض مبلولة", 520, 520, (u - 1.0) / 0.4, BLUE, 26);
  for (var i = 0; i < 3; i++) { var p = (t * 1.2 + i / 3) % 1; s += op(sl * (1 - p), circle(300 + i * 40, FY - 20 - p * 40, 6, WATER, false, 1.4)); }
  return s;
});
// 17: «والإفرنجي أريح بكتير»
shot(17, camMove([260, 600, 1.05], [260, 610, 1.12]), function (u, d, t) {
  var s = bath(t, {}) + toiletW(220, FY) + man(222, HIPW, lerpPose(PSIT, PRELAX, ease((u - 0.3) / 0.8)), {});
  s += check(430, 420, (u - 1.0) / 0.4) + tag("أريح", 430, 540, (u - 1.3) / 0.4, OKG, 32) + zzz(330, 360, t, 0);
  return s;
});
// 18: «الحل: كرسي صغير تحت رجليك وإنت على الإفرنجي»
shot(18, camMove([300, 620, 1.0], [320, 660, 1.12]), function (u, d, t) {
  var k = ease((u - 0.6) / 0.8), sx = lerp(620, 350, k), P = lerpPose(PSIT, legIK({ tr: -86, ua1: 72, fa1: 4, ua2: 78, fa2: 8, hd: 4 }, [44, (FY - 8 - 80 - HIPW) / MS]), ease((u - 1.4) / 0.6));
  var s = bath(t, {}) + toiletW(220, FY) + stoolBox(sx, FY, 1) + man(222, HIPW, P, {});
  s += label(sx + 40, FY - 60, 500, 600, "كرسي صغير", OLIVE, ease((u - 1.8) / 0.6), 26);
  return s;
});
// 19: «ارفع رجليك لحد ما ركبك تبقى أعلى من وسطك، وميّل لقدام»
shot(19, camMove([300, 620, 1.1], [300, 640, 1.2]), function (u, d, t) {
  var k = ease((u - 1.6) / 0.8), P0 = legIK({ tr: -86, ua1: 72, fa1: 4, ua2: 78, fa2: 8, hd: 4 }, [44, (FY - 8 - 80 - HIPW) / MS]), P = lerpPose(P0, PLEAN, k);
  var s = bath(t, {}) + toiletW(220, FY) + stoolBox(350, FY, 1) + man(222, HIPW, P, {});
  var kn = jw(222, HIPW, MS, P, "K1"); s += line(150, HIPW, 470, HIPW, BLUE, 2.4, ' stroke-dasharray="8 6"') + op(ease((u - 0.4) / 0.4), arrow(kn[0] + 40, HIPW, kn[0] + 40, kn[1], ORANGE, 5, ease((u - 0.4) / 0.6)));
  s += label(kn[0], kn[1], 500, 560, "الركبة أعلى", ORANGE, ease((u - 0.8) / 0.6), 22) + label(222, HIPW, 80, 560, "الوسط", BLUE, ease((u - 0.6) / 0.6), 22);
  s += op(k, arrow(200, 520, 270, 560, OLIVE, 5, k)) + tag("ميّل لقدام", 260, 420, (u - 2.4) / 0.4, OLIVE, 26);
  return s;
});
// 20: «إنت قاعد مرتاح، وعضلتك فاكرة إنك قاعد بلدي»
shot(20, camMove([320, 600, 1.0], [320, 600, 1.04]), function (u, d, t) {
  var s = bath(t, {}) + toiletW(170, FY) + stoolBox(300, FY, 1) + man(172, HIPW, PLEAN, {});

  s += card(340, 160, 280, 400, "#f8f2e4") + clipR(344, 164, 272, 392, pelSec(480, 330, 0.5, t, { ang: 116, relax: 1, arc: 1 }));
  s += angBox("مفتوحة", 480, 530, (u - 0.8) / 0.4) + miniPose(540, 760, PSQUAT, (u - 1.4) / 0.4) + tag("زي البلدي", 540, 830, (u - 1.8) / 0.4, OLIVE, 24);
  return s;
});
// 21: «جامعة أوهايو: ٩٠٪ قالوا إنهم زقوا أقل»
shot(21, camMove([320, 580, 1.0], [320, 580, 1.04]), function (u, d, t) {
  var s = paper() + uniBuilding(320, 330, (pop((u - 0.1) / 0.4)) * 1) + nb("جامعة أوهايو", 320, 390, (u - 0.4) / 0.4, 22);
  for (var i = 0; i < 10; i++) { var on = i < 9 && u > 1.2 + i * 0.12; s += personIcon(95 + (i % 5) * 112, 560 + Math.floor(i / 5) * 140, pop((u - 0.6 - i * 0.05) / 0.3), on ? OKG : PUTTY); }
  var k = ease((u - 1.2) / 1.6); s += R(80, 820, 480, 50, "#ece2cc", 2.4, 25) + (k > 0.02 ? R(80, 820, 480 * 0.9 * k, 50, OKG, 2.4, 25) : "") + T(ar(Math.round(90 * k)) + "٪", 320, 932, 52, OKG, 900);
  return s;
});
// 22: «أول حمام إفرنجي بسيفون سنة ١٥٩٦ لملكة إنجلترا»
shot(22, camMove([320, 600, 1.0], [320, 620, 1.08]), function (u, d, t) {
  var s = R(-600, -600, 1840, 2200, "#efe0bd", 0) + '<rect x="-600" y="-600" width="1840" height="2200" fill="url(#grid)" opacity=".5"/>' + R(-600, FY, 1840, 700, "#cdb98d", 0) + line(-600, FY, 1240, FY, INK, 3);
  s += castle(160, FY, 0.9) + oldToilet(450, FY, t, ease((u - 1.4) / 0.4)) + crown(450, 300, pop((u - 2.2) / 0.4) * 1.3, t) + sparkle(450, 280, t, ease((u - 2.4) / 0.4), 5, 80);
  s += nb("سنة ١٥٩٦", 320, 170, (u - 0.6) / 0.4, 26);
  return s;
});
// 23: «الناس ضحكت عليه، والفكرة ما انتشرتش غير بعد قرنين»
shot(23, camMove([320, 600, 1.0], [320, 600, 1.04]), function (u, d, t) {
  var s = paper(), k = ease((u - 1.6) / 1.6), yr = Math.round(lerp(1596, 1775, k));
  s += laughFig(120, 600, 1.4, t, "#8fa7c4", 0) + laughFig(260, 620, 1.3, t, "#c9965a", 1.3) + bubble("هههه", 190, 280, (u - 0.2) / 0.4, 30, -20);
  s += G(470, 460, 1, card(-110, -140, 220, 260, "#f8f2e4") + R(-110, -140, 220, 56, "#b8483e", 2.6, 14) + T(ar(yr), 0, 50, 64, INK, 900));
  s += tag("قرنين تقريبًا", 470, 820, (u - 2.8) / 0.4, ORANGE, 30);
  return s;
});
