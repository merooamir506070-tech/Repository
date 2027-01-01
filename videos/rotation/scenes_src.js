// ══ المشاهد (نفس ترتيب script.txt) ══
// 0: الرجل بتلف تحت كشاف العمليات، وبعدين الراجل يصحى في السرير، وبعدين يشوف رجله بالعكس
shot(0, function (u, d) { var c = cue(0, "لقى") - 0.1, e = cue(0, "راجل") - 0.1; if (u < e) return [320, 530, lerp(1.0, 1.1, u / e)]; if (u < c) return [320, lerp(470, 500, (u - e) / (c - e)), lerp(1.0, 1.1, (u - e) / (c - e))]; var k = ease((u - c) / 1.2); return [320, lerp(540, 560, k), lerp(1.0, 1.1, k)]; }, function (u, d, t) {
  var c = cue(0, "لقى") - 0.1, b = cue(0, "بالعكس"), e = cue(0, "راجل") - 0.1, S;
  if (u < e) { var q = ease((u - 0.25) / 1.1); S = disc("#2f5d66", "#3f7680", 620) + '<path d="M210 130 L430 130 L640 1100 H0 Z" fill="#fff3c8" opacity=".28"/>' + legR(320, 330, 0.95, t, { lift: 1, rot: 180 * q, join: 1, scar: 1, mid: 1, foot: 8 * Math.sin(t * 3) }) + P_("M320 -60 V50", INK, 24) + P_("M320 -60 V50", METAL, 15) + shape("M190 120 C200 30 440 30 450 120 Z", "#dfe6e8", true, 4.4) + E(320, 120, 130, 24, "#fff6cf", 4.4);
    return S + '<ellipse cx="320" cy="560" rx="150" ry="36" fill="none" stroke="' + INK + '" stroke-width="15" stroke-dasharray="360 240" stroke-dashoffset="' + f(-t * 420) + '"/><ellipse cx="320" cy="560" rx="150" ry="36" fill="none" stroke="#ffcf3a" stroke-width="8" stroke-dasharray="360 240" stroke-dashoffset="' + f(-t * 420) + '"/>' + qMark(510, 420, (u - 0.5) / 0.3, t, 1); }
  u -= e; c -= e; b -= e;
  if (u < c) { S = plainW("#c9dcdc") + R(60, 90, 520, 1400, "#8fa9ad", 5, 30) + R(84, 116, 472, 1400, "#f2f0e8", 4, 20) + shape("M130 170 C240 140 400 140 510 170 C540 250 540 400 510 470 C400 500 240 500 130 470 C100 400 100 250 130 170 Z", "#ffffff", true, 4.4);
    S += rBust(320, 340, 1.0, t, { mood: u < 0.55 ? "sleep" : u < 1.1 ? "sleepy" : "calm", look: [0, 6] }) + shape("M70 640 C200 610 440 610 570 640 L590 1500 H50 Z", "#7fb0b8", true, 4.4) + shape("M70 640 C200 610 440 610 570 640 L572 700 C440 672 200 672 68 700 Z", "#e9f2f2", false, 4.4) + P_("M200 740 C220 860 190 980 210 1100 M440 740 C420 860 450 980 430 1100", "#5f929b", 6);
    return S + R(548, 190, 10, 260, METAL, 3) + shape("M520 190 h66 v110 c0 30 -66 30 -66 0 Z", "#dff0f4", false, 4.4) + R(524, 240 + 10 * Math.sin(t), 58, 50, "#a9d3de", 0) ; }
  var k = ease((u - c) / 0.5), v = u - c; S = wardW(t) + R(-300, 560, 420, 120, "#f2f0e8", 4.4, 14) + R(-300, 680, 420, 40, "#8fa9ad", 4.4) + R(60, 720, 26, 200, "#8fa9ad", 4.4);
  S += legK(415, 250, 0.82, t, 0, { sk: "#e2ac86", sd: "#c78e69" }) + legR(255, 250, 0.82, t, { lift: 1, rot: 180, join: 1, scar: 1, mid: 1, foot: 16 + 10 * Math.sin(t * 2.4) });
  S += shape("M-60 " + f(200 + 900 * k) + " H700 V1400 H-60 Z", "#7fb0b8", true, 4.4);
  if (u > b - 0.15) S += arcA(225, 590, 120, 60, 170, ease((u - b + 0.15) / 0.4)) + ouch(226, 590, 0, t, 0);
  return S + pbub(480, 330, (v - 0.15) / 0.3, lens(0, 0, 118, G(0, 14, 0.92, face(0, 0, 1, t, { mood: "oh", look: [-9, 12] })), "#f3dfb4"));
});
// 1: الدكتور بيطمنه، وفقاعة الراجل بيجري
shot(1, function (u, d) { var k = ease((u - cue(1, "ويخلوه") + 0.3) / 0.9); return [320, lerp(560, 520, k), lerp(1.0, 1.06, k)]; }, function (u, d, t) {
  var a = cue(1, "ويخلوه") - 0.2, S = wardW(t) + docB(185, 580, 1.0, t, { mood: "talk", turn: 12, look: [8, 4] }) + rBust(480, 800, 0.8, t, { mood: u > a ? "smile" : "worry", look: [-8, -8] });
  S += pbub(420, 290, (u - a) / 0.35, lens(0, 0, 180, '<rect x="-200" y="90" width="400" height="140" fill="#8fbf7a"/>' + P_("M-200 90 H200", INK, 4) + [0, 1, 2].map(function (i) { return P_("M" + f(wrap(-t * 320 + i * 140, -210, 210)) + " 130 h60", "#fff", 7); }).join("") + rMan(-6, 0 - 5 * Math.abs(Math.sin(t * 8)), 0.62, t, Object.assign(runP(t * 8), { pros: "F", f: { mood: "happy" } })), "#cfe8f2"));
  return S;
});
// 2: رجل مقلوبة تمشي أحسن؟
shot(2, camMove([320, 520, 1.15], [310, 560, 1.42]), function (u, d, t) {
  var S = disc("#d9d3e6", "#e9e4f1", 580), a = 20 + 26 * Math.sin(t * 3.4);
  S += legR(360, 250, 0.95, t, { lift: 1, rot: 180, join: 1, scar: 1, mid: 1, foot: a });
  return S + qMark(478, 440, (u - 0.25) / 0.3, t, 0.9) + qMark(470, 660, (u - cue(2, "مقلوبة")) / 0.3, t + 1, 0.7) + qMark(180, 400, (u - cue(2, "تمشي")) / 0.3, t + 2, 0.75);
});
// 3: الورم في عظمة الفخذ
shot(3, function (u, d) { var k = ease((u - cue(3, "سرطان") + 0.3) / 1.3); return [lerp(320, 320, k), lerp(520, 470, k), lerp(0.95, 1.5, k)]; }, function (u, d, t) {
  var a = cue(3, "سرطان"), k = ease((u - a + 0.2) / 1.0), S = disc("#cfe2ea", "#e4f0f3", 540);
  S += legR(300, 210, 0.85, t, { see: ease((u - 0.1) / 0.6), tumor: 0.2 * clamp(u / 0.5) + 0.85 * k });
  return S + tag("سرطان في العضم", 335, 340, nk(u, 3, "سرطان"), RED_, 30) + tag("الركبة", 430, 545, nk(u, 3, "الركبة"), BLUE, 28);
});
// 4: الكيماوي مش كفاية، والجزء يتحدد
shot(4, camMove([320, 530, 1.0], [320, 520, 1.12]), function (u, d, t) {
  var a = cue(4, "لازم") - 0.1, S = disc("#cfe2ea", "#e4f0f3", 540), dr = wrap(t * 1.3, 0, 1);
  S += legR(370, 210, 0.85, t, { see: 1, tumor: 1 - 0.15 * ease(u / a) + 0.12 * ease((u - a) / 0.5), rings: clamp((u - a) / 0.9), hot: ease((u - a - 0.5) / 0.5) * (0.75 + 0.25 * Math.sin(t * 6)) });
  S += G(125, 360, 1, P_("M0 -140 V-112", INK, 8) + shape("M-62 -112 H62 V60 C62 100 -62 100 -62 60 Z", "#eef7f8", false, 4.4) + shape("M-58 " + f(-50 + 30 * clamp(u / d)) + " H58 V58 C58 94 -58 94 -58 58 Z", "#f0c05a", false, 3) + R(-46, -96, 92, 40, "#fffdf6", 3, 5) + T("كيماوي", 0, -68, 25, INK, 800) + P_("M0 90 V116", INK, 8) + R(-13, 116, 26, 56, "#eef7f8", 4, 6) + circle(0, 126 + 36 * dr, 6, "#f0a82a", false, 2) + P_("M0 172 C0 300 60 330 190 250", INK, 9) + P_("M0 172 C0 300 60 330 190 250", "#f0c05a", 4.5));
  return S + noX(125, 375, 74, (u - cue(4, "مش") + 0.1) / 0.3) + tag("الجزء ده يتشال", 300, 905, nk(u, 4, "الجزء"), RED_, 36);
});
// 5: جواه مفصل الركبة
shot(5, camMove([330, 520, 1.3], [330, 535, 1.75]), function (u, d, t) {
  var k = ease((u - cue(5, "مفصل") + 0.2) / 0.4), S = disc("#cfe2ea", "#e4f0f3", 540);
  S += glowC(300, 530, 210 + 12 * Math.sin(t * 6), "gY", k) + legR(300, 210, 0.85, t, { see: 1, tumor: 1, rings: 1, hot: 0.5 });
  if (k > 0) S += op(k, '<circle cx="306" cy="532" r="' + f(74 + 4 * Math.sin(t * 6)) + '" fill="none" stroke="' + INK + '" stroke-width="12"/><circle cx="306" cy="532" r="' + f(74 + 4 * Math.sin(t * 6)) + '" fill="none" stroke="#ffcf3a" stroke-width="7"/>');
  return S + tag("مفصل الركبة", 340, 665, nk(u, 5, "مفصل"), BLUE, 27);
});
// 6: من غير ركبة
shot(6, camMove([320, 530, 1.0], [320, 520, 1.1]), function (u, d, t) {
  var w = Math.sin(t * 2.6), lo = cue(6, "هيخسر") - 0.1, S = plainW("#d8d2c4") + '<circle cx="320" cy="520" r="360" fill="#e8e3d6"/>' + floorR(860, "#bdb5a2");
  var x = 270 + 8 * w, P = { lF: [6, 0], lB: [10 * w - 4, 10 + 10 * w], stump: 1, aF: [24, 18], aB: [30, 14], lean: 7 + 3 * w, f: { mood: "worry", look: [5, 8] }, tee: "#9cc7cf", teeD: "#7aa9b2" };
  S += limbK([[x + 62, 600], [x + 104 + 8 * w, 862]], 9, "#a8744a") + P_("M" + (x + 40) + " 596 h46", INK, 15) + rMan(x, 620 + 3 * Math.abs(w), 1.18, t, P);
  S += pbub(490, 260, (u - lo) / 0.3, lens(0, 0, 108, '<g transform="translate(-4 -164) scale(.44)">' + legR(0, 0, 1, t, { see: 1, noShorts: 1 }) + '</g>', "#d3e6ee")) + noX(490, 260, 70, (u - cue(6, "أهم")) / 0.3);
  return S + tag("من غير ركبة", 440, 920, nk(u, 6, "هيخسر"), RED_, 36);
});
// 7: الكاحل سليم
shot(7, function (u, d) { var k = ease((u - cue(7, "تحت") + 0.3) / 1.3); return [lerp(320, 335, k), lerp(440, 800, k), lerp(1.2, 1.5, k)]; }, function (u, d, t) {
  var a = cue(7, "ولقوا"), k = ease((u - a) / 0.5), S = disc("#dbe8d4", "#edf4e8", 760);
  S += glowC(300, 856, 200 + 12 * Math.sin(t * 6), "gY", k) + legR(300, 210, 0.85, t, { see: 1, tumor: 1, foot: -8 + 12 * Math.sin(t * 3) * k });
  if (k > 0) S += op(k, '<circle cx="300" cy="856" r="' + f(66 + 4 * Math.sin(t * 6)) + '" fill="none" stroke="' + INK + '" stroke-width="12"/><circle cx="300" cy="856" r="' + f(66 + 4 * Math.sin(t * 6)) + '" fill="none" stroke="#8fc04a" stroke-width="7"/>');
  return S + G(430, 800, 0.85, check(0, 0, nk(u, 7, "سليم"))) + tag("الكاحل", 330, 690, nk(u, 7, "الكاحل!"), OLIVE, 34);
});
// 8: شيل الجزء المصاب
shot(8, camMove([320, 520, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var g = cue(8, "ويسيبوا"), S = disc("#cfe2ea", "#e4f0f3", 540);
  S += legR(250, 210, 0.85, t, { see: 0, cut: 1, mid: 0.79 * clamp((u - 0.35) / 1.2), tumor: 1, rings: u < 0.5 ? 1 - u * 2 : 0, foot: 4 * Math.sin(t * 2.5) });
  if (u < 0.3) S += "";
  return S + tag("المصاب", 520, 745, (u - 1.2) / 0.3, RED_, 32) + glowC(250, 800, 170, "gY", 0.55 * ease((u - g) / 0.4)) + legRlow(250, 210, 0.85, t, u, g) + G(95, 800, 1, check(0, 0, nk(u, 8, "سليمين.")));
});
function legRlow(x, y, s, t, u, g) { return u < g ? "" : G(x, y, s, skinU([[shankD(1), ""], [FOOTD, "translate(0 760) rotate(" + f(4 * Math.sin(t * 2.5)) + ")"]], 0) + cutF(-14, C2, 55) + '<g transform="translate(0 760) rotate(' + f(4 * Math.sin(t * 2.5)) + ')">' + toesL() + '</g>'); }
// 9: العصب متوصل
shot(9, function (u, d) { var k = ease((u - cue(9, "بيحرّك") + 0.3) / 1.0); return [320, lerp(470, 640, k), lerp(1.15, 1.12, k)]; }, function (u, d, t) {
  var m = cue(9, "بيحرّك"), S = disc("#d9d3e6", "#ece7f3", 560);
  S += legR(300, 210, 0.85, t, { see: 0, cut: 1, mid: 1, nerve: clamp((u + 0.1) / 1.0), foot: u > m ? 10 * Math.sin(t * 5) : 0 });
  return S + tag("العصب", 430, 500, nk(u, 9, "العصب"), "#8a6414", 40) + (u > cue(9, "ويحس") ? ouch(460, 880, 60, t, clamp((u - cue(9, "ويحس")) * 5)) : "");
});
// 10: رفع ولف ١٨٠
shot(10, function (u, d) { var k = ease((u - cue(10, "ويلفوها") + 0.4) / 1.2); return [320, lerp(540, 470, k), lerp(1.0, 1.22, k)]; }, function (u, d, t) {
  var l = ease((u - 0.25) / 1.1), w = cue(10, "ويلفوها"), q = ease((u - w) / 1.6), dg = Math.round(180 * q), S = disc("#f0e3cf", "#f9f0df", 540);
  S += legR(270, 210, 0.85, t, { see: 0, cut: 1, mid: 1, lift: 0.9 * l + 0.1 * ease((u - w - 1.5) / 0.3), rot: 180 * q, nerve: 1 });
  if (u < w) S += arrow(430, lerp(820, 760, Math.abs(Math.sin(t * 4))), 430, lerp(620, 560, Math.abs(Math.sin(t * 4))), ORANGE, 14, 1);
  if (u > w - 0.1) S += '<ellipse cx="270" cy="395" rx="128" ry="34" fill="none" stroke="' + INK + '" stroke-width="15" stroke-dasharray="330 220" stroke-dashoffset="' + f(-t * 300) + '"/><ellipse cx="270" cy="395" rx="128" ry="34" fill="none" stroke="#ffcf3a" stroke-width="8" stroke-dasharray="330 220" stroke-dashoffset="' + f(-t * 300) + '"/>' + pbub(480, 400, (u - w + 0.1) / 0.3, circle(0, 0, 76, "#fffdf6", false, 4.4) + P_("M0 -60 A60 60 0 " + (q > 0.999 ? 1 : 0) + " 1 " + f(60 * Math.sin(q * 3.1416)) + " " + f(-60 * Math.cos(q * 3.1416)), ORANGE, 13) + T(ar(dg) + "°", 0, 16, 42, INK, 900));
  return S;
});
function ar(n) { return String(n).replace(/\d/g, function (c) { return "٠١٢٣٤٥٦٧٨٩"[c]; }); }
// 11: شريحة ومسامير
shot(11, camMove([330, 400, 1.35], [330, 370, 1.75]), function (u, d, t) {
  var p = cue(11, "بشريحة"), S = disc("#cfe2ea", "#e4f0f3", 400);
  S += legR(300, 210, 0.95, t, { see: 1, mid: 1, lift: 1, rot: 180, join: 1, plate: clamp((u - p + 0.9) / 0.7), screws: clamp((u - p + 0.05) / 1.0) });
  return S + tag("شريحة ومسامير", 330, 545, nk(u, 11, "بشريحة"), BLUE, 25);
});
// 12: الكاحل مكان الركبة والصوابع لورا
shot(12, camMove([320, 530, 1.0], [320, 560, 1.12]), function (u, d, t) {
  var b = cue(12, "والصوابع"), S = disc("#dbe8d4", "#edf4e8", 540) + floorR(915, "#b9c9a8"), k = ease((u - 0.3) / 0.6);
  S += legK(430, 210, 0.85, t, 0) + legR(215, 210, 0.85, t, { lift: 1, rot: 180, join: 1, scar: 1, mid: 1, foot: 6 * Math.sin(t * 2.5) });
  S += '<path d="M60 533 H' + f(lerp(60, 590, k)) + '" stroke="' + INK + '" stroke-width="11" stroke-dasharray="26 16"/><path d="M60 533 H' + f(lerp(60, 590, k)) + '" stroke="#ffcf3a" stroke-width="6" stroke-dasharray="26 16"/>' + [215, 440].map(function (x) { return op(k, circle(x, 533, 15, "#ffcf3a", false, 4.4)); }).join("");
  S += tag("كاحل", 215, 440, nk(u, 12, "يبقى"), OLIVE, 32) + tag("ركبة", 450, 440, nk(u, 12, "الركبة،"), BLUE, 32);
  if (u > b) { var w = 14 * Math.sin(t * 6); S += arrow(200 + w, 680, 70 + w, 680, ORANGE, 13, clamp((u - b) / 0.3)); } return S + tag("لورا", 145, 760, nk(u, 12, "لورا."), RED_, 38);
});
// 13: طب ليه يلفوها؟
shot(13, camMove([320, 540, 1.0], [320, 530, 1.1]), function (u, d, t) {
  var S = disc("#d9d3e6", "#e9e4f1", 560) + docB(180, 650, 1.0, t, { mood: "calm", turn: 14, look: [9, -4] }), r = 90 - 90 * Math.cos(t * 2.2);
  return S + pbub(450, 400, (u + 0.3) / 0.3, lens(0, 0, 150, '<g transform="translate(0 -285) scale(.78)">' + legR(0, 0, 1, t, { lift: 1, rot: r, join: 1, scar: 1, mid: 1, noShorts: 1 }) + '</g>', "#f9ecd0")) + qMark(480, 690, nk(u, 13, "ليه"), t, 1.2);
});
// 14: الكاحل لقدام والركبة لورا
function cmpR(t, r, pk, ps, fa) { return floorR(960, "#c3cfd6") + legK(285, 300, 0.66, t, pk * 0.8) + legR(490, 300, 0.66, t, { lift: ps, rot: r, join: 1, mid: 1, scar: 1, foot: fa }); }
shot(14, camMove([320, 530, 0.98], [320, 560, 1.04]), function (u, d, t) {
  var b = cue(14, "والركبة"), q = 0.5 - 0.5 * Math.cos(u * 4.2), S = disc("#cfe2ea", "#e4f0f3", 540), v = u > b ? 0.5 - 0.5 * Math.cos((u - b) * 4) : 0;
  S += cmpR(t, 0, 75 * v, 1, 14 - 42 * q);
  S += arcA(490, 551, 108, 75, 5, ease(u / 0.6), "#7fb6d6") + (u > b ? arcA(285, 551, 205, 75, 122, ease((u - b) / 0.5), "#f08a4a") : "");
  return S + tag("الكاحل", 495, 390, nk(u, 14, "الكاحل"), OLIVE, 32) + tag("الركبة", 285, 390, nk(u, 14, "والركبة"), BLUE, 32) + tag("لقدام", 510, 760, nk(u, 14, "لقدام،"), BLUE, 36) + tag("لورا", 150, 850, nk(u, 14, "لورا."), RED_, 36);
});
// 15: بعد اللف: نفس الاتجاه
shot(15, camMove([320, 550, 1.0], [320, 560, 1.06]), function (u, d, t) {
  var q = ease((u - 0.3) / 0.9), a = cue(15, "يتني"), n = cue(15, "نفس"), v = u > a - 0.1 ? 0.5 - 0.5 * Math.cos((u - a + 0.1) * 3.6) : 0, S = disc("#dbe8d4", "#edf4e8", 540);
  S += cmpR(t, 180 * q, 75 * v, 1, lerp(14, 30, q) - 56 * v * q);
  if (u > a) S += arcA(285, 551, 205, 75, 122, ease((u - a) / 0.5), "#8fc04a") + arcA(490, 551, 122, 100, 165, ease((u - a) / 0.5), "#8fc04a");
  return S + tag("الركبة", 285, 390, 1, BLUE, 32) + tag("الكاحل", 495, 390, 1, OLIVE, 32) + tag("نفس الاتجاه", 340, 900, nk(u, 15, "نفس"), OLIVE, 40) + G(560, 900, 0.9, check(0, 0, nk(u, 15, "اتجاه")));
});
// 16: العضم يلحم (٣–٦ شهور) وبعدين الطرف الصناعي
shot(16, function (u, d) { var c = cue(16, "القدم") - 0.15; if (u < c) return [lerp(345, 372, u / c), 410, lerp(1.35, 1.45, u / c)]; var k = ease((u - c) / 1.6); return [320, lerp(520, 560, k), 1.0]; }, function (u, d, t) {
  var c = cue(16, "القدم") - 0.15, m = cue(16, "في"), S;
  if (u < c) { var k = ease(u / 1.6), q = clamp((u - m) / (c - m - 0.3)), n = Math.max(1, Math.round(1 + 5 * q)); S = disc("#f0e3cf", "#f9f0df", 400) + legR(270, 210, 0.95, t, { see: 1, mid: 1, lift: 1, rot: 180, join: 1, plate: 1, screws: 1, callus: k });
    return S + pbub(478, 410, (u - m) / 0.3, R(-66, -62, 142, 146, INK, 0, 14) + R(-72, -70, 142, 146, "#fffdf6", 4, 14) + R(-72, -70, 142, 40, RED_, 4, 14) + circle(-34, -70, 7, INK, false, 0) + circle(34, -70, 7, INK, false, 0) + T(ar(n), 0, 32, 66, INK, 900) + T("شهور", 0, 64, 25, GREY, 800)) + tag("٣ – ٦ شهور", 478, 548, nk(u, 16, "لست"), RED_, 27); }
  var v = u - c, dn = clamp((v - 0.2) / 1.1); S = disc("#cfe2ea", "#e4f0f3", 540) + floorR(920, "#b9cdd3");
  return S + legP(310, 205, 0.86, t, 0, { don: dn, foot: lerp(20, 78, ease(v / 0.6)) }) + sparkle(315, 640, t, clamp((v - 1.3) * 4), 7, 190) + tag("طرف صناعي", 490, 790, nk(u, 16, "طرف"), BLUE, 32);
});
// 17: الصوابع تحت = فرد، فوق = تني
shot(17, camMove([320, 550, 1.0], [320, 570, 1.08]), function (u, d, t) {
  var b = cue(17, "يرفعها،"), k = ease((u - b) / 0.7), p0 = 55 * (1 - ease((u - 0.1) / 0.8)), phi = u < b ? p0 : 72 * k - 4 * k * Math.sin(t * 4), S = disc("#dbe8d4", "#edf4e8", 540) + floorR(935, "#b9c9a8");
  S += legP(340, 215, 0.86, t, phi, { tilt: -14 * phi / 72 });
  if (u < b) S += arrow(150, 560, 150, lerp(560, 740, clamp(u / 0.4)), OLIVE, 15, 1); else S += arcA(330, 560, 250, 88, 150, ease((u - b) / 0.5), "#f08a4a");
  return S + (u < b ? tag("صوابع لتحت = تتفرد", 320, 190, nk(u, 17, "لتحت،"), OLIVE, 34) : tag("صوابع لفوق = تتني", 320, 190, (u - b) / 0.3, RED_, 34));
});
// 18: المخ بيتعلم والتدريب
shot(18, function (u, d) { var k = ease((u - cue(18, "المخ") + 0.2) / 0.8); return [320, lerp(570, 530, k), lerp(1.08, 1.0, k)]; }, function (u, d, t) {
  var m = cue(18, "المخ") - 0.15, k = ease((u - m) / 0.5), S = wardW(t), w = t * 3.4, rp = runP(w, 0.5); rp.aF = [26, 20]; rp.aB = [22, 24]; rp.lean = 2;
  S += R(-100, 640, 900, 16, "#c99a5f", 4.4, 8) + [40, 600].map(function (x) { return R(x, 640, 18, 290, METAL, 4); }).join("") + rMan(300, 675, 1.18, t, Object.assign(rp, { pros: "F", f: { mood: u > m + 1 ? "smile" : "focus", look: [6, 8] } })) + R(-100, 700, 900, 18, "#dcae72", 4.4, 8) + [110, 530].map(function (x) { return R(x, 718, 20, 240, METAL, 4); }).join("");
  if (k > 0) { var P = [], i, kn = fk([0, 0], rp.lF[0], 92), X = 300 + kn[0] * 1.18, Y = 675 + kn[1] * 1.18; for (i = 0; i <= 20; i++) { var q = i / 20; P.push([lerp(480, X, q) + 90 * Math.sin(q * 3.14), lerp(330, Y, q)]); } S += nerveG(P, t, k, 3) + circle(X, Y, 15, "#ffcf3a", false, 4.4); }
  return S + pbub(500, 285, (u - m) / 0.3, circle(0, 0, 92, "#fffdf6", false, 5) + G(0, 4, 1.0 + 0.04 * Math.sin(t * 7), shape("M-62 20 C-80 -10 -62 -50 -28 -52 C-10 -70 30 -66 42 -48 C70 -44 78 -8 62 12 C60 34 34 40 20 34 C10 54 -10 52 -14 34 C-34 44 -56 38 -62 20 Z", "#f0a3a0", false, 4.4) + P_("M-44 -14 C-30 -30 -20 -10 -30 4 M-12 -46 C-16 -26 4 -26 2 -8 M20 -46 C18 -30 38 -26 36 -10 M50 -12 C40 4 24 -4 18 12 M-12 14 C-4 4 8 8 8 20", "#b85f62", 5)));
});
// 19: العصب سليم: حاسس بقدمه، ومفيش ألم وهمي غالباً
shot(19, camMove([320, 530, 1.0], [320, 540, 1.07]), function (u, d, t) {
  var a = cue(19, "حاسس"), b = cue(19, "ألم") - 0.3, S = disc("#dfe9d6", "#eef4e8", 560), fx = 26 * Math.sin(t * 5), k = ease((u - a + 0.5) / 0.5), P = [], i;
  S += legR(235, 330, 0.95, t, { lift: 1, rot: 180, join: 1, scar: 1, mid: 1, foot: 10 + 7 * Math.sin(t * 5) * k });
  for (i = 0; i <= 24; i++) { var q = i / 24; P.push(q < 0.16 ? [lerp(130, 226, q / 0.16), lerp(734, 690, q / 0.16)] : q < 0.6 ? [226, lerp(690, 290, (q - 0.16) / 0.44)] : [lerp(226, 450, (q - 0.6) / 0.4), 290 + 70 * Math.sin((q - 0.6) / 0.4 * 3.14) * -1]); }
  S += nerveG(P, t, clamp((u + 0.2) / 0.9), 5);
  S += G(lerp(-120, 110, k) + fx, 800, 1, shape("M0 0 C-50 10 -90 60 -96 130 C-40 120 10 80 0 0 Z", "#fffdf6", true, 4.4) + P_("M2 -8 C-20 50 -60 100 -116 170", "#8a6c44", 6) + P_("M-20 44 l-34 2 M-38 72 l-34 4 M-14 50 l4 26 M-34 78 l6 20", "#cfc6b0", 4));
  S += pbub(470, 320, (u + 0.1) / 0.3, lens(0, 0, 118, G(0, 10, 0.88, face(0, 0, 1, t, { mood: u > a ? "smile" : "calm", look: [-8, 10] })), "#f3dfb4"));
  if (u > a && u < b) S += ouch(112, 742, 66, t, 1);
  return S + tag("حاسس بيها", 440, 560, nk(u, 19, "حاسس"), OLIVE, 36) + pbub(460, 760, (u - b) / 0.3, lens(0, 0, 92, legRGhost(t), "#e6e0ee")) + noX(460, 760, 62, (u - cue(19, "الطرف")) / 0.3) + tag("غالباً مفيش ألم وهمي", 380, 905, nk(u, 19, "الوهمي."), RED_, 28);
});
function legRGhost(t) { return '<g transform="translate(-16 -130) scale(.24)" opacity="' + f(0.45 + 0.2 * Math.sin(t * 5)) + '">' + P_(thighD(0), INK, 9) + P_(MIDD, INK, 9, ' stroke-dasharray="26 18"') + '<g transform="translate(0 760)">' + P_(FOOTD, INK, 9, ' stroke-dasharray="26 18"') + '</g>' + P_(shankD(1), INK, 9, ' stroke-dasharray="26 18"') + '</g>' + P_("M20 -50 l-16 26 h20 l-16 28", "#e0a020", 8); }
// 20: يجروا، كورة، تزلج
shot(20, function (u, d) { var a = cue(20, "وتلعب") - 0.1, b = cue(20, "وتتزلج") - 0.1, q = u < a ? u / a : u < b ? (u - a) / (b - a) : (u - b) / (d - b); return [320, 540, lerp(1.0, 1.07, clamp(q))]; }, function (u, d, t) {
  var a = cue(20, "وتلعب") - 0.1, b = cue(20, "وتتزلج") - 0.1, S, i;
  if (u < a) { S = plainW("#cfe8f2") + sunS(520, 220, 50, t) + [0, 1, 2].map(function (i) { return circle(wrap(i * 300 - t * 60, -200, 800), 640, 130, "#9cc587", true, 4.4); }).join("") + R(-400, 690, 1500, 900, "#c9683f", 4.4) + [0, 1, 2].map(function (i) { return P_("M-300 " + (760 + i * 90) + " H900", "#f6e3d2", 7); }).join("");
    S += [0, 1, 2, 3].map(function (i) { return P_("M" + f(wrap(i * 190 - t * 700, -160, 700)) + " " + (420 + i * 90) + " h90", "#fff", 6); }).join("");
    return S + rMan(190, 640 - 8 * Math.abs(Math.sin(t * 8 + 1)), 1.0, t, Object.assign(runP(t * 8 + 1), { tee: "#7a9a4a", teeD: "#5f7a38", sk: "#b97a50", shoe: "#3f8f8a", f: { hair: "fr", sk: "#b97a50", sd: "#9a6240", mood: "smile", seed: 2 } })) + rMan(400, 680 - 9 * Math.abs(Math.sin(t * 8)), 1.24, t, Object.assign(runP(t * 8), { pros: "F", f: { mood: "happy" } })); }
  if (u < b) { var k = ease((u - a - 0.25) / 0.3), v = Math.max(0, u - a - 0.45); S = plainW("#bfe0ea") + R(-400, 800, 1500, 900, "#86b56c", 4.4) + [0, 1, 2, 3].map(function (i) { return '<rect x="' + (-200 + i * 260) + '" y="802" width="130" height="700" fill="#9cc587"/>'; }).join("") + P_("M-300 900 H900", "#fff", 8);
    return S + rMan(270, 660, 1.3, t, { pros: "F", lF: [lerp(-38, 58, k), lerp(70, 6, k)], lB: [-4, 6], aF: [lerp(40, -50, k), 20], aB: [lerp(-40, 60, k), 20], lean: lerp(6, -8, k), f: { mood: "happy", look: [6, 4] } }) + ballK(420 + 260 * Math.min(v, 0.9), 890 - 560 * v + 260 * v * v, 40, t * 300) + (v > 0 && v < 0.3 ? ouch(425, 880, 90, t, 1 - v * 3) : ""); }
  S = plainW("#c4dbec") + shape("M-400 620 L120 300 L300 440 L520 240 L1100 640 V1500 H-400 Z", "#e6eff5", false, 4.4) + [[90, 560], [560, 520]].map(function (p) { return G(p[0], p[1], 1, R(-9, 60, 18, 40, "#8c5a3a", 4) + shape("M0 -90 L40 -20 H22 L56 40 H30 L66 74 H-66 L-30 40 H-56 L-22 -20 H-40 Z", "#4d8266", true, 4.4)); }).join("") + shape("M-400 560 L1100 1060 V2000 H-400 Z", "#fbfdff", true, 4.4);
  S += G(300, 660 + 6 * Math.sin(t * 7), 1.15, limbK([[-96, 196], [112, 196]], 9, "#e2a13a") + P_("M108 196 q24 0 30 -18", INK, 15) + limbK([[74, 20], [-50, 196]], 4, METAL) + rMan(0, 20, 0.92, t, { pros: "F", lF: [62, 74], lB: [50, 62], aF: [58, 28], aB: [64, 28], lean: 34, tee: "#c94f3c", teeD: "#a33b2c", f: { mood: "happy" }, hat: function (x, y) { return G(x, y, 0.52, shape("M-104 -18 C-112 -140 112 -140 106 -18 C60 -40 -40 -40 -104 -18 Z", "#f2c14e", true, 6) + R(-58, -24, 166, 50, "#33465c", 5, 20) + P_("M-30 -10 L0 8 M30 -12 L56 6", "#9cc7e0", 7), 16); } }), 18);
  for (i = 0; i < 12; i++) { var q = wrap(t * 1.6 + i / 12, 0, 1); S += op(1 - q, circle(230 - 210 * q - 10 * hash(i), 850 - 130 * q * hash(i + 4) - 40 * q, 8 + 12 * q, "#fff", false, 2.4)); } for (i = 0; i < 16; i++) S += '<circle cx="' + f(wrap(hash(i) * 800 - t * 260, -60, 700)) + '" cy="' + f(wrap(hash(i + 30) * 1000 + t * 110, 0, 1000)) + '" r="6" fill="#fff"/>';
  return S;
});
// 21: من مية سنة، لطفل عنده سل
shot(21, function (u, d) { var k = ease((u - cue(21, "وأول") + 0.2) / 0.9); return [320, lerp(540, 560, k), lerp(1.0, 1.08, k)]; }, function (u, d, t) {
  var b = cue(21, "وأول"), y = cue(21, "حوالي"), k = ease((u - y + 0.3) / 1.0), S = plainW("#d9c49c"), P = "#e3cfa6", i;
  S += R(52, 232, 548, 620, INK, 0, 10) + R(44, 222, 548, 620, "#7c5733", 5, 10) + R(72, 250, 492, 564, P, 4) + clipD("M72 250 H564 V814 H72 Z", R(0, 700, 700, 300, "#b99c6b", 4) + R(100, 290, 110, 150, "#f1e4c4", 4) + P_("M155 290 V440 M100 365 H210", "#8a6c44", 5) + G(230, 500, 0.72, docB(0, 0, 1, t, { mood: "calm", turn: 10, look: [8, 8] })) + G(438, 590, 0.66, rBust(0, 0, 1, t, { hair: "old", tee: "#a08a66", mood: u > b ? "smile" : "calm", look: [-7, -6], seed: 3 })) + '<rect x="0" y="200" width="700" height="700" fill="#a87a3c" opacity=".3"/>');
  for (i = 0; i < 5; i++) { var q = clamp(k * 5 - i); if (q > 0 && q < 1) S += op(1 - q, G(150 - 180 * q, 190 - 60 * q, 1, R(-60, -40, 120, 110, "#fffdf6", 4, 6), -40 * q)); }
  S += pbub(320, 160, (u - 0.1) / 0.3, R(-150, -52, 300, 112, INK, 0, 12) + R(-156, -60, 300, 112, "#fffdf6", 4.4, 12) + R(-156, -60, 300, 30, RED_, 4, 10) + T(k < 0.02 ? "النهارده" : "من " + ar(Math.round(100 * k)) + " سنة", -6, 28, 44, INK, 900));
  return S + tag("سل", 200, 920, nk(u, 21, "سل"), "#8a6414", 46) + tag("سرطان", 440, 920, nk(u, 21, "سرطان."), GREY, 42) + (u > cue(21, "مش") + 0.1 ? op(clamp((u - cue(21, "سرطان.")) * 5), P_("M350 950 L530 890", RED_, 11)) : "");
});
// 22: رجع للملعب وجاب جول
shot(22, function (u, d) { var c = cue(22, "هي") - 0.1; if (u < c) return [310, lerp(560, 580, u / c), lerp(1.0, 1.12, u / c)]; return [320, 540, lerp(1.08, 1.0, ease((u - c) / 1.2))]; }, function (u, d, t) {
  var c = cue(22, "هي") - 0.1, S; 
  if (u < c) { S = disc("#cfe2ea", "#e4f0f3", 540) + R(-400, 925, 1500, 900, "#86b56c", 4.4) + legK(420, 210, 0.86, t, 0, { sk: "#e2ac86", sd: "#c78e69" }) + legP(270, 210, 0.86, t, 12 + 12 * Math.sin(t * 4), {}); return S + ballK(540, 890 - 120 * Math.abs(Math.sin(t * 5)), 44, t * 200); }
  var v = u - c, j = 26 * Math.abs(Math.sin(t * 6)), q = ease((v - 0.1) / 0.5), n = ""; for (var i = 0; i < 12; i++) n += P_("M" + (80 + i * 44) + " 250 V640", "#fff", 3.4) + (i < 9 ? P_("M70 " + (268 + i * 44) + " H580", "#fff", 3.4) : "");
  S = plainW("#a9d4e6") + R(-400, 640, 1500, 900, "#86b56c", 4.4) + [0, 1, 2, 3].map(function (i) { return '<rect x="' + (-200 + i * 260) + '" y="642" width="130" height="900" fill="#9cc587"/>'; }).join("") + '<rect x="70" y="250" width="510" height="390" fill="#dff0f4" opacity=".5"/>' + n + P_("M70 640 V250 H580 V640", INK, 25) + P_("M70 640 V250 H580 V640", "#fff", 16);
  S += ballK(lerp(360, 478, q), lerp(840, 380, q), lerp(46, 32, q), t * 200) + rMan(110, 760 - j * 0.7, 0.95, t, { lF: [14, 20], lB: [-16, 20], aF: [118, 30], aB: [-118, -30], tee: "#7a9a4a", teeD: "#5f7a38", sk: "#b97a50", shoe: "#3f8f8a", f: { hair: "fr", sk: "#b97a50", sd: "#9a6240", mood: "happy", seed: 2 } }) + rManF(330, 730 - j, 1.15, t, { arm: 150, arm2: 14, f: { mood: "happy" } });
  for (i = 0; i < 26; i++) S += G(hash(i) * 700 - 30, wrap(hash(i + 40) * 1000 + t * 190, 20, 1040), 1, '<rect x="-8" y="-5" width="16" height="10" fill="' + ["#e2a13a", "#d9573c", "#46698a", "#fffdf6"][i % 4] + '" stroke="' + INK + '" stroke-width="2"/>', t * 200 + i * 40);
  return S;
});
// 23: المتابعة
shot(23, camMove([320, 540, 1.0], [320, 530, 1.05]), function (u, d, t) {
  var lk = cue(23, "لايك") - 0.15, tap = cue(23, "وتابعنا") + 0.15, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.05) / 0.35)), hp = ease((u - tap + 0.6) / 0.5) - ease((u - tap - 0.3) / 0.6), hx = lerp(620, 470, hp), hy = lerp(900, 670, hp) + (Math.abs(u - tap) < 0.1 ? 8 : 0);
  if (hp > 0.01) s += hand(hx, hy, 1.1, -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.3), 6, 170);
  s += likeIcon(130, 890, (u - lk) / 0.3, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - lk) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
