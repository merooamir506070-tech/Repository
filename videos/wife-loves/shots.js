// «٥ حاجات الزوجة بتحبها في الراجل»: سكتش مالي الشاشة (عالم 360×640). الترجمة في برواز فوق (y من 26 لـ78)، فالرسم من y=100 لتحت.
// زيزو: شعر غامق قصير، قميص أزرق، بنطلون كحلي. الزوجة: شعر مربوط كحكة، فستان مسطردة بأكمام زرقا، حلق برتقاني.
// ── أدوات المشاهد ──────────────────────────────────────
function k_(u, a, d) { return ease((u - a) / (d || 0.6)); }
function room(t) {   // الصالة: حيطة، شباك، أباجورة، كنبة، تلفزيون
  var s = paper() + R(-200, 520, 760, 400, "#d8c9a6", 2.4) + '<rect x="-200" y="520" width="760" height="400" fill="url(#hatch)"/>';
  s += R(30, 200, 110, 120, "#cfe0e8", 2.4, 4) + ln2("M85 200 v120 M30 260 h110", 2.4) + sh2("M24 196 h122 v10 h-122z", PUTTY);
  s += '<circle cx="300" cy="250" r="' + f(36 + Math.sin(t * 3) * 3) + '" fill="url(#glowW)"/>' + sh2("M282 226 h36 l10 34 h-56z", "#e8c77a", 1) + ln2("M300 260 v120", 3) + sh2("M284 380 h32 v8 h-32z", PUTTY);
  return s;
}
function sofa(x, y) { return sh2("M" + (x - 110) + " " + (y - 40) + " h220 v50 h-220z", OLIVE, 1) + sh2("M" + (x - 110) + " " + (y - 110) + " h220 v74 h-220z", "#7d8f48", 1) + sh2("M" + (x - 128) + " " + (y - 70) + " h22 v80 h-22z", "#5d6d32") + sh2("M" + (x + 106) + " " + (y - 70) + " h22 v80 h-22z", "#5d6d32") + ln2("M" + (x - 100) + " " + (y + 10) + " v14 M" + (x + 100) + " " + (y + 10) + " v14", 4); }
function clock(x, y, r, t, sp) { var a = t * (sp || 1) * 6, b = t * (sp || 1) * 0.5; return '<g transform="translate(' + f(x) + ' ' + f(y) + ')">' + c2(0, 0, r, BONE) + ln2("M0 0 L" + f(Math.sin(a) * r * 0.8) + " " + f(-Math.cos(a) * r * 0.8), 2.2, ORANGE) + ln2("M0 0 L" + f(Math.sin(b) * r * 0.55) + " " + f(-Math.cos(b) * r * 0.55), 3) + c2(0, 0, 2.5, INK, 0) + '</g>'; }
function sparkle(x, y, r, t, col) { var k = 0.6 + 0.4 * Math.sin(t * 6 + x); return '<path transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')" d="M0 ' + (-r) + ' Q2 -2 ' + r + ' 0 Q2 2 0 ' + r + ' Q-2 2 ' + (-r) + ' 0 Q-2 -2 0 ' + (-r) + 'Z" fill="' + (col || ORANGE) + '"/>'; }
function qmark(x, y, s, t) { return '<g transform="translate(' + f(x) + ' ' + f(y + Math.sin(t * 5) * 4) + ') rotate(' + f(Math.sin(t * 3) * 10) + ') scale(' + f(s) + ')">' + T("؟", 0, 18, 56, ORANGE, 900) + '</g>'; }
function ar(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : "") + ' scale(' + f(s) + ')">' + inner + '</g>'; }
function op(o, inner) { return o <= 0 ? "" : '<g opacity="' + f(clamp(o)) + '">' + inner + '</g>'; }
var ROSE = "#d9776a", GREEN = "#7f9a4a", WOOD = "#b98a5a";
function heartP(r) { return "M0 " + f(r * 0.9) + " C" + f(-r * 1.4) + " " + f(-r * 0.1) + " " + f(-r * 0.9) + " " + f(-r * 1.05) + " 0 " + f(-r * 0.45) + " C" + f(r * 0.9) + " " + f(-r * 1.05) + " " + f(r * 1.4) + " " + f(-r * 0.1) + " 0 " + f(r * 0.9) + "Z"; }
function heart(x, y, r, col, hatched) { return G(x, y, 1, sh2(heartP(r), col || ROSE, hatched)); }
function beatHeart(x, y, r, t, col) { var k = 1 + 0.12 * Math.max(0, Math.sin(t * 7)); return G(x, y, k, sh2(heartP(r), col || ROSE, 1)); }
function floatHearts(t, x, y, n, spread, sz) { var s = ""; for (var i = 0; i < (n || 5); i++) { var u = (t * 0.45 + hash(i + 3)) % 1, hx = x + (hash(i) - 0.5) * (spread || 120) + Math.sin(t * 2 + i) * 6, hy = y - u * 120; s += op(Math.sin(u * Math.PI), heart(hx, hy, (sz || 9) * (0.7 + hash(i + 5) * 0.6), ROSE)); } return s; }
// كارت رقم الحاجة: دايرة برقم كبير، وكلمة تحتها، ورسمة صغيرة
function numCard(n, word, u, t, icon) {
  var k = pop(u / 0.6), s = paper();
  s += G(180, 290, k, c2(0, 0, 92 + Math.sin(t * 3) * 2, BONE, 3) + '<circle r="80" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="6 8" transform="rotate(' + f(t * 20) + ')"/>' + T(ar(n), 0, 46, 130, ORANGE, 900));
  s += op((u - 0.35) / 0.3, T(word, 180, 470, 40, INK, 900) + ln2("M" + f(180 - word.length * 9) + " 488 h" + f(word.length * 18 * ease((u - 0.4) / 0.5)), 4, ORANGE));
  if (icon) s += op((u - 0.5) / 0.3, icon);
  return s + sparkle(70, 200, 10, t) + sparkle(296, 380, 8, t + 1) + sparkle(290, 170, 7, t + 2);
}
function ear(x, y, s, t) { var w = ""; for (var i = 0; i < 3; i++) { var p = (t * 1.2 + i / 3) % 1; w += op(1 - p, '<path d="M' + f(-40 - p * 40) + ' -30 q' + f(-14) + ' 30 0 60" stroke="' + BLUE + '" stroke-width="3" fill="none"/>'); } return G(x, y, s, w + sh2("M10 -40 C40 -44 50 -10 34 10 C26 20 30 36 14 40 C0 42 -2 30 6 26", SKIN, 0, 3) + ln2("M18 -20 q12 4 6 18", 2.4)); }
function phoneS(x, y, s, rot, on, t) { return G(x, y, s, R(-14, -26, 28, 52, "#3b3f46", 2, 5) + R(-11, -21, 22, 40, on ? "#9fc3dd" : "#4b5560", 0, 2) + (on ? ln2("M-6 -12 h12 M-6 -4 h9 M-6 4 h12", 2, "#fff") : ""), rot); }
function table(x, y, w) { return sh2("M" + f(x - w / 2) + " " + y + " h" + w + " v14 h" + (-w) + "z", WOOD, 1) + ln2("M" + f(x - w / 2 + 14) + " " + (y + 14) + " v70 M" + f(x + w / 2 - 14) + " " + (y + 14) + " v70", 6, "#8a6440"); }
function steam(x, y, t, n) { var s = ""; for (var i = 0; i < (n || 3); i++) { var p = (t * 0.6 + i / (n || 3)) % 1; s += op(Math.sin(p * Math.PI) * 0.8, ln2("M" + f(x + (i - 1) * 10) + " " + f(y - p * 40) + " q6 -8 0 -16 q-6 -8 0 -16", 2.4, GREY)); } return s; }
function plate(x, y, t, col) { return steam(x, y - 10, t) + sh2("M" + (x - 38) + " " + y + " q38 22 76 0z", BONE) + sh2("M" + (x - 26) + " " + (y - 2) + " q26 -26 52 0z", col || "#c98a4a", 1); }
function bubbleT(x, y, txt, k, tx, ty, sz) { sz = sz || 18; var w = txt.length * sz * 0.55 + 30; return bubble(x, y, w, sz * 2.2, tx, ty, T(txt, 0, sz * 0.35, sz, INK, 800), k); }
function cup(x, y, s, col) { return G(x, y, s || 1, sh2("M-18 -24 h36 l-4 34 q-14 8 -28 0z", col || BONE, 1) + ln2("M18 -16 q14 0 12 12 q-2 10 -14 8", 3)); }
function drops(x, y, t, n) { var s = ""; for (var i = 0; i < (n || 6); i++) { var p = (t * 1.6 + hash(i)) % 1; s += '<path d="M' + f(x + (hash(i + 2) - 0.5) * 14) + ' ' + f(y + p * 60) + ' q3 5 0 7 q-3 -2 0 -7z" fill="#7fb0d8" stroke="' + BLUE + '" stroke-width="1"/>'; } return s; }
function shield(x, y, s, t) { return G(x, y, s, '<circle r="' + f(96 + Math.sin(t * 3) * 4) + '" fill="url(#glowB)"/>' + sh2("M0 -86 L70 -60 C70 10 50 54 0 86 C-50 54 -70 10 -70 -60Z", "#9fb8cc", 1, 3) + sh2("M0 -70 L56 -50 C56 6 40 42 0 68Z", "#b5c9d8", 0, 0) + beatHeart(0, 2, 28, t)); }
function cloud(x, y, s, t, rain) { var r = ""; if (rain) for (var i = 0; i < 8; i++) { var p = (t * 1.4 + hash(i)) % 1; r += ln2("M" + f(-34 + i * 10) + " " + f(16 + p * 40) + " l-3 8", 2, BLUE); } return G(x + Math.sin(t * 1.5) * 3, y, s, r + sh2("M-44 14 C-60 14 -60 -10 -42 -10 C-40 -30 -14 -34 -6 -20 C4 -38 34 -32 34 -12 C52 -12 54 14 36 14Z", "#b9bdc2", 1)); }
function checklist(x, y, items, u, t) { var s = R(x - 120, y - 20, 240, items.length * 58 + 50, BONE, 2.4, 6) + R(x - 40, y - 34, 80, 24, PUTTY, 2, 5); for (var i = 0; i < items.length; i++) { var yy = y + 30 + i * 58, k = (u - 0.4 - i * 0.7) / 0.35; s += R(x + 74, yy - 18, 32, 32, PAPER, 2.2, 4) + T(items[i], x + 62, yy + 8, 20, INK, 800, "start"); if (k > 0) s += G(x + 90, yy, pop(k), ln2("M-10 0 l8 9 l16 -20", 5, OLIVE)) + ln2("M" + f(x + 60) + " " + f(yy + 2) + " h" + f(-150 * ease(k)), 2, GREY); } return s; }
function spoon(x, y, rot, sugar) { return G(x, y, 1, ln2("M0 0 L0 -60", 5, "#9aa3ad") + '<ellipse cx="0" cy="8" rx="10" ry="13" fill="#9aa3ad" stroke="' + INK + '" stroke-width="2"/>' + (sugar ? '<ellipse cx="0" cy="5" rx="7" ry="6" fill="#fffefa" stroke="' + INK + '" stroke-width="1"/>' : ""), rot); }
function bag(x, y, s, inner) { return G(x, y, s, ln2("M-14 -60 q14 -26 28 0", 4) + sh2("M-36 -60 h72 l8 70 h-88z", "#d8b98a", 1) + (inner || "")); }
function molecule(x, y, s, rot, col) { var p = ""; for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3; p += (i ? " L" : "M") + f(Math.cos(a) * 14) + " " + f(Math.sin(a) * 14); } return G(x, y, s, '<circle r="26" fill="url(#glowO)" opacity=".55"/>' + sh2(p + "Z", col || "#f2c26a", 0, 2.4) + c2(14, 0, 4, ORANGE, 1.4) + c2(-14, 0, 4, BLUE, 1.4) + ln2("M14 0 l14 -8 M-14 0 l-14 8", 2.4), rot); }
function gauge(x, y, r, v, t, lab, zones) {
  var s = '<g transform="translate(' + f(x) + ' ' + f(y) + ')">' + sh2("M" + (-r - 16) + " 10 A" + (r + 16) + " " + (r + 16) + " 0 0 1 " + (r + 16) + " 10 Z", BONE, 0, 2.6);
  var cs = zones || [GREEN, "#e0b04a", ORANGE]; for (var i = 0; i < 3; i++) { var a0 = Math.PI + i * Math.PI / 3, a1 = a0 + Math.PI / 3; s += '<path d="M' + f(Math.cos(a0) * r) + ' ' + f(Math.sin(a0) * r) + ' A' + r + ' ' + r + ' 0 0 1 ' + f(Math.cos(a1) * r) + ' ' + f(Math.sin(a1) * r) + '" stroke="' + cs[i] + '" stroke-width="16" fill="none"/>'; }
  var a = Math.PI + clamp(v) * Math.PI + Math.sin(t * 9) * 0.02;
  return s + ln2("M0 0 L" + f(Math.cos(a) * (r - 6)) + " " + f(Math.sin(a) * (r - 6)), 5, INK) + c2(0, 0, 9, INK, 0) + (lab ? T(lab, 0, 46, 20, INK, 800) : "") + '</g>';
}
function hugPair(x, y, s, t, mz, mw) {   // زيزو والزوجة واقفين جنب بعض في حضن
  return woman(x + 34 * s / 0.5, y, s, t, { mood: mw || "laugh", tilt: -4, arms: [[-110, -200], [80, -168]] }) + zizo(x - 34 * s / 0.5, y, s, t, { mood: mz || "happy", tilt: 4, armFront: true, arms: [[-84, -170], [150, -300]] });
}

// ── 0: زيزو بيدّيها هدية وفلوس، وهي مبتسمة ابتسامة صغيرة ─────────
shot(0, camPush(180, 380, 1.08, 1.0), function (u, d, t) {
  var s = room(t) + zizo(110, 610, 0.5, t, { mood: "happy", arms: [[-84, -170], [150, -250]] }) + woman(255, 610, 0.5, t, { mood: "smug", arms: [[-110, -250], [80, -168]] });
  s += G(178, 488 + Math.sin(t * 3) * 2, 1, R(-22, -20, 44, 36, ORANGE, 2.2, 3) + '<rect x="-22" y="-20" width="44" height="36" fill="url(#hatch)"/>' + ln2("M0 -20 v36 M-22 -4 h44", 4, "#f2c26a") + ln2("M0 -20 q-12 -14 -14 0 M0 -20 q12 -14 14 0", 3, "#f2c26a"));
  for (var i = 0; i < 6; i++) { var p = (t * 0.5 + hash(i)) % 1; s += G(100 + hash(i + 1) * 160, 140 + p * 260, 1, R(-16, -9, 32, 18, "#a9c46a", 1.6, 2) + c2(0, 0, 4, "#7f9a4a", 1), Math.sin(t * 3 + i) * 30); }
  return s + floatHearts(t, 255, 300, 3, 60, 7);
});
// ── 1: علامة استفهام كبيرة: الهدية والفلوس مش هما ──────────────
shot(1, camPush(180, 360, 1.0, 1.08), function (u, d, t) {
  var s = room(t) + woman(180, 610, 0.56, t, { mood: "confused", arms: [[-80, -168], [100, -330]] });
  return s + qmark(180, 150, 1.6 + 0.1 * Math.sin(t * 5), t) + qmark(90, 210, 0.8, t + 1) + qmark(280, 220, 0.9, t + 2);
});
// ── 2: ١ يسمعها ─────────────────────────────────────────
shot(2, camPush(180, 340, 1.0, 1.06), function (u, d, t) { return numCard(1, "يسمعها", u, t, ear(70, 290, 0.9, t)); });
// ── 3: على الكنبة: هي بتحكي، زيزو بيسيب الموبايل على الترابيزة الأول، وبعدين يلف ويبصلها ─────
shot(3, camPush(180, 420, 1.0, 1.12), function (u, d, t) {
  var k = ease((u - 1.3) / 0.9), kb = ease((u - 2.25) / 0.35), kl = ease((u - 2.5) / 0.55), s = room(t) + sofa(180, 540) + table(180, 572, 120);
  // الإيد: ماسك الموبايل قدامه ← بينزله للترابيزة ← بيرجّع إيده على رجله
  var hx = lerp(lerp(70, 140, k), 70, kb), hy = lerp(lerp(-250, -30, k), -150, kb);
  s += zizo(120, 548, 0.42, t, { sit: true, mood: kl > 0.5 ? "happy" : "n", look: lerp(0.3, 1, kl), tilt: 6 * kl, arms: [[-70, -200], [hx, hy]] });
  s += woman(250, 548, 0.42, t, { sit: true, talk: true, mood: kl > 0.8 ? "laugh" : "happy", look: -1, flip: true, arms: [[-80, -260], [80, -168]] });
  var px = lerp(120 + 70 * 0.42, 180, k), py = lerp(548 - 250 * 0.42 - 6, 561, k);
  s += phoneS(px, py, 0.8, lerp(0, 90, k), k < 0.98, t);
  if (k > 0.98) s += label(180, 561, 90, 615, "الموبايل", BLUE, (u - 2.2) / 0.5, 16);
  if (kl > 0) s += '<path d="M150 ' + f(368) + ' Q190 ' + f(350) + ' ' + f(lerp(150, 232, kl)) + ' 372" stroke="' + ORANGE + '" stroke-width="2.4" stroke-dasharray="5 6" fill="none" opacity="' + f(kl) + '"/>';
  if (kl > 0.8) s += heart(191, 352, 8, ROSE) + floatHearts(t, 200, 300, 6, 120, 9);
  return s;
});
// ── 4: كلام صغير رايح جاي، وكل رد بينوّر، وجوتمان ─────────────────
shot(4, camPush(180, 380, 1.05, 1.0), function (u, d, t) {
  var s = paper() + zizo(95, 610, 0.48, t, { mood: "happy", talk: Math.floor(u * 1.2) % 2 === 1, arms: [[-84, -170], [84, -170]] }) + woman(265, 610, 0.48, t, { flip: true, talk: Math.floor(u * 1.2) % 2 === 0, mood: "happy", arms: [[-84, -170], [84, -170]] });
  var msgs = ["شفت العصفورة؟", "فين؟ وريني!", "عملت كيكة", "تسلم إيدك"];
  for (var i = 0; i < 4; i++) { var a = 0.3 + i * 0.9, mine = i % 2 === 1; s += bubbleT(mine ? 120 : 240, 175 + i * 58, msgs[i], (u - a) / 0.4, mine ? 100 : 260, 208 + i * 58, 15); if (u > a + 0.5) s += G(mine ? 200 : 160, 175 + i * 58, pop((u - a - 0.5) / 0.4), c2(0, 0, 12, OLIVE, 1.6) + ln2("M-5 0 l3 4 l7 -8", 2.6, "#fff")); }
  return s + op((u - 3.2) / 0.4, numBox("جون جوتمان", 180, 420, 1, 16));
});
// ── 5: ٢ يشاركها ────────────────────────────────────────
shot(5, camPush(180, 340, 1.0, 1.06), function (u, d, t) {
  var house = G(70, 290, 0.9, sh2("M-40 0 v-40 l40 -34 l40 34 v40z", "#e8c77a", 1) + R(-10, -24, 20, 24, WOOD, 2));
  return numCard(2, "يشاركها", u, t, house);
});
// ── 6: استطلاع Pew: عمود بيطلع لـ٦٢٪ ──────────────────────
shot(6, camPush(180, 380, 1.0, 1.06), function (u, d, t) {
  var k = ease((u - 0.6) / 2.2), s = paper() + R(50, 150, 260, 380, BONE, 2.4, 8) + T("Pew", 180, 192, 26, BLUE, 900);
  for (var i = 0; i < 5; i++) s += ln2("M70 " + (480 - i * 60) + " h220", 1, PUTTY);
  s += R(120, 480 - 260 * k, 120, 260 * k, ORANGE, 2.4, 3) + '<rect x="120" y="' + f(480 - 260 * k) + '" width="120" height="' + f(260 * k) + '" fill="url(#hatch)"/>' + ln2("M60 480 h240", 3);
  s += numBox(ar(Math.round(62 * k)) + "٪", 180, 470 - 260 * k - 30, (u - 0.6) / 0.3, 26);
  s += op((u - 3) / 0.5, G(180, 560, 1, cup(-40, 0, 0.9) + G(30, -8, 0.7, sh2("M-30 -10 h60 v20 h-60z", "#cfe0e8", 1)) + T("شغل البيت", 0, 40, 18, INK, 800)));
  return s;
});
// ── 7: بيغسل كوبايته في الحوض، وبعدين بيفرد السرير ─────────────────────
shot(7, camMove([140, 420, 1.12], [240, 430, 1.0]), function (u, d, t) {
  var s = room(t), sc = Math.sin(t * 8) * 5;
  s += zizo(100, 640, 0.5, t, { mood: "happy", armFront: true, arms: [[20 + sc, -250], [70 + sc, -255]] });
  s += R(-60, 500, 240, 150, "#d8c9a6", 2.4, 3) + '<rect x="-60" y="500" width="240" height="150" fill="url(#hatch)"/>' + R(-70, 488, 260, 16, PUTTY, 2.4, 3) + R(60, 490, 90, 10, "#9fb8cc", 2, 4);
  s += ln2("M150 489 v-56 h-34 v14", 7, "#9aa3ad") + drops(116, 452, t, 7) + G(118 + sc * 0.4, 470, 1, cup(0, 0, 0.9));
  var k = ease((u - d * 0.45) / 1.2); s += R(205, 540, 160, 60, WOOD, 2.4, 4) + R(200, 470, 26, 130, "#8a6440", 2.4, 4);
  s += sh2("M226 " + f(540 - 6 + Math.sin(t * 6) * (1 - k) * 8) + " q70 " + f(-22 * (1 - k)) + " 140 0 v24 h-140z", "#9fb8cc", 1) + R(234, 520, 46, 18, BONE, 2, 8);
  if (k > 0.95) s += sparkle(290, 500, 10, t) + sparkle(340, 510, 8, t + 1);
  return s + label(118, 455, 60, 380, "كوبايته", OLIVE, (u - 0.6) / 0.6, 16) + label(320, 540, 300, 420, "السرير", OLIVE, (u - d * 0.45 - 0.6) / 0.6, 16);
});
// ── 8: ٣ الشكر ──────────────────────────────────────────
shot(8, camPush(180, 340, 1.0, 1.06), function (u, d, t) { return numCard(3, "الشكر", u, t, G(70, 290, 1, beatHeart(0, 0, 26, t))); });
// ── 9: قاعدين على سفرة الأكل، الأكل بيطلع منه بخار، وزيزو بيرفع صباعه ويقول تسلم إيدك ─────────────
function plateN(x, y, col) { return sh2("M" + (x - 38) + " " + y + " q38 22 76 0z", BONE) + sh2("M" + (x - 26) + " " + (y - 2) + " q26 -26 52 0z", col || "#c98a4a", 1); }
function dressH(x, y, sc, rot) {   // فستان على شماعة
  var b = ln2("M0 -66 v-8 q0 -8 7 -8 q7 0 7 7", 2.4) + ln2("M-34 -52 L0 -66 L34 -52", 3);
  b += sh2("M-14 -60 Q0 -52 14 -60 L30 -48 L22 -30 L16 -36 L18 -6 L40 54 Q0 64 -40 54 L-18 -6 L-16 -36 L-22 -30 L-30 -48Z", "#b86a8a", 1);
  b += ln2("M-18 -6 Q0 0 18 -6", 2.4) + c2(-12, 20, 3, BONE, 1) + c2(8, 32, 3, BONE, 1) + c2(16, 12, 3, BONE, 1) + c2(-6, 42, 3, BONE, 1);
  return G(x, y, sc, b, rot);
}
function chair(x, y) { return R(x - 34, y, 68, 96, WOOD, 2.4, 6) + '<rect x="' + f(x - 34) + '" y="' + y + '" width="68" height="96" fill="url(#hatch)"/>' + R(x - 22, y + 12, 44, 30, "#c9a06e", 2, 4); }
function diningTable(x, y, w) {   // سفرة بمفرش، بتغطي رجلين القاعدين وراها
  var s = sh2("M" + f(x - w / 2) + " " + y + " h" + w + " v150 h" + (-w) + "z", WOOD, 1);
  s += sh2("M" + f(x - w / 2 - 6) + " " + (y - 4) + " h" + (w + 12) + " v46 q" + f(-(w + 12) / 8) + " 12 " + f(-(w + 12) / 4) + " 0 q" + f(-(w + 12) / 8) + " 12 " + f(-(w + 12) / 4) + " 0 q" + f(-(w + 12) / 8) + " 12 " + f(-(w + 12) / 4) + " 0 q" + f(-(w + 12) / 8) + " 12 " + f(-(w + 12) / 4) + " 0z", BONE, 0);
  for (var i = 1; i < 6; i++) s += ln2("M" + f(x - w / 2 + i * w / 6) + " " + (y - 4) + " v44", 1.4, "#d9cdb2");
  return s;
}
shot(9, camPush(180, 420, 1.0, 1.1), function (u, d, t) {
  var up = ease((u - 0.3) / 0.4), s = room(t) + chair(105, 380) + chair(255, 380);
  s += zizo(105, 565, 0.5, t, { mood: "laugh", armFront: true, arms: [[-60, -200], [lerp(70, 120, up), lerp(-200, -360, up)]] });
  s += woman(255, 565, 0.5, t, { mood: u > 1.4 ? "laugh" : "happy", look: -1, arms: [[-60, -205], [60, -205]] });
  s += diningTable(180, 470, 300) + plateN(105, 466) + plateN(255, 466, "#a9c46a") + G(180, 462, 1, sh2("M-30 0 h60 l-6 -26 h-48z", "#c4532c", 1) + ln2("M-24 -26 q24 -12 48 0", 2.4)) + steam(180, 430, t + 0.5);
  s += cup(140, 462, 0.6) + cup(220, 462, 0.6);
  if (up > 0.6) s += G(164, 383 + Math.sin(t * 6) * 0, pop((u - 0.6) / 0.4), ln2("M0 0 v-15", 8, INK) + ln2("M0 0 v-15", 4.5, SKIN));
  s += bubbleT(140, 230, "تسلم إيدك!", (u - 0.4) / 0.4, 110, 310, 22);
  return s + (u > 1.4 ? floatHearts(t, 255, 330, 5, 80, 9) : "");
});
// ── 10: درع حوالين قلب: التقدير بيحمي الجواز ─────────────────────
shot(10, camPush(180, 340, 1.05, 1.0), function (u, d, t) {
  var s = paper() + G(180, 320, pop(u / 0.6), shield(0, 0, 1.3, t));
  for (var i = 0; i < 4; i++) { var a = t * 1.2 + i * 1.57, k = (u - 1.4) / 0.6; if (k > 0) s += op(k, arrow(180 + Math.cos(a) * 170, 320 + Math.sin(a) * 170, 180 + Math.cos(a) * 128, 320 + Math.sin(a) * 128, GREY, 3, 1) + crossMark(180 + Math.cos(a) * 125, 320 + Math.sin(a) * 125, 0.25, 1)); }
  return s + numBox("جامعة جورجيا", 180, 530, (u - 0.5) / 0.4, 18) + op((u - 2.6) / 0.4, T("التقدير", 180, 470, 26, ORANGE, 900));
});
// ── 11: ٤ أمان ──────────────────────────────────────────
shot(11, camPush(180, 340, 1.0, 1.06), function (u, d, t) { return numCard(4, "أمان", u, t, shield(70, 290, 0.45, t)); });
// ── 12: زعلانة وفوقها سحابة بتمطر، وزيزو بيحط إيده على كتفها ─────────
shot(12, camPush(180, 400, 1.0, 1.1), function (u, d, t) {
  var k = ease((u - d * 0.45) / 1.0), s = room(t);
  s += woman(230, 620, 0.52, t, { mood: k > 0.6 ? "happy" : "sad", arms: [[-80, -168], [80, -168]] });
  s += zizo(lerp(40, 125, ease((u - d * 0.3) / 1.2)), 620, 0.52, t, { mood: "n", look: 1, armFront: true, arms: [[-84, -170], [lerp(84, 165, k), lerp(-170, -315, k)]] });
  s += op(1 - k, cloud(230, 210, 1.1, t, true)) + op(k, sunS(260, 190, 24, t));
  return s + (k > 0.9 ? floatHearts(t, 200, 330, 4, 80, 8) : "");
});
// ── 13: كلمته كلمة: قايمة وعود بتتعلّم واحدة واحدة ────────────────
shot(13, camPush(180, 360, 1.0, 1.06), function (u, d, t) {
  var s = paper() + checklist(180, 160, ["أصلّح الحنفية", "أجيب العيش", "نخرج الخميس"], u, t);
  return s + zizo(180, 640, 0.36, t, { mood: "happy", arms: [[-84, -170], [110, -330]] });
});
// ── 14: ٥ التفاصيل الصغيرة: عدسة مكبرة على قلب صغير ───────────────
shot(14, camPush(180, 340, 1.0, 1.06), function (u, d, t) {
  var mg = G(70 + Math.sin(t * 2) * 6, 290, 0.9, heart(0, 0, 10, ROSE) + c2(0, 0, 28, "none", 4) + '<circle r="26" fill="#cfe0e8" opacity=".35"/>' + ln2("M20 20 l26 26", 8, "#8a6440"));
  return numCard(5, "التفاصيل", u, t, mg);
});
// ── 15: معلقتين سكر في الشاي، وبعدين شنطة فيها الحاجة اللي عايزاها ─────────
shot(15, camMove([180, 380, 1.08], [180, 400, 1.0]), function (u, d, t) {
  var s = paper(), half = d * 0.5;
  s += G(130, 330, 1.6, cup(0, 0, 1, "#f4efe0") + '<ellipse cx="0" cy="-22" rx="16" ry="4" fill="#a8743f"/>') + steam(130, 280, t);
  for (var i = 0; i < 2; i++) { var a = 0.4 + i * 1.0, p = clamp((u - a) / 0.7); if (p > 0 && p < 1) s += spoon(130 + 10, lerp(170, 280, ease(p)), lerp(-30, 0, p), p < 0.8); }
  s += numBox(ar(u > 2.1 ? 2 : 1) + " معلقة", 230, 210, (u - 1.0) / 0.4, 18);
  var k = ease((u - half) / 0.8);
  var kd = ease((u - half - 0.6) / 0.8);   // فستان طالع من الشنطة على شماعة
  s += op(k, G(255, 470 - 20 * (1 - k), 1.3, dressH(0, lerp(-20, -96, kd) + Math.sin(t * 3) * 2 * kd, 0.8, Math.sin(t * 2) * 4 * kd)) + bag(255, 470 - 20 * (1 - k), 1.3));
  if (kd > 0.9) s += sparkle(205, 300, 9, t) + sparkle(310, 320, 8, t + 1);
  s += woman(80, 640, 0.42, t, { mood: k > 0.7 ? "laugh" : "happy", arms: [[-84, -170], [84, -170]] });
  return s + (k > 0.8 ? floatHearts(t, 80, 380, 4, 60, 8) : "");
});
// ── 16: الحضن ───────────────────────────────────────────
shot(16, camPush(180, 400, 1.0, 1.15), function (u, d, t) {
  return room(t) + hugPair(180, 620, 0.55, t) + floatHearts(t, 180, 300, 7, 160, 10) + G(180, 190, pop(u / 0.5), beatHeart(0, 0, 34, t));
});
// ── 17: الحضن بيطلّع أوكسيتوسين ─────────────────────────────
shot(17, camPush(180, 380, 1.1, 1.0), function (u, d, t) {
  var s = paper() + hugPair(180, 640, 0.5, t);
  for (var i = 0; i < 7; i++) { var p = (t * 0.35 + i / 7) % 1, x = 180 + Math.sin(i * 2.3 + t) * (40 + p * 80), y = 380 - p * 220; s += op(Math.sin(p * Math.PI) * clamp(u / 0.6), molecule(x, y, 0.8 + hash(i) * 0.5, t * 40 + i * 30)); }
  return s + label(200, 260, 270, 200, "أوكسيتوسين", BLUE, (u - 0.8) / 0.6, 18) + op((u - 2.2) / 0.4, numBox("هرمون الارتباط", 180, 520, 1, 15));
});
// ── 18: عداد الهرمون عند الزوجة بيطلع لفوق ──────────────────────
shot(18, camPush(180, 380, 1.0, 1.06), function (u, d, t) {
  var k = ease((u - 1.5) / 2.5), s = paper() + numBox("جامعة نورث كارولينا", 180, 160, u / 0.4, 15);
  s += woman(90, 620, 0.5, t, { mood: "laugh", arms: [[-84, -170], [84, -170]] });
  s += R(220, 200, 70, 320, BONE, 2.6, 30) + R(232, 512 - 290 * k, 46, 290 * k, "#f2c26a", 0, 18) + '<rect x="232" y="' + f(512 - 290 * k) + '" width="46" height="' + f(290 * k) + '" fill="url(#hatch)"/>';
  for (var i = 0; i < 3; i++) s += molecule(255 + (i - 1) * 8, 470 - 120 * i * k, 0.6, t * 60 + i * 40);
  return s + arrow(320, 470, 320, 470 - 240 * k, ORANGE, 5, 1) + label(255, 512 - 290 * k, 160, 250, "أعلى", BLUE, (u - 3) / 0.5, 18);
});
// ── 19: ضغط الدم بينزل للأخضر ──────────────────────────────
shot(19, camPush(180, 360, 1.0, 1.08), function (u, d, t) {
  var v = lerp(0.85, 0.18, ease((u - 0.3) / 1.2));
  return paper() + gauge(180, 300, 110, v, t, "ضغط الدم") + op((u - 1.2) / 0.4, T("↓ أقل", 180, 440, 32, BLUE, 900)) + beatHeart(180, 540, 30, t, ROSE) + ecgLine(60, 300, 600, t);
});
function ecgLine(x0, x1, y, t) { var d = "", n = 60; for (var i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n, ph = ((i / n) * 3 - t * 0.8) % 1, yy = y; ph = (ph + 1) % 1; if (ph > 0.4 && ph < 0.45) yy -= 30; else if (ph >= 0.45 && ph < 0.5) yy += 16; d += (i ? " L" : "M") + f(x) + " " + f(yy); } return '<path d="' + d + '" stroke="' + ORANGE + '" stroke-width="3" fill="none"/>'; }
