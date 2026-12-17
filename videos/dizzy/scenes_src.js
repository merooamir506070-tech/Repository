// الدوخة لما نقف فجأة: مشهد لكل سطر (0 لـ22)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom].
// رسومات مشتركة: الصالة lroom() + زيزو (person «zizo»)، وجسم زيزو بالأشعة bodyX() (القلب، الشرايين، الأوردة،
// المخ، مستقبلات الضغط، السمانة)، وأوضة النوم bedroom()، والزرافة giraffe().
var FY = 930, ZS = 2.7, SITY = FY - 37 * ZS, STY = FY - 89.6 * ZS, ZX = 190;
var WALLC = "#efe3c8", FLOOR = "#d9c3a0", SOFA = "#7d8f6a", SOFAD = "#64744f", ART = "#c8403a", VEIN = "#4f6fa8", BRAINP = "#eaa6a0", NERVE = "#f2c14e";
function mixC(a, b, k) { k = clamp(k); var A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), r = Math.round(lerp(A >> 16, B >> 16, k)), g = Math.round(lerp((A >> 8) & 255, (B >> 8) & 255, k)), bl = Math.round(lerp(A & 255, B & 255, k)); return "#" + ((1 << 24) + (r << 16) + (g << 8) + bl).toString(16).slice(1); }
function mid(a, b, k) { k = k == null ? 0.5 : k; return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; }
function pathD(P) { return smooth(P); }
function vstroke(P, w, col, o) { return '<path d="' + smooth(P) + '" stroke="' + INK + '" stroke-width="' + f(w + 1.4) + '" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="' + f(o == null ? 1 : o) + '"/><path d="' + smooth(P) + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="' + f(o == null ? 1 : o) + '"/>'; }
function offP(P, d) { return P.map(function (q, i) { var a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [q[0] - dy / l * d, q[1] + dx / l * d]; }); }
function stars3(x, y, t, k, r) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 4; i++) { var a = t * 3 + i * 1.57; s += op(k, star(x + Math.cos(a) * (r || 60), y + Math.sin(a) * (r || 60) * 0.35, 11, "#f2c14e", a * 40)); } return s; }
function vignette(k, cx, cy) { if (k <= 0) return ""; return '<g opacity="' + f(clamp(k)) + '"><rect x="' + f((cx || 320) - 700) + '" y="' + f((cy || 540) - 900) + '" width="1400" height="1800" fill="url(#vig)"/></g>'; }
function earRing(x, y, t, k, side) { if (k <= 0) return ""; var s = ""; for (var i = 0; i < 3; i++) { var p = (t * 1.6 + i / 3) % 1, r = 10 + p * 40; s += op(k * (1 - p), '<path d="M' + f(x + side * r * 0.3) + ' ' + f(y - r) + ' Q' + f(x + side * r * 1.1) + ' ' + f(y) + ' ' + f(x + side * r * 0.3) + ' ' + f(y + r) + '" stroke="' + ORANGE + '" stroke-width="3.5" fill="none" stroke-linecap="round"/>'); } return s; }

// ══ الصالة: حيطة وشباك وتلفزيون وكنبة ══
function sofaBack() {
  return R(40, 600, 290, 270, SOFA, 3, 24) + '<path d="M40 600 h290 v270 h-290 Z" fill="url(#hatch)" opacity=".5"/>' + R(60, 630, 120, 200, "#8b9d77", 2.2, 18) + R(190, 630, 120, 200, "#8b9d77", 2.2, 18);
}
function sofaFront() {
  return R(30, 857, 320, 50, "#8b9d77", 3, 14) + R(20, 760, 50, 150, SOFAD, 3, 16) + R(42, 905, 18, 25, "#5b4a3a", 2) + R(310, 905, 18, 25, "#5b4a3a", 2);
}
function lroom(t, o) {
  o = o || {};
  var s = '<rect x="-600" y="-600" width="1840" height="' + (FY + 600) + '" fill="' + WALLC + '"/><rect x="-600" y="-600" width="1840" height="' + (FY + 600) + '" fill="url(#grid)" opacity=".5"/>';
  s += '<rect x="-600" y="' + FY + '" width="1840" height="900" fill="' + FLOOR + '"/>' + line(-600, FY, 1240, FY, INK, 3);
  s += R(-600, FY - 26, 1840, 26, "#e6d6b6", 2);
  // شباك وستارة
  s += R(400, 170, 180, 240, "#cfe3ee", 3, 6) + line(490, 170, 490, 410, INK, 3) + line(400, 290, 580, 290, INK, 3);
  s += op(0.6, '<circle cx="' + f(560 + Math.sin(t * 0.3) * 6) + '" cy="215" r="22" fill="#fff6d8"/>');
  s += shape("M380 150 C390 260 374 360 386 430 L410 430 C398 360 412 260 404 150 Z", "#d98a5c", true, 2.4) + shape("M576 150 C584 260 570 360 580 430 L604 430 C596 360 610 260 600 150 Z", "#d98a5c", true, 2.4);
  s += R(366, 140, 254, 12, "#8a6a4a", 2, 4);
  // ترابيزة تلفزيون وتلفزيون
  s += R(400, 800, 200, 130, "#9a6a3e", 3, 8) + line(400, 860, 600, 860, INK, 2) + circle(500, 830, 5, INK, false, 0) + circle(500, 890, 5, INK, false, 0);
  s += R(415, 610, 170, 130, "#2d2f33", 4, 8) + R(427, 622, 146, 106, "#4a6b80", 2, 4) + R(485, 740, 30, 60, "#3a3c40", 2);
  var fl = 0.5 + 0.3 * Math.sin(t * 5) + 0.2 * Math.sin(t * 13);
  s += op(fl, R(427, 622, 146, 106, "#9fd0e6", 0, 4)) + op(0.7, '<path d="M430 700 L470 660 L500 690 L530 650 L570 710 L570 728 L430 728 Z" fill="#6f9f5a"/>');
  // صورة على الحيطة
  s += R(110, 250, 150, 110, "#f8f2e4", 3, 4) + '<path d="M120 350 L170 290 L200 320 L220 300 L250 350 Z" fill="#9cc9bd" stroke="' + INK + '" stroke-width="2"/>' + circle(225, 278, 10, "#f2c14e", false, 1.6);
  s += sofaBack();
  return s;
}
// زيزو بيقوم من الكنبة: k من 0 (قاعد) لـ1 (واقف)، وdz بيحوله لوقفة الدوخة
function zPose(k, dz) { var P = lerpPose(POSE.SIT, POSE.STAND, ease(k)); if (dz) P = lerpPose(P, POSE.DIZZY, clamp(dz)); return P; }
function zPos(k) { return [lerp(ZX, ZX + 40, ease(k)), lerp(SITY, STY, ease(k))]; }

// ══ جسم زيزو بالأشعة: نفس هيكل person()، والأعضاء متحطة على المفاصل ══
// o: {k (قد إيه الأشعة)، pool (الدم متجمع تحت)، brain (المخ واخد دم: 1 طبيعي)، hr (سرعة القلب)، sens (الحراس منورين)،
//     up (إشارة من الحراس للمخ 0..1)، down (أوامر من المخ لتحت 0..1)، calf (عصر السمانة)، flow (حركة الدم)، cells (كرات دم)}
function bodyX(x, y, s, P, t, o) {
  o = o || {}; var k = o.k == null ? 1 : o.k, J = joints(P), ax = dir(P.tr), fw = dir(P.tr + 90);
  var at = function (u, v) { return [J.H[0] + ax[0] * u + fw[0] * v, J.H[1] + ax[1] * u + fw[1] * v]; };
  var pool = o.pool || 0, br = o.brain == null ? 1 : o.brain, g = "";
  // هالة أشعة حوالين الجسم
  // المخ
  var bc = add(add(J.C, P.tr, 3), P.tr + 180 + 90, 1.5), brC = mixC("#c9c4bb", BRAINP, br), rot = P.tr + 90 + P.hd;
  g += op(k, '<g transform="translate(' + f(bc[0]) + ' ' + f(bc[1]) + ') rotate(' + f(rot) + ')">' + (br > 0.6 ? '<circle r="' + f(14 * br) + '" fill="url(#glowR)" opacity="' + f((br - 0.6) * 1.2) + '"/>' : "") + '<ellipse cx="-1" cy="-1" rx="8" ry="6" fill="' + brC + '" stroke="' + INK + '" stroke-width="1.1"/><path d="M-7 -3 q2 -3 4 0 q2 3 4 0 q2 -3 4 0 M-5 2 q2 -2 4 0 q2 2 4 0" stroke="' + INK + '" stroke-width=".7" fill="none" opacity=".7"/><ellipse cx="-6" cy="4" rx="2.6" ry="1.8" fill="' + mixC("#bdb6aa", "#d98f88", br) + '" stroke="' + INK + '" stroke-width=".8"/></g>');
  // الشرايين: القلب ← قوس الأورطي ← المخ (السباتي) ← البطن ← الرجلين
  var hp = at(44, 5), arch = [hp, at(50, 4), at(56, 1), at(55, -4), at(48, -6)], down = [at(48, -6), at(30, -6), at(10, -5), at(0, -3)];
  var car = [at(55, 1), at(60, 2.5), mid(at(60, 2.5), J.N), J.N, add(J.N, P.tr, 6)];
  var legA1 = [at(0, -3), mid(J.H, J.K1, 0.5), J.K1, mid(J.K1, J.A1, 0.5), J.A1], legA2 = [at(0, -3), J.K2, J.A2];
  var aw = 1.8 * (1 - 0.25 * pool + 0.25 * (br - 1)), legW = 1.8;
  var legV1 = offP([J.A1, mid(J.K1, J.A1, 0.5), J.K1, mid(J.H, J.K1, 0.5), J.H], -2.6).concat([at(10, 1.5), at(30, 3), at(42, 4)]);
  var vw = 2.2 + 3.2 * pool * (1 - (o.narrow || 0) * 0.6);
  g += op(k * 0.45, vstroke(offP(legA2, 0), 1.4, ART) + vstroke(offP([J.A2, J.K2, J.H], -2.4), 1.8, VEIN));
  if (pool > 0.02) g += op(k * pool, '<ellipse cx="' + f(at(14, 2)[0]) + '" cy="' + f(at(14, 2)[1]) + '" rx="14" ry="14" fill="url(#glowR)"/>' + '<circle cx="' + f(mid(J.K1, J.A1, 0.4)[0]) + '" cy="' + f(mid(J.K1, J.A1, 0.4)[1]) + '" r="16" fill="url(#glowR)"/>' + '<circle cx="' + f(mid(J.H, J.K1)[0]) + '" cy="' + f(mid(J.H, J.K1)[1]) + '" r="14" fill="url(#glowR)"/>');
  g += op(k, vstroke(legV1, vw, VEIN) + vstroke(arch.concat(down.slice(1)), aw + 0.6, ART) + vstroke(legA1, legW, ART) + vstroke(car, aw, ART));
  // كرات الدم ماشية
  if (o.flow !== 0) {
    var nB = Math.round(6 * br);
    g += op(k, flow(car, t, Math.max(1, nB), "#e05a4a", 0.6, 1.3, 1, INK) + flow(arch.concat(down.slice(1)).concat(legA1.slice(1)), t, 10, "#e05a4a", 0.35, 1.3, 1, INK) + flow(legV1, t, 9, "#7d9bd0", 0.25 * (1 - pool * 0.7), 1.3, 1, INK));
  }
  // السمانة
  var cm = mid(J.K1, J.A1, 0.38), back = dir(P.sh1 + 90), cs = 1 + 0.18 * (o.calf || 0) * (0.5 + 0.5 * Math.sin(t * 6)), cc = add(cm, P.sh1 + 90, 2.4);
  if (o.calfShow) g += op(k * o.calfShow, '<ellipse cx="' + f(cc[0]) + '" cy="' + f(cc[1]) + '" rx="' + f(12 / cs) + '" ry="' + f(5.2 * cs) + '" transform="rotate(' + f(P.sh1) + ' ' + f(cc[0]) + ' ' + f(cc[1]) + ')" fill="#c46a5a" stroke="' + INK + '" stroke-width="1" opacity=".85"/>');
  // القلب (بينبض)
  var hb = 1 + 0.16 * Math.max(0, Math.sin(t * (o.hr || 7))) * (1 - 0.4 * pool);
  g += op(k, G(hp[0], hp[1], 0.24 * hb, shape("M0 18 C-30 -4 -26 -26 -12 -26 C-4 -26 0 -18 0 -14 C0 -18 4 -26 12 -26 C26 -26 30 -4 0 18 Z", "#d9463a", false, 4), P.tr + 90 + 20));
  // الحراس (مستقبلات الضغط) في الرقبة وقوس الأورطي
  var r1 = mid(at(60, 2.5), J.N), r2 = at(56, -1);
  if (o.sens) { var pu = 0.6 + 0.4 * Math.sin(t * 8); g += op(o.sens, '<circle cx="' + f(r1[0]) + '" cy="' + f(r1[1]) + '" r="' + f(5 + pu * 3) + '" fill="url(#glowB)"/><circle cx="' + f(r2[0]) + '" cy="' + f(r2[1]) + '" r="' + f(5 + pu * 3) + '" fill="url(#glowB)"/>' + circle(r1[0], r1[1], 2.2, "#7fd0ff", false, 0.9) + circle(r2[0], r2[1], 2.2, "#7fd0ff", false, 0.9)); }
  // إشارة لفوق للمخ
  var nUp = [r2, at(60, 0), r1, J.N, bc];
  if (o.up > 0) { var q = along(nUp, clamp(o.up)); g += '<path d="' + smooth(nUp) + '" stroke="' + NERVE + '" stroke-width="1.4" stroke-dasharray="3 2" fill="none" opacity=".9"/>' + '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="4.5" fill="url(#glowO)"/>' + circle(q[0], q[1], 1.8, "#fff6d8", false, 0.6); }
  // أوامر من المخ لتحت: للقلب وللرجل (في الحبل الشوكي)
  var sp = [bc, J.N, at(58, -9), at(30, -10), at(4, -9)], toH = sp.slice(0, 3).concat([hp]), toL = sp.concat([mid(J.H, J.K1), J.K1, mid(J.K1, J.A1)]);
  if (o.down > 0) {
    g += '<path d="' + smooth(toL) + '" stroke="' + NERVE + '" stroke-width="1.4" stroke-dasharray="3 2" fill="none" opacity=".9"/><path d="' + smooth(toH) + '" stroke="' + NERVE + '" stroke-width="1.4" stroke-dasharray="3 2" fill="none" opacity=".9"/>';
    for (var i = 0; i < 2; i++) { var pp = clamp(o.down - i * 0.25); if (pp <= 0 || pp >= 1) continue; var q1 = along(toH, pp), q2 = along(toL, pp); g += '<circle cx="' + f(q1[0]) + '" cy="' + f(q1[1]) + '" r="4.5" fill="url(#glowO)"/><circle cx="' + f(q2[0]) + '" cy="' + f(q2[1]) + '" r="4.5" fill="url(#glowO)"/>'; }
  }
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}
// نقطة من جسم زيزو في العالم (u, v على الجذع، أو مفصل)
function bpt(x, y, s, P, u, v) { var J = joints(P), ax = dir(P.tr), fw = dir(P.tr + 90); return [x + (J.H[0] + ax[0] * u + fw[0] * v) * s, y + (J.H[1] + ax[1] * u + fw[1] * v) * s]; }
function zizoX(x, y, s, P, t, o) { o = o || {}; var k = o.k == null ? 1 : o.k; return op(1 - 0.55 * k, person(x, y, s, P, { who: "zizo", eyes: o.eyes == null ? 1 : o.eyes })) + bodyX(x, y, s, P, t, o); }
function pressG(x, y, v, t, k, txt) {   // عداد ضغط بإبرة
  k = pop(k == null ? 1 : k); if (k <= 0) return ""; var a = lerp(200, 340, clamp(v)) * Math.PI / 180 + Math.sin(t * 9) * 0.02, g = circle(0, 0, 62, "#f8f2e4", false, 3.4);
  for (var i = 0; i <= 8; i++) { var b = lerp(200, 340, i / 8) * Math.PI / 180; g += line(Math.cos(b) * 46, Math.sin(b) * 46, Math.cos(b) * 56, Math.sin(b) * 56, i < 3 ? ORANGE : INK, 3); }
  g += line(0, 0, Math.cos(a) * 48, Math.sin(a) * 48, ART, 5) + circle(0, 0, 7, INK, false, 0) + T(txt || "الضغط", 0, 36, 20, INK, 800);
  return G(x, y, k, g);
}

// ══ 0: زيزو قاعد قدام التلفزيون، يقوم فجأة، والدنيا تسوّد ونجوم حوالين راسه ══
shot(0, camMove([320, 600, 1.0], [290, 540, 1.1]), function (u, d, t) {
  var k = clamp((u - 0.9) / 0.5), dz = ease((u - 1.6) / 0.6), P = zPose(k, dz), p = zPos(k), sw = dz * Math.sin(t * 3) * 3;
  var s = lroom(t) + G(p[0], p[1], 1, person(0, 0, ZS, P, { who: "zizo", eyes: 1 - 0.7 * dz }), sw) + sofaFront();
  var hd = jw(p[0], p[1], ZS, P, "C");
  s += stars3(hd[0], hd[1] - 40, t, dz, 60);
  s += vignette(0.75 * dz * (0.8 + 0.2 * Math.sin(t * 4)), hd[0], hd[1]);
  s += tag("قومة فجأة!", 470, 470, (u - 1.0) / 0.4, ORANGE, 28);
  return s;
});
// 1: الصورة بتتحول لأشعة: الدم راح فين؟
shot(1, camMove([290, 540, 1.1], [320, 580, 1.0]), function (u, d, t) {
  var P = zPose(1, 0.6), p = zPos(1), s = lroom(t) + sofaFront() + op(0.35, '<rect x="-600" y="-600" width="1840" height="2000" fill="#1d2630"/>');
  s += zizoX(p[0], p[1], ZS, P, t, { k: ease((u - 0.1) / 0.5), pool: 0.5, brain: 0.5 });
  s += qMark(470, 330, (u - 0.4) / 0.4, t, 0.9);
  s += tag("الدم راح فين؟", 460, 470, (u - 0.7) / 0.4, ORANGE, 26);
  return s;
});
// 2: زيزو قاعد بالأشعة: القلب بيضخ ٥ لتر دم في الجسم كله
shot(2, camMove([320, 600, 1.0], [320, 620, 1.04]), function (u, d, t) {
  var P = zPose(0), p = zPos(0), s = lroom(t) + op(0.35, '<rect x="-600" y="-600" width="1840" height="2000" fill="#1d2630"/>');
  s += zizoX(p[0], p[1], ZS, P, t, { k: 1 }) + sofaFront();
  var hp = bpt(p[0], p[1], ZS, P, 44, 5);
  s += label(hp[0], hp[1], 400, 520, "القلب", ART, ease((u - 1.6) / 0.6), 24);
  s += nb("٥ لتر دم", 470, 330, (u - 0.6) / 0.4, 26);
  return s;
});
// 3: قاعد: الدم متوزع بالتساوي (عدادين متساويين للراس والرجلين)
shot(3, camMove([320, 620, 1.04], [320, 600, 1.0]), function (u, d, t) {
  var P = zPose(0), p = zPos(0), s = lroom(t) + op(0.35, '<rect x="-600" y="-600" width="1840" height="2000" fill="#1d2630"/>');
  s += zizoX(p[0], p[1], ZS, P, t, { k: 1 }) + sofaFront();
  var w = 0.04 * Math.sin(t * 3);
  s += pbub(500, 470, (u - 0.4) / 0.4, xcard(-110, -170, 220, 300) + gauge(-45, 20, 0.6 + w, "") + gauge(45, 20, 0.6 - w, "") + T("راس", -45, 100, 22, INK, 800) + T("رجلين", 45, 100, 22, INK, 800));
  s += tag("متوزع بالراحة", 320, 280, (u - 1.4) / 0.4, OLIVE, 26);
  return s;
});
// 4: يقوم: الجاذبية تشد نص لتر لتحت
shot(4, camMove([320, 600, 1.0], [320, 620, 1.03]), function (u, d, t) {
  var k = clamp((u - 0.3) / 0.6), P = zPose(k), p = zPos(k), pool = ease((u - 0.8) / 2.2), s = lroom(t) + op(0.35, '<rect x="-600" y="-600" width="1840" height="2000" fill="#1d2630"/>');
  s += zizoX(p[0], p[1], ZS, P, t, { k: 1, pool: pool, brain: 1 - 0.3 * pool }) + sofaFront();
  if (u > 0.9) s += op(clamp((u - 0.9) / 0.4), arrows(t, 350, 400, 350, 580, 3, BLUE, 40) + T("الجاذبية", 330, 380, 24, BLUE, 800));
  var lg = bpt(p[0], p[1], ZS, P, -40, 0);
  s += label(p[0] + 4, p[1] + 150, 400, 975, "رجليك", BLUE, ease((u - 2.2) / 0.6), 22) + label(bpt(p[0], p[1], ZS, P, 14, 2)[0], bpt(p[0], p[1], ZS, P, 14, 2)[1], 400, 520, "بطنك", BLUE, ease((u - 2.6) / 0.6), 22);
  s += nb("½ لتر", 470, 300, (u - 1.8) / 0.4, 26);
  return s;
});
// 5: في ثواني: ساعة إيقاف
shot(5, camMove([320, 620, 1.03], [320, 600, 1.0]), function (u, d, t) {
  var P = zPose(1), p = zPos(1), s = lroom(t) + op(0.35, '<rect x="-600" y="-600" width="1840" height="2000" fill="#1d2630"/>');
  s += zizoX(p[0], p[1], ZS, P, t, { k: 1, pool: 1, brain: 0.7 }) + sofaFront();
  var fr = clamp(u / Math.max(1, d - 0.2)) * 0.5;
  s += pbub(480, 380, u / 0.4, clockC(0, 0, 80, fr, t, ORANGE) + R(-14, -104, 28, 18, INK, 0, 4) + T("ثواني", 0, 130, 30, ORANGE, 900));
  return s;
});
// 6: كاميرا على القلب: الراجع قليل والقلب بيضخ أضعف
shot(6, camMove([320, 600, 1.0], [250, 470, 1.9]), function (u, d, t) {
  var P = zPose(1), p = zPos(1), s = lroom(t) + op(0.45, '<rect x="-600" y="-600" width="1840" height="2000" fill="#1d2630"/>');
  s += zizoX(p[0], p[1], ZS, P, t, { k: 1, pool: 1, brain: 0.6, hr: 7 }) + sofaFront();
  var hp = bpt(p[0], p[1], ZS, P, 44, 5), vp = bpt(p[0], p[1], ZS, P, 24, 3);
  s += op(ease((u - 0.8) / 0.5), arrow(vp[0] + 30, vp[1] + 40, vp[0] + 30, vp[1] - 10, VEIN, 2.5, 1) + T("راجع قليل", vp[0] + 70, vp[1] + 30, 14, BLUE, 800, "start"));
  s += label(hp[0], hp[1], hp[0] + 80, hp[1] - 50, "القلب", ART, ease((u - 0.4) / 0.6), 12);
  s += tag("بيضخ أقل", hp[0] + 70, hp[1] + 80, (u - 2.0) / 0.4, ORANGE, 15);
  return s;
});
// 7: الضغط بيوطى، والكاميرا تطلع للمخ وهو بيبهت
shot(7, camMove([250, 470, 1.9], [250, 420, 1.7]), function (u, d, t) {
  var P = zPose(1), p = zPos(1), br = 1 - 0.75 * ease((u - 1.6) / 2.0), s = lroom(t) + op(0.45, '<rect x="-600" y="-600" width="1840" height="2000" fill="#1d2630"/>');
  s += zizoX(p[0], p[1], ZS, P, t, { k: 1, pool: 1, brain: br }) + sofaFront();
  var hd = jw(p[0], p[1], ZS, P, "C");
  s += pressG(hd[0] + 110, hd[1] + 110, 0.75 - 0.6 * ease((u - 0.2) / 1.2), t, (u - 0.1) / 0.4, "الضغط");
  s += label(hd[0] + 2, hd[1] - 4, hd[0] - 70, hd[1] - 70, "المخ", BLUE, ease((u - 2.0) / 0.6), 13);
  s += tag("أعلى حاجة", hd[0] + 110, hd[1] - 60, (u - 3.4) / 0.4, ORANGE, 14);
  return s;
});
// 8: المخ ٢٪ من الوزن، بس ٢٠٪ من الأكسجين: دايرتين
function pie(x, y, r, fr, col) { var a = fr * 6.283 - 1.5708, big = fr > 0.5 ? 1 : 0; return circle(x, y, r, "#f8f2e4", false, 3) + (fr > 0.001 ? '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(x) + ' ' + f(y - r) + ' A' + f(r) + ' ' + f(r) + ' 0 ' + big + ' 1 ' + f(x + Math.cos(a) * r) + ' ' + f(y + Math.sin(a) * r) + ' Z" fill="' + col + '" stroke="' + INK + '" stroke-width="2.4"/>' : ""); }
function brainIcon(x, y, s, col) { return G(x, y, s, E(0, 0, 46, 34, col || BRAINP, 3) + '<path d="M-34 -10 q8 -12 16 0 q8 12 16 0 q8 -12 16 0 q8 12 16 0 M-30 12 q8 -10 16 0 q8 10 16 0 q8 -10 16 0" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' + line(0, -34, 0, 30, INK, 2)); }
shot(8, camMove([320, 560, 1.0], [320, 540, 1.05]), function (u, d, t) {
  var s = paper() + brainIcon(320, 250, 1.3 + 0.04 * Math.sin(t * 4));
  var a = ease((u - 0.6) / 1.0), b = ease((u - 2.8) / 1.2);
  s += pbub(170, 560, (u - 0.4) / 0.4, xcard(-130, -150, 260, 330) + pie(0, -20, 90, 0.02 * a, ORANGE) + T("من وزنك", 0, 130, 26, INK, 800));
  s += nb("٢٪", 170, 400, (u - 1.4) / 0.4, 26);
  s += pbub(470, 560, (u - 2.4) / 0.4, xcard(-130, -150, 260, 330) + pie(0, -20, 90, 0.2 * b, BLUE) + T("من الأكسجين", 0, 130, 26, INK, 800));
  s += nb("٢٠٪", 470, 400, (u - 3.6) / 0.4, 26);
  for (var i = 0; i < 5; i++) { var q = (t * 0.5 + i / 5) % 1; s += op(ease((u - 2.8) / 0.4) * Math.sin(q * 3.14), circle(470 + (i - 2) * 30, 830 - q * 90, 10, "#cfe6ef", false, 1.6) + T("O₂", 470 + (i - 2) * 30, 834 - q * 90, 9, BLUE, 800)); }
  return s;
});
// 9: من عين زيزو: الصالة بتلف وتغمق، وزن في الودان
shot(9, camMove([400, 620, 1.1], [400, 620, 1.25]), function (u, d, t) {
  var dk = ease((u - 1.4) / 1.6), rot = Math.sin(t * 1.6) * 6 * (0.3 + dk);
  var s = '<g transform="rotate(' + f(rot) + ' 420 640)">' + lroom(t) + '</g>';
  s += op(0.35 * dk, '<rect x="-600" y="-600" width="1840" height="2000" fill="#3a3530"/>');
  s += vignette(0.4 + 0.6 * dk, 420, 640);
  s += earRing(200, 640, t, ease((u - 3.4) / 0.5), -1) + earRing(640, 640, t, ease((u - 3.4) / 0.5), 1);
  s += tag("دوخة", 420, 380, (u - 0.6) / 0.4, ORANGE, 30);
  s += tag("زززز", 420, 880, (u - 3.6) / 0.4, ORANGE, 26);
  return s;
});
// 10: الحراس: مستقبلات الضغط في الرقبة وجنب القلب
shot(10, camMove([320, 600, 1.0], [250, 420, 2.0]), function (u, d, t) {
  var P = zPose(1), p = zPos(1), s = lroom(t) + op(0.45, '<rect x="-600" y="-600" width="1840" height="2000" fill="#1d2630"/>');
  s += zizoX(p[0], p[1], ZS, P, t, { k: 1, pool: 1, brain: 0.35, sens: ease((u - 1.0) / 0.6) }) + sofaFront();
  var r1 = bpt(p[0], p[1], ZS, P, 64, 3), r2 = bpt(p[0], p[1], ZS, P, 56, -1);
  s += label(r1[0], r1[1], r1[0] + 80, r1[1] - 30, "رقبتك", OLIVE, ease((u - 1.4) / 0.6), 11) + label(r2[0], r2[1], r2[0] + 80, r2[1] + 30, "جنب القلب", OLIVE, ease((u - 1.8) / 0.6), 11);
  s += tag("مستقبلات الضغط", r1[0] + 10, r1[1] + 110, (u - 2.8) / 0.4, BLUE, 14);
  return s;
});
// 11: الحراس يبعتوا إنذار للمخ
shot(11, camMove([250, 420, 2.0], [250, 420, 1.7]), function (u, d, t) {
  var P = zPose(1), p = zPos(1), s = lroom(t) + op(0.45, '<rect x="-600" y="-600" width="1840" height="2000" fill="#1d2630"/>');
  var up = clamp((u - 0.8) / 1.4);
  s += zizoX(p[0], p[1], ZS, P, t, { k: 1, pool: 1, brain: 0.35, sens: 0.6 + 0.4 * Math.sin(t * 10), up: up < 1 ? up : 0 }) + sofaFront();
  var hd = jw(p[0], p[1], ZS, P, "C");
  s += pressG(hd[0] + 110, hd[1] + 130, 0.15, t, (u - 0.1) / 0.4, "وقع!");
  if (up >= 1) s += op(0.6 + 0.4 * Math.sin(t * 14), '<circle cx="' + f(hd[0]) + '" cy="' + f(hd[1]) + '" r="40" fill="url(#glowO)"/>');
  s += tag("إنذار!", hd[0] - 80, hd[1] - 70, (u - 2.2) / 0.4, ORANGE, 16);
  return s;
});
// 12: المخ يرد: القلب أسرع، والعروق في الرجل تضيق
shot(12, camMove([250, 420, 1.7], [320, 580, 1.0]), function (u, d, t) {
  var P = zPose(1), p = zPos(1), dn = clamp((u - 0.3) / 1.4), nar = ease((u - 2.0) / 1.2), s = lroom(t) + op(0.45, '<rect x="-600" y="-600" width="1840" height="2000" fill="#1d2630"/>');
  s += zizoX(p[0], p[1], ZS, P, t, { k: 1, pool: 1 - 0.4 * nar, narrow: nar, brain: 0.4 + 0.2 * nar, hr: lerp(7, 11, ease((u - 1.2) / 0.6)), down: dn < 1 ? dn * 1.25 : 0 }) + sofaFront();
  var bpm = counter(u, 1.2, 2.2, 70, 100);
  s += pbub(460, 380, (u - 1.1) / 0.4, xcard(-100, -60, 200, 120) + heart(-50, 0, 1.1 + 0.12 * Math.max(0, Math.sin(t * 11)), "#d9463a") + T(ar(bpm), 30, 14, 40, INK, 900) + T("نبضة", 30, 44, 18, GREY, 800));
  var lg = bpt(p[0], p[1], ZS, P, -30, 0);
  s += tag("العروق بتضيق", 440, 780, (u - 2.2) / 0.4, OLIVE, 22);
  return s;
});
// 13: السمانة بتعصر العروق: القلب التاني
shot(13, camMove([320, 580, 1.0], [230, 800, 1.8]), function (u, d, t) {
  var P = zPose(1), p = zPos(1), sq = ease((u - 0.6) / 0.6), s = lroom(t) + op(0.45, '<rect x="-600" y="-600" width="1840" height="2000" fill="#1d2630"/>');
  s += zizoX(p[0], p[1], ZS, P, t, { k: 1, pool: 0.6 - 0.3 * sq, narrow: 0.6, brain: 0.6, calf: sq, calfShow: ease((u - 0.3) / 0.5) }) + sofaFront();
  var J = joints(P), cm = [p[0] + mid(J.K1, J.A1, 0.38)[0] * ZS, p[1] + mid(J.K1, J.A1, 0.38)[1] * ZS];
  for (var i = 0; i < 3; i++) { var q = (t * 0.8 + i / 3) % 1; s += op(sq * Math.sin(q * 3.14), arrow(cm[0] + 30, cm[1] + 40 - q * 60, cm[0] + 30, cm[1] + 10 - q * 60, ART, 2.4, 1)); }
  s += label(cm[0] - 10, cm[1], cm[0] - 70, cm[1] - 60, "السمانة", OLIVE, ease((u - 0.5) / 0.6), 12);
  s += tag("القلب التاني", cm[0] + 60, cm[1] + 110, (u - 2.6) / 0.4, ORANGE, 14);
  return s;
});
// 14: كام ثانية: الدم يرجع للمخ، والنجوم بتختفي
shot(14, camMove([320, 600, 1.0], [320, 580, 1.04]), function (u, d, t) {
  var P = zPose(1), p = zPos(1), rec = ease((u - 0.4) / 2.2), s = lroom(t) + op(0.35, '<rect x="-600" y="-600" width="1840" height="2000" fill="#1d2630"/>');
  s += zizoX(p[0], p[1], ZS, P, t, { k: 1, pool: 0.5 * (1 - rec), narrow: 0.6, brain: 0.35 + 0.65 * rec, calf: 0.4 }) + sofaFront();
  var hd = jw(p[0], p[1], ZS, P, "C");
  s += stars3(hd[0], hd[1] - 40, t, 1 - rec, 60);
  s += pbub(460, 380, (u - 0.2) / 0.4, clockC(0, 0, 70, 0.1 + 0.15 * clamp(u / 2.6), t, ORANGE) + R(-12, -92, 24, 16, INK, 0, 4));
  s += nb("كام ثانية", 460, 510, (u - 0.6) / 0.4, 22);
  s += check(460, 640, (u - 2.8) / 0.4);
  return s;
});
// 15: تلات حاجات بتخليها أوحش: مية ناقصة، نوم طويل، دش سخن
function glassC(x, y, s, lvl) { return G(x, y, s, (lvl > 0 ? '<path d="M' + f(-30 + 4 * (1 - lvl)) + ' ' + f(50 - 100 * lvl) + ' L' + f(30 - 4 * (1 - lvl)) + ' ' + f(50 - 100 * lvl) + ' L26 50 L-26 50 Z" fill="#9fd0e6"/>' : "") + '<path d="M-34 -54 L34 -54 L26 50 L-26 50 Z" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + line(-20, -40, -16, 30, "#fff", 3)); }
function bedIcon(x, y, s, t) { return G(x, y, s, R(-70, 0, 140, 34, "#cfe3ee", 3, 6) + R(-74, 34, 148, 18, "#9a6a3e", 2.6, 4) + R(-74, -30, 14, 82, "#9a6a3e", 2.4, 3) + E(-40, -6, 22, 12, "#f8f2e4", 2.4) + circle(-30, -22, 14, SKINB, false, 2.2) + zzz(-10, -40, t, 1, BLUE)); }
function showerIcon(x, y, s, t) { var g = R(-6, -70, 12, 60, "#c9ccd0", 2.4, 4) + shape("M-30 -14 L30 -14 L22 0 L-22 0 Z", "#c9ccd0", false, 2.4); for (var i = 0; i < 6; i++) { var q = (t * 2 + i / 6) % 1; g += line(-18 + i * 7, 6 + q * 60, -18 + i * 7, 14 + q * 60, "#7fb6d6", 4); } for (var j = 0; j < 3; j++) { var p = (t * 0.6 + j / 3) % 1; g += op(1 - p, '<path d="M' + f(-30 + j * 30) + ' ' + f(70 - p * 120) + ' q10 -14 0 -28 q-10 -14 0 -28" stroke="' + GREY + '" stroke-width="3" fill="none"/>'); } return G(x, y, s, g); }
shot(15, camMove([320, 560, 1.0], [320, 560, 1.05]), function (u, d, t) {
  var s = paper();
  s += pbub(320, 260, (u - 0.6) / 0.4, xcard(-150, -120, 300, 210) + glassC(-50, -10, 0.9, 0.08 + 0.03 * Math.sin(t * 3)) + T("ناقص", 70, -10, 26, ORANGE, 900) + T("مية", 70, 30, 26, BLUE, 900));
  s += pbub(320, 520, (u - 2.0) / 0.4, xcard(-150, -120, 300, 210) + bedIcon(-40, -10, 0.85, t) + T("نوم", 90, -10, 26, BLUE, 900) + T("طويل", 90, 30, 26, ORANGE, 900));
  s += pbub(320, 780, (u - 3.4) / 0.4, xcard(-150, -120, 300, 210) + showerIcon(-60, -10, 0.9, t) + T("دش", 70, -10, 26, BLUE, 900) + T("سخن", 70, 30, 26, ORANGE, 900));
  return s;
});
// 16: قطاعين في عرق: دم أقل، والسخونية بتوسع العرق والدم يتجمع
function vesselSec(x, y, w, h, n, t, hot) {
  var g = R(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28, "#e7b9a4", 2.6, h / 2 + 14) + R(-w / 2, -h / 2, w, h, "#f6e2d6", 2.4, h / 2);
  for (var i = 0; i < n; i++) { var px = ((hash(i) * w + t * 50) % w) - w / 2, py = (hash(i + 5) - 0.5) * (h - 26) + (hot ? h * 0.18 * hash(i + 9) : 0); g += E(px, py, 11, 7, "#d9463a", 1.4); }
  return G(x, y, 1, g);
}
shot(16, camMove([320, 560, 1.0], [320, 560, 1.04]), function (u, d, t) {
  var s = paper(), wide = ease((u - 3.2) / 1.2);
  s += pbub(320, 300, (u - 0.2) / 0.4, xcard(-260, -150, 520, 290) + vesselSec(0, -10, 420, 90, 6, t) + glassC(-200, -100, 0.4, 0.1));
  s += tag("دم أقل", 320, 180, (u - 1.0) / 0.4, ORANGE, 26);
  s += pbub(320, 700, (u - 2.6) / 0.4, xcard(-260, -170, 520, 330) + vesselSec(0, 0, 420, lerp(90, 150, wide), 14, t, 1) + showerIcon(-200, -110, 0.45, t));
  for (var i = 0; i < 4; i++) s += op(wide, arrow(140 + i * 60, 640 - 70 * wide, 140 + i * 60, 600 - 70 * wide, ORANGE, 2.4, 1) + arrow(140 + i * 60, 760 + 70 * wide, 140 + i * 60, 800 + 70 * wide, ORANGE, 2.4, 1));
  s += tag("السخونية بتوسّع", 320, 940, (u - 3.6) / 0.4, ORANGE, 24);
  return s;
});
// 17: أوضة النوم: نايم ← يقعد على طرف السرير ← يحرك رجليه ← يقف
var BDS = 2.3, BEDT = 868;
function bedroom(t) {
  var s = '<rect x="-600" y="-600" width="1840" height="' + (FY + 600) + '" fill="#e6dcc8"/><rect x="-600" y="-600" width="1840" height="' + (FY + 600) + '" fill="url(#grid)" opacity=".5"/><rect x="-600" y="' + FY + '" width="1840" height="900" fill="' + FLOOR + '"/>' + line(-600, FY, 1240, FY, INK, 3);
  s += R(420, 190, 140, 170, "#2c3550", 3, 6) + circle(510, 240, 20, "#f4efe0", false, 2) + line(490, 190, 490, 360, INK, 2);
  s += R(50, 640, 40, 290, "#9a6a3e", 3, 6) + R(60, BEDT, 420, 34, "#f8f2e4", 3, 10) + R(60, BEDT + 34, 420, 26, "#9a6a3e", 3, 4) + R(70, BEDT + 60, 16, FY - BEDT - 60, "#7a5232", 2) + R(454, BEDT + 60, 16, FY - BEDT - 60, "#7a5232", 2);
  s += E(150, BEDT - 14, 56, 18, "#f4efe0", 2.6);
  return s;
}
shot(17, camMove([320, 600, 1.0], [320, 600, 1.04]), function (u, d, t) {
  var a = ease((u - 0.6) / 1.0), b = ease((u - 4.6) / 0.8), P = lerpPose(POSE.LIE, POSE.SIT, a);
  var pump = clamp((u - 3.2) / 0.3) * (1 - b); if (pump > 0) P.sh1 += Math.sin(t * 9) * 14, P.sh2 += Math.sin(t * 9 + 3) * 14;
  P = lerpPose(P, POSE.STAND, b);
  var x = lerp(lerp(300, 400, a), 450, b), y = lerp(lerp(BEDT - 12 * BDS, FY - 37 * BDS, a), FY - 89.6 * BDS, b);
  var s = bedroom(t) + person(x, y, BDS, P, { who: "zizo", eyes: 1 });
  var it = function (n, yy, txt, k) { return callout(n, 260, yy, k) + op(clamp(k / 0.4), T(txt, 130, yy + 9, 26, OLIVE, 900, "middle")); };
  s += it("١", 230, "اقعد على الطرف", (u - 1.0) / 0.4) + it("٢", 300, "حرك رجليك", (u - 3.0) / 0.4) + it("٣", 370, "قوم بالراحة", (u - 4.6) / 0.4);
  s += op(1 - b, pbub(400, 560, (u - 1.6) / 0.4, clockC(0, 0, 40, clamp((u - 1.6) / 1.6) * 0.4, t, OLIVE)));
  return s;
});
// 18: يشرب كوباية مية
shot(18, camMove([300, 600, 1.0], [260, 460, 1.3]), function (u, d, t) {
  var P = lerpPose(POSE.STAND, POSE.PHONE, ease(u / 0.5)), x = 230, y = STY, s = lroom(t);
  s += person(x, y, ZS, P, { who: "zizo", eyes: 0.4 }) + sofaFront();
  var w = jw(x, y, ZS, P, "W1");
  s += G(w[0] + 8, w[1] - 10, 1, glassC(0, 0, 0.5, 0.8 - 0.5 * clamp(u / 1.6)), -25);
  for (var i = 0; i < 3; i++) { var q = (t * 0.7 + i / 3) % 1; s += op(Math.sin(q * 3.14), dropS(430 + i * 50, 420 - q * 60, 0.6, "#9fd0e6")); }
  s += tag("اشرب مية", 390, 300, (u - 0.4) / 0.4, BLUE, 28);
  return s;
});
// 19: عند الدكتور: لو الدوخة بتتكرر أو بيغمى عليك
function clinic(t) { var s = '<rect x="-600" y="-600" width="1840" height="' + (FY + 600) + '" fill="#dfe9e6"/><rect x="-600" y="-600" width="1840" height="' + (FY + 600) + '" fill="url(#grid)" opacity=".5"/><rect x="-600" y="' + FY + '" width="1840" height="900" fill="#c9d3cf"/>' + line(-600, FY, 1240, FY, INK, 3); s += R(250, 180, 140, 140, "#f8f2e4", 3, 8) + R(305, 200, 30, 100, ART, 0) + R(270, 235, 100, 30, ART, 0); return s; }
shot(19, camMove([320, 600, 1.0], [320, 580, 1.05]), function (u, d, t) {
  var s = clinic(t), dz = 0.6 + 0.4 * Math.sin(t * 2);
  s += person(170, STY, ZS, lerpPose(POSE.STAND, POSE.DIZZY, dz), { who: "zizo", eyes: 0.6 });
  s += person(490, STY, ZS, POSE.STAND, { who: "fikri", coat: 1, flip: 1 });
  var hd = jw(170, STY, ZS, POSE.DIZZY, "C");
  s += stars3(hd[0], hd[1] - 40, t, 1, 50);
  s += tag("بتتكرر؟", 170, 340, (u - 0.6) / 0.4, ORANGE, 26);
  s += warnSign(560, 380, 1.0, t) + tag("دكتور", 490, 1000, (u - 3.4) / 0.4, OLIVE, 26);
  return s;
});
// ══ الزرافة من الجنب، وشها لليمين. (x, y) = نص الجسم. o: {neck (زاوية الرقبة: 60 فوق، -55 بتشرب)، splay، xray، tight} ══
var GIR = "#e8b25a", GIRS = "#9a5a2a";
function gLeg(x0, y0, x1, y1, w) { return '<path d="M' + f(x0) + ' ' + f(y0) + ' L' + f(x1) + ' ' + f(y1) + '" stroke="' + INK + '" stroke-width="' + f(w + 4) + '" stroke-linecap="round"/><path d="M' + f(x0) + ' ' + f(y0) + ' L' + f(x1) + ' ' + f(y1) + '" stroke="' + GIR + '" stroke-width="' + w + '" stroke-linecap="round"/>' + R(x1 - w / 2 - 1, y1 - 6, w + 2, 14, "#3a2a20", 2, 3); }
function giraffe(x, y, s, t, o) {
  o = o || {}; var na = (o.neck == null ? 60 : o.neck) * Math.PI / 180, sp = o.splay || 0, by = sp * 60, g = "";
  var GL = 250, nb0 = [72, -26 + by], L = 230, ne = [nb0[0] + Math.cos(na) * L, nb0[1] - Math.sin(na) * L];
  // رجلين بعاد
  g += gLeg(-58, 20 + by, -66 - sp * 20, GL, 15) + gLeg(48, 20 + by, 60 + sp * 60, GL, 15);
  // ديل
  g += '<path d="M-92 ' + f(-8 + by) + ' q-16 40 -10 90" stroke="' + INK + '" stroke-width="4" fill="none"/>' + E(-102, 84 + by, 5, 12, "#3a2a20", 1.6);
  // جسم
  g += '<path d="M-96 ' + f(-10 + by) + ' C-96 ' + f(-50 + by) + ' 40 ' + f(-64 + by) + ' 90 ' + f(-40 + by) + ' C110 ' + f(-24 + by) + ' 104 ' + f(30 + by) + ' 70 ' + f(40 + by) + ' L-70 ' + f(40 + by) + ' C-96 ' + f(40 + by) + ' -100 ' + f(20 + by) + ' -96 ' + f(-10 + by) + ' Z" fill="' + GIR + '" stroke="' + INK + '" stroke-width="3"/>';
  for (var i = 0; i < 9; i++) { var sx = -70 + (i % 5) * 36 + (Math.floor(i / 5) % 2) * 18, sy = -28 + Math.floor(i / 5) * 34 + by; g += shape("M" + f(sx - 12) + " " + f(sy - 8) + " L" + f(sx + 6) + " " + f(sy - 12) + " L" + f(sx + 13) + " " + f(sy + 2) + " L" + f(sx + 2) + " " + f(sy + 12) + " L" + f(sx - 12) + " " + f(sy + 6) + " Z", GIRS, false, 1.2); }
  // رقبة
  var nx = Math.cos(na), ny = -Math.sin(na), px = -ny, py = nx, w0 = 26, w1 = 12;
  var nd = "M" + f(nb0[0] + px * w0) + " " + f(nb0[1] + py * w0) + " L" + f(ne[0] + px * w1) + " " + f(ne[1] + py * w1) + " L" + f(ne[0] - px * w1) + " " + f(ne[1] - py * w1) + " L" + f(nb0[0] - px * w0 - 10) + " " + f(nb0[1] - py * w0 + 6) + " Z";
  g += '<path d="' + nd + '" fill="' + GIR + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
  for (var j = 1; j < 6; j++) { var q = j / 6, cx = lerp(nb0[0], ne[0], q), cy = lerp(nb0[1], ne[1], q), ww = lerp(w0, w1, q) * 0.5; g += shape("M" + f(cx - nx * 9 - px * ww * 0.3) + " " + f(cy - ny * 9 - py * ww * 0.3) + " L" + f(cx + nx * 9) + " " + f(cy + ny * 9) + " L" + f(cx + px * ww * 0.7) + " " + f(cy + py * ww * 0.7) + " Z", GIRS, false, 1); }
  // عُرف
  g += '<path d="M' + f(nb0[0] - px * w0 - 4) + ' ' + f(nb0[1] - py * w0) + ' L' + f(ne[0] - px * w1) + ' ' + f(ne[1] - py * w1) + '" stroke="#8a4a22" stroke-width="7" stroke-linecap="round"/>';
  // راس
  var ha = (o.neck == null ? 60 : o.neck) < 0 ? 70 : -10 + Math.sin(t * 1.5) * 4;
  g += '<g transform="translate(' + f(ne[0]) + ' ' + f(ne[1]) + ') rotate(' + f(ha) + ')">' + '<path d="M-14 -16 C10 -22 46 -10 54 4 C58 14 48 20 36 18 L-8 14 C-20 10 -22 -10 -14 -16 Z" fill="' + GIR + '" stroke="' + INK + '" stroke-width="3"/>' + line(-6, -18, -10, -38, INK, 5) + circle(-10, -40, 5, "#3a2a20", false, 1.6) + line(4, -18, 2, -38, INK, 5) + circle(2, -40, 5, "#3a2a20", false, 1.6) + E(-16, -10, 12, 5, GIR, 2) + circle(14, -6, 4, INK, false, 0) + circle(48, 8, 2.4, INK, false, 0) + '</g>';
  // رجلين قريبين
  var lt = o.tight || 0;
  g += gLeg(-44, 24 + by, -50 - sp * 20, GL, 17) + gLeg(62, 24 + by, 82 + sp * 70, GL, 17);
  if (lt > 0) { for (var m = 0; m < 6; m++) { var yy = 80 + m * 26; g += op(lt, line(lerp(62, 82 + sp * 70, (yy - 24 - by) / (GL - 24 - by)) - 12, yy, lerp(62, 82 + sp * 70, (yy - 24 - by) / (GL - 24 - by)) + 12, yy - 6, BLUE, 3) + line(lerp(-44, -50 - sp * 20, (yy - 24 - by) / (GL - 24 - by)) - 12, yy, lerp(-44, -50 - sp * 20, (yy - 24 - by) / (GL - 24 - by)) + 12, yy - 6, BLUE, 3)); } }
  // أشعة: القلب والشريان والمخ
  if (o.xray) {
    var hx = 58, hy = 8 + by, hb = 1 + 0.15 * Math.max(0, Math.sin(t * 6)), br = add(ne, 0, 0);
    g += op(o.xray, '<path d="M' + f(hx) + ' ' + f(hy) + ' L' + f(nb0[0]) + ' ' + f(nb0[1]) + ' L' + f(ne[0]) + ' ' + f(ne[1]) + '" stroke="' + ART + '" stroke-width="5" fill="none" stroke-linecap="round"/>' + flow([[hx, hy], nb0, ne], t, 6, "#e05a4a", 0.6, 3, 1, INK) + G(hx, hy, 0.6 * hb, shape("M0 18 C-30 -4 -26 -26 -12 -26 C-4 -26 0 -18 0 -14 C0 -18 4 -26 12 -26 C26 -26 30 -4 0 18 Z", "#d9463a", false, 3)) + E(ne[0] + 6, ne[1] - 6, 12, 9, BRAINP, 2));
  }
  return { svg: G(x, y, s, g), head: [x + ne[0] * s, y + ne[1] * s], heart: [x + 58 * s, y + (8 + by) * s] };
}
function savanna(t) {
  var s = '<rect x="-600" y="-600" width="1840" height="2000" fill="#f3e2b8"/>' + op(0.8, '<circle cx="520" cy="200" r="60" fill="url(#glowW)"/>') + circle(520, 200, 34, "#f2c14e", false, 2.6);
  s += '<path d="M-600 760 C-200 720 200 740 1240 730 L1240 2000 L-600 2000 Z" fill="#d9c38a" stroke="' + INK + '" stroke-width="2.4"/>';
  s += R(-30, 620, 18, 150, "#7a5232", 2.4) + E(-20, 610, 80, 26, "#7d8f6a", 2.6) + E(10, 590, 50, 18, "#8b9d77", 2.2);
  for (var i = 0; i < 6; i++) s += line(-600 + ((i * 240 + t * 10) % 1800), 880 + i * 10, -580 + ((i * 240 + t * 10) % 1800), 870 + i * 10, OLIVE, 3);
  return s;
}
// 20: الزرافة: مخها أعلى من قلبها بحوالي مترين
shot(20, camMove([320, 600, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var gf = giraffe(250, 620, 1.15, t, { neck: 62, xray: ease((u - 1.0) / 0.6) }), s = savanna(t) + gf.svg;
  var a = ease((u - 1.8) / 1.0), x0 = 520, y0 = gf.heart[1], y1 = gf.head[1];
  if (a > 0) { s += line(gf.heart[0], y0, x0 + 10, y0, INK, 1.6, ' stroke-dasharray="6 5"') + line(gf.head[0], y1, x0 + 10, y1, INK, 1.6, ' stroke-dasharray="6 5"'); s += arrow(x0, y0, x0, lerp(y0, y1, a), ORANGE, 4, 1) + arrow(x0, lerp(y0, y1, a), x0, y0, ORANGE, 4, 1); }
  s += nb("٢ متر", 560, (y0 + y1) / 2, (u - 2.6) / 0.4, 22);
  s += label(gf.heart[0], gf.heart[1], 120, 960, "القلب", ART, ease((u - 1.2) / 0.6), 22) + label(gf.head[0] + 6, gf.head[1] - 6, 140, 240, "المخ", BLUE, ease((u - 1.4) / 0.6), 22);
  return s;
});
// 21: ضغطها ضعف ضغطنا، وجلد رجليها مشدود، تنزل تشرب وترفع راسها من غير دوخة
shot(21, camMove([320, 600, 1.0], [320, 580, 1.04]), function (u, d, t) {
  var dn = ease((u - 2.6) / 1.0) - ease((u - 4.6) / 1.0), gf = giraffe(190, 620, 1.15, t, { neck: lerp(62, -50, dn), splay: dn, xray: 1 - ease((u - 2.4) / 0.4), tight: ease((u - 1.6) / 0.5) });
  var s = savanna(t) + E(450, 905, 110, 22, "#9fd0e6", 2.4) + gf.svg;
  s += pressG(140, 280, 0.95, t, (u - 0.2) / 0.4, "ضعف");
  s += tag("شراب طبي", 380, 1000, (u - 1.8) / 0.4, BLUE, 24);
  s += check(470, 300, (u - 5.6) / 0.4);
  return s;
});
// 22: «ولو وصلت لحد هنا متنساش تدوس لايك وتابعنا»: كارت الصفحة، ولايك، والإيد بتدوس «متابعة»
shot(22, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 1.9, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.0) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.1) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
