// الولادة الطبيعية: مشهد لكل سطر (0 لـ25)، بستايل السكتش. العالم 640×1045، والكاميرا [x, y, zoom] والنص (320, 522).
// الرسمة المشتركة: قطاع جانبي في حوض ست حامل labSec() (وشها ناحية اليمين: البطن يمين والضهر شمال)،
// وفيه الرحم ورقبته وقناة الولادة والبيبي، وكل خطوة في الولادة اختيار فيها. الست في البيت هي استايل ٢ mama().

// ══════════════ ألوان ══════════════
var MUS = "#d98a86", MUSD = "#b9625e", AMN = "#d9eef3", AMND = "#a9cfdb", PLAC = "#a8484a", FET = "#f3c9ae", FETD = "#dba489",
    SECT = "#f6dccb", SECTD = "#eec5ae", BLAD = "#f3dc8c", RECT = "#c99a7a", CANAL = "#e9a3a0", CORD = "#c9d6e6", CORDD = "#8fa7c4",
    HORM = "#d9a43a", BRAINC = "#f0b9b4", SEPIA = "#e2cfa6", GLOVE = "#bfe0e6", ROOM = "#e8dcc4", WALL2 = "#efe4cd";

// ══════════════ القطاع المشترك ══════════════
// مكان القطاع في العالم: الأصل المحلي (0,0) عند (SX, SY) بمقاس SS
var SX = 320, SY = 500, SS = 0.88;
function wp(x, y) { return [SX + x * SS, SY + y * SS]; }
// قناة الولادة: من فتحة رقبة الرحم لبرة، وبعدين بتكمّل برة الجسم (عشان البيبي يطلع)
var CANP = [[-25, 250], [-24, 300], [-2, 362], [38, 428], [86, 520], [140, 640], [190, 760]];
// مسار نص راس البيبي وهو نازل: desc = 0 جوه الرحم، 0.8 الراس عند الفتحة، 1 الراس برة، 1.6 البيبي كله برة
var HEADP = [[0, 118], [-18, 210], [-22, 285], [2, 360], [40, 432], [88, 520], [150, 640], [210, 760]];
function headAt(desc) { return along(HEADP, clamp(desc / 1.8)); }

// الرحم: نقط الحافة الخارجية. sh = تصغير بعد الولادة (0..1)، con = انقباض (0..1)، dn = قد إيه القاع نازل
function uterusPts(o) {
  var P = [[30, -395], [150, -350], [220, -200], [230, -40], [190, 100], [110, 180], [20, 206], [-70, 192], [-125, 122], [-140, -20], [-130, -180], [-80, -332]];
  var sh = o.sh || 0, con = o.con || 0, dn = o.dn || 0, cx = 0, cy = 205;   // التصغير حوالين رقبة الرحم
  return P.map(function (q) {
    var k = lerp(1, 0.45, sh) * (1 - 0.035 * con), x = cx + (q[0] - cx) * k, y = cy + (q[1] - cy) * lerp(1, 0.4, sh) * (1 - 0.03 * con);
    if (q[1] < 100) y += dn * (100 - q[1]) / 500 * 220;   // القاع بينزل ورا البيبي
    return [x, y];
  });
}
function closedSmooth(P) { var Q = P.concat([P[0], P[1], P[2]]), d = smooth(Q.slice(0, P.length + 1)); return d + " Z"; }
function scaleAbout(P, cx, cy, k) { return P.map(function (q) { return [cx + (q[0] - cx) * k, cy + (q[1] - cy) * k]; }); }

// الجنين: راسه عند (0,0) نص قطرها 66، وشه ناحية الشمال (ضهر أمه)، وجسمه ملفوف لفوق. o.cry، o.awake، o.mold (تركيب عضم الجمجمة)
function fetusD(t, o) {
  o = o || {}; var g = "", br = Math.sin(t * 1.6) * 2;
  // الرجلين متنيين فوق
  g += tube([[70, -300], [10, -330], [-30, -290]], 40, FET) + E(-36, -282, 22, 14, FET, 2);
  g += tube([[100, -270], [40, -260], [10, -220]], 40, FETD) + E(4, -214, 22, 14, FETD, 2);
  // الجسم
  g += G(52, -160 + br, 1, E(0, 0, 78, 132, FET, 2.4) + '<ellipse rx="78" ry="132" fill="url(#hatch)"/>', -12);
  // الضهر: خط العمود
  g += '<path d="M96 -60 C120 -150 112 -230 80 -280" stroke="' + FETD + '" stroke-width="3" fill="none" stroke-dasharray="6 6"/>';
  // الدراع قدام الصدر
  g += tube([[10, -110], [-30, -80], [-34, -40]], 26, FETD) + circle(-36, -36, 13, FET, false, 2);
  // الراس
  g += circle(0, 0, 66, FET, false, 2.6);
  if (o.mold) { var m = o.mold; g += '<path d="M' + f(-8 + m * 6) + ' -66 C' + f(-4 + m * 6) + ' -30 ' + f(4) + ' 10 ' + f(10) + ' 64" stroke="' + INK + '" stroke-width="2" fill="none"/>'; }
  g += '<path d="M-40 -46 q-10 -14 6 -18 q-2 -10 14 -10" stroke="#7a5236" stroke-width="4" fill="none" stroke-linecap="round"/>';   // شعر خفيف
  g += circle(14, -6, 11, FETD, false, 1.8);   // الودن
  if (o.awake) g += E(-38, 6, 4, 6, INK, 0); else g += '<path d="M-46 4 q8 7 16 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  g += '<path d="M-64 18 q-9 6 0 14" fill="' + FET + '" stroke="' + INK + '" stroke-width="2"/>';   // المناخير
  if (o.cry) g += E(-50, 42, 9, 7 + 3 * Math.abs(Math.sin(t * 9)), "#7a3a30", 1.6);
  else g += '<path d="M-54 44 q6 3 12 -1" stroke="' + INK + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  return g;
}

// o: t، con (انقباض 0..1)، eff (رقة الرقبة 0..1)، dil (الفتحة 0..1)، desc (نزول البيبي)، sac (1 الكيس سليم، 0 فرقع)، leak (المية بتنزل 0..1)
//    flip (البيبي راسه لفوق 1 ← لتحت 0)، noBaby، sh (الرحم بيصغر)، plac (المشيمة: 0 مكانها، 1 نزلت برة)، glowU، glowC، arrowsC، cord
function labSec(o) {
  o = o || {}; var t = o.t || 0, g = "", con = o.con || 0, eff = o.eff || 0, dil = o.dil || 0, desc = o.desc || 0, sac = o.sac == null ? 1 : o.sac;
  // ── الجسم (قطاع جلد) ──
  var BODY = "M-232 -440 C-244 -300 -250 -150 -238 0 C-230 120 -246 240 -262 330 C-272 400 -230 440 -170 444 L-40 444 C10 444 60 444 120 444 L210 444 C200 380 186 330 190 300 C200 230 230 160 262 60 C292 -40 280 -180 250 -300 C232 -370 200 -420 180 -440 Z";
  g += '<path d="' + BODY + '" fill="' + SECT + '" stroke="' + INK + '" stroke-width="2.6"/><path d="' + BODY + '" fill="url(#hatch)" opacity=".5"/>';
  g += line(-240, -440, 190, -440, INK, 2, ' stroke-dasharray="10 8"') + line(-180, 444, 210, 444, INK, 2, ' stroke-dasharray="10 8"');
  // ── العمود الفقري والعجز والعصعص ──
  var SP = [[-200, -430], [-185, -300], [-172, -160], [-168, -40]];
  for (var i = 0; i < 6; i++) { var q = along(SP, i / 5.4); g += G(q[0] - 14, q[1], 1, R(-26, -26, 52, 46, BONE, 2, 8) + R(-58, -12, 30, 20, BONE, 1.8, 6)); }
  g += shape("M-190 -10 C-160 20 -150 60 -170 120 C-190 190 -196 250 -150 318 L-136 308 C-170 250 -166 190 -150 130 C-134 70 -140 30 -162 0 Z", BONE, true, 2.2);
  // ── المستقيم ──
  g += tube([[-130, 90], [-120, 200], [-110, 330], [-92, 438]], 26, RECT);
  // ── عضمة العانة والمثانة ──
  var bl = o.bladSq || 0;
  g += E(118, 258, lerp(44, 34, bl), lerp(26, 16, bl), BLAD, 2.2);
  g += G(168, 300, 1, E(0, 0, 22, 52, BONE, 2.4) + '<ellipse rx="22" ry="52" fill="url(#hatch)"/>', -18);
  // ── قناة الولادة (مقفولة، وبتوسع حوالين الراس) ──
  var hp = headAt(desc), CP = crPts(CANP.slice(0, 4), 10), cl = [], cr = [];
  var ext = [lerp(-25, -12, eff), lerp(250, 205, eff)];
  CP[0] = ext;
  for (i = 0; i < CP.length; i++) {
    var a = CP[Math.max(0, i - 1)], b = CP[Math.min(CP.length - 1, i + 1)], tx = b[0] - a[0], ty = b[1] - a[1], L0 = Math.hypot(tx, ty) || 1, nx = -ty / L0, ny = tx / L0;
    var dh = Math.hypot(CP[i][0] - hp[0], CP[i][1] - hp[1]), w = 9 + (o.noBaby ? 0 : 58 * clamp(1.25 - dh / 80)) * (desc > 0.2 ? 1 : 0);
    if (o.plac) { var pp = along(HEADP, clamp(0.12 + o.plac * 0.3)), dpp = Math.hypot(CP[i][0] - pp[0], CP[i][1] - pp[1]); w = Math.max(w, 9 + 40 * clamp(1.2 - dpp / 70)); }
    cl.push([CP[i][0] + nx * w, CP[i][1] + ny * w]); cr.push([CP[i][0] - nx * w, CP[i][1] - ny * w]);
  }
  g += '<path d="' + smooth(cl) + '" stroke="' + INK + '" stroke-width="20" fill="none" stroke-linecap="round"/><path d="' + smooth(cl) + '" stroke="' + CANAL + '" stroke-width="15" fill="none" stroke-linecap="round"/>';
  g += '<path d="' + smooth(cr) + '" stroke="' + INK + '" stroke-width="20" fill="none" stroke-linecap="round"/><path d="' + smooth(cr) + '" stroke="' + CANAL + '" stroke-width="15" fill="none" stroke-linecap="round"/>';
  // ── الرحم ──
  var UP = uterusPts({ sh: o.sh, con: con, dn: o.noBaby ? 0 : clamp(desc / 0.9) * 0.9 });
  var UD = closedSmooth(UP), IN = closedSmooth(scaleAbout(UP, 30, -60, lerp(0.92, 0.87, con)).map(function (q) { return [q[0], q[1] + 4]; }));
  if (o.glowU) g += op(o.glowU, '<path d="' + UD + '" fill="none" stroke="' + ORANGE + '" stroke-width="' + f(26 + 6 * Math.sin(t * 5)) + '" opacity=".35"/>');
  g += '<path d="' + UD + '" fill="' + (con > 0.3 ? MUSD : MUS) + '" stroke="' + INK + '" stroke-width="2.6"/>';
  if (con > 0) g += op(con, '<path d="' + UD + '" fill="' + MUSD + '"/>');
  g += '<path d="' + UD + '" fill="url(#hatch)"/>';
  g += '<path d="' + IN + '" fill="' + (sac > 0 ? AMN : "#e7eef0") + '" stroke="' + INK + '" stroke-width="1.6"/>';
  // ── رقبة الرحم: شفتين حوالين الفتحة ──
  var ax0 = [-8, 196], ax1 = ext, cw = lerp(26, 9, eff), gap = lerp(2, 70, dil);
  var dxA = ax1[0] - ax0[0], dyA = ax1[1] - ax0[1], LA = Math.hypot(dxA, dyA) || 1, nxA = -dyA / LA, nyA = dxA / LA;
  [1, -1].forEach(function (sd) {
    var o1 = gap / 2 + cw / 2, P1 = [ax0[0] + nxA * o1 * sd, ax0[1] + nyA * o1 * sd], P2 = [ax1[0] + nxA * o1 * sd, ax1[1] + nyA * o1 * sd];
    g += '<path d="M' + f(P1[0]) + ' ' + f(P1[1]) + ' L' + f(P2[0]) + ' ' + f(P2[1]) + '" stroke="' + INK + '" stroke-width="' + f(cw + 4) + '" stroke-linecap="round"/><path d="M' + f(P1[0]) + ' ' + f(P1[1]) + ' L' + f(P2[0]) + ' ' + f(P2[1]) + '" stroke="' + (o.glowC ? "#e98f6e" : MUS) + '" stroke-width="' + f(cw) + '" stroke-linecap="round"/>';
  });
  if (dil < 0.05 && sac > 0) g += line(ax0[0], ax0[1], ax1[0], ax1[1], INK, 1.6);
  if (o.glowC) g += op(o.glowC, '<circle cx="' + f((ax0[0] + ax1[0]) / 2) + '" cy="' + f((ax0[1] + ax1[1]) / 2) + '" r="' + f(70 + 6 * Math.sin(t * 5)) + '" fill="url(#glowO)" opacity=".5"/>');
  // ── المشيمة والحبل ──
  var plc = o.plac || 0, plcPos = plc > 0 ? along(HEADP, clamp(plc * 1.0)) : null;
  if (!o.noBaby || plc > 0 || o.placIn) {
    var PL = plc > 0 ? plcPos : [-92, -250], prot = plc > 0 ? 0 : 30;
    if (!(plc > 0)) PL = [lerp(-92, -60, o.sh || 0), lerp(-250, 40, o.sh || 0)];
    g += G(PL[0], PL[1], plc > 0 ? 0.62 : lerp(1, 0.62, o.sh || 0), shape("M-22 -90 C30 -70 40 40 -10 96 C-40 70 -50 -60 -22 -90 Z", PLAC, true, 2.4) + '<path d="M-14 -60 C6 -20 4 30 -12 70" stroke="#7d2f32" stroke-width="3" fill="none"/>', prot);
  }
  // ── البيبي ──
  if (!o.noBaby) {
    var fl = o.flip || 0, hd = hp, ang = 0;
    if (desc > 0.85) { var h2 = headAt(desc + 0.02); ang = (Math.atan2(h2[1] - hd[1], h2[0] - hd[0]) * 57.3 - 100) * clamp((desc - 0.85) / 0.4); }
    var baby = G(0, 0, 1, fetusD(t, { cry: o.cry, awake: o.awake, mold: o.mold }), ang);
    if (fl > 0) { baby = G(0, -100, 1, G(0, 100, 1, baby), fl * 180); }
    if (o.cord !== false && plc <= 0) { var cb = [hd[0] + 10, hd[1] - 90]; g += '<path d="M-80 -250 C-20 -260 -40 -170 ' + f(cb[0] - 20) + ' ' + f(cb[1] - 30) + ' S ' + f(cb[0]) + ' ' + f(cb[1] + 10) + ' ' + f(cb[0]) + ' ' + f(cb[1]) + '" stroke="' + CORDD + '" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-80 -250 C-20 -260 -40 -170 ' + f(cb[0] - 20) + ' ' + f(cb[1] - 30) + ' S ' + f(cb[0]) + ' ' + f(cb[1] + 10) + ' ' + f(cb[0]) + ' ' + f(cb[1]) + '" stroke="' + CORD + '" stroke-width="7" fill="none" stroke-dasharray="5 4"/>'; }
    g += G(hd[0], hd[1], 1, baby);
  }
  // ── الكيس قدام الراس (بيبوز من الفتحة) والمية ──
  if (sac > 0 && dil > 0.15 && !o.noBaby) { var bm = [(ax0[0] + ax1[0]) / 2, (ax0[1] + ax1[1]) / 2 + 10]; g += op(sac, E(bm[0] - 3, bm[1] + 4, lerp(10, 40, dil) * (1 + 0.05 * Math.sin(t * 6)), lerp(10, 28, dil), AMN, 2)); }
  if (o.leak > 0) {
    var LP = [[ext[0], ext[1] + 10]].concat(CANP.slice(1, 6));
    for (i = 0; i < 10; i++) { var pq = ((t * 0.6 + i / 10) % 1), qq = along(LP, pq * o.leak); g += op((1 - pq) * o.leak, dropS(qq[0], qq[1], 0.45, AMND)); }
  }
  // ── أسهم الانقباض ──
  if (o.arrowsC) {
    var A = o.arrowsC, pul = 0.5 + 0.5 * Math.sin(t * 4);
    [[300, -180, 240, -160], [300, 20, 245, 10], [-50, -470, -10, -400], [140, -450, 120, -380]].forEach(function (r) { g += op(A, arrow(r[0], r[1], lerp(r[0], r[2], 0.4 + 0.6 * pul), lerp(r[1], r[3], 0.4 + 0.6 * pul), ORANGE, 5, 1)); });
  }
  return g;
}
function sec(o) { return G(SX, SY, SS, labSec(o)); }

// ══════════════ رسومات تانية ══════════════
// برتقانة
function orange(x, y, s, t) { return G(x, y, s, circle(0, 0, 70, "#f0a23a", true, 2.6) + circle(-22, -24, 10, "#f8c97a", false, 0) + '<path d="M0 -70 q6 -16 2 -26" stroke="' + INK + '" stroke-width="4" fill="none"/>' + shape("M4 -86 C24 -108 52 -100 56 -88 C40 -80 20 -78 4 -86 Z", OLIVE, false, 2), Math.sin(t * 2) * 4); }
// باب مقفول بقفل
function lockedDoor(x, y, s, t, open) { var g = R(-90, -190, 180, 300, "#b98a54", 3, 6) + R(-70, -170, 140, 110, "none", 2, 4, ' stroke="#8a6a3e"') + R(-70, -40, 140, 120, "none", 2, 4, ' stroke="#8a6a3e"'); if (!open) g += G(0, 20, 1, '<path d="M-22 -10 V-30 A22 22 0 0 1 22 -30 V-10" stroke="' + STEELC + '" stroke-width="9" fill="none"/>' + R(-34, -12, 68, 56, "#d9a43a", 2.6, 8) + circle(0, 12, 7, INK, false, 0) + R(-3, 14, 6, 16, INK, 0)); return G(x, y, s, g); }
var STEELC = "#9aa0a6";
// ساعة حيطة عقاربها بتلف (sp سرعة)
function clockS(x, y, r, t, sp) { var a = t * (sp || 1) * 360, g = circle(0, 0, r, "#fbf6ea", false, 3.4) + circle(0, 0, r - 10, "none", false, 1.4); for (var i = 0; i < 12; i++) { var an = i / 12 * 6.283; g += line(Math.cos(an) * (r - 22), Math.sin(an) * (r - 22), Math.cos(an) * (r - 12), Math.sin(an) * (r - 12), INK, i % 3 ? 2 : 4); } g += G(0, 0, 1, line(0, 0, 0, -r * 0.5, INK, 7), a / 12) + G(0, 0, 1, line(0, 0, 0, -r * 0.75, ORANGE, 4), a) + circle(0, 0, 8, INK, false, 0); return G(x, y, 1, g); }
// رسم الطلقات: موجة على شريط. gapS المسافة بين الطلقات، widS عرض الطلقة، scroll التحريك
function ctgStrip(x, y, w, h, t, gapS, widS, k) {
  var g = card(x, y, w, h, "#fbf6ea"), d = "", base = y + h - 30, top = y + 40, off = t * 40;
  for (var i = 0; i <= 10; i++) g += line(x + 20, lerp(base, top, i / 10), x + w - 20, lerp(base, top, i / 10), "#e6d9bd", 1);
  for (var px = 0; px <= (w - 40) * clamp(k); px += 3) { var xx = px + off, ph = ((xx % gapS) + gapS) % gapS, v = ph < widS ? Math.sin(ph / widS * Math.PI) : 0; d += (px ? " L" : "M") + f(x + 20 + px) + " " + f(base - v * (base - top) * 0.85 - Math.sin(xx * 0.3) * 2); }
  return g + '<path d="' + d + '" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-linejoin="round"/>';
}
// مخ صغير من الجنب، والغدة النخامية منورة
function brainS(x, y, s, t, glow) { return G(x, y, s, shape("M-60 10 C-70 -40 -30 -70 10 -64 C50 -60 72 -30 64 6 C56 30 30 36 10 30 C-10 40 -50 40 -60 10 Z", BRAINC, true, 2.2) + '<path d="M-40 -20 q14 -16 30 -4 q14 -16 30 0 M-30 10 q16 -10 30 2 q14 -10 26 0" stroke="#c98f8a" stroke-width="2" fill="none"/>' + (glow ? '<circle cx="4" cy="44" r="' + f(16 + 4 * Math.sin(t * 6)) + '" fill="url(#glowO)"/>' : "") + circle(4, 42, 8, HORM, false, 2)); }
// الحوض من قدام: عضمتين وعجز وعانة، والأربطة. wid: قد إيه بيوسع، glow: الأربطة منورة
function pelvisF(x, y, s, t, wid, glow) {
  var g = "", dx = 14 * (wid || 0);
  [-1, 1].forEach(function (sd) {
    var hip = "M" + (sd * 30) + " -150 C" + (sd * 150) + " -190 " + (sd * 230) + " -150 " + (sd * 220) + " -60 C" + (sd * 210) + " 0 " + (sd * 170) + " 30 " + (sd * 150) + " 80 C" + (sd * 130) + " 130 " + (sd * 80) + " 160 " + (sd * 30) + " 150 C" + (sd * 60) + " 110 " + (sd * 100) + " 60 " + (sd * 70) + " 20 C" + (sd * 50) + " -20 " + (sd * 40) + " -80 " + (sd * 30) + " -150 Z";
    g += G(sd * dx, 0, 1, shape(hip, BONE, true, 2.6) + E(sd * 120, 70, 30, 34, "#e8dfca", 2));
  });
  g += shape("M-36 -160 L36 -160 C40 -100 26 -40 0 0 C-26 -40 -40 -100 -36 -160 Z", BONE, true, 2.4);   // العجز
  // الأربطة: بين العجز والحوض، وعند العانة
  var lc = glow ? ORANGE : "#c9a77a", lw = 7 + (glow ? 2 * Math.sin(t * 6) : 0);
  g += line(-30 - dx * 0.2, -120, -56 - dx, -110, lc, lw) + line(30 + dx * 0.2, -120, 56 + dx, -110, lc, lw) + line(-28, -60, -60 - dx, -40, lc, lw) + line(28, -60, 60 + dx, -40, lc, lw);
  g += R(-30 - dx, 138, 60 + 2 * dx, 24, glow ? "#f2b48f" : "#e8c9a0", 2, 8);
  if (glow) g += op(0.6, '<circle cx="0" cy="40" r="' + f(160 + 8 * Math.sin(t * 4)) + '" fill="url(#glowO)" opacity=".25"/>');
  return G(x, y, s, g);
}
// جمجمة البيبي من الجنب: عضمتين بيركبوا فوق بعض (m من 0 لـ1)
function skullSide(x, y, s, t, m) {
  m = clamp(m); var g = "", sq = 1 - 0.1 * m;
  g += E(0, 0, 130 * sq, 120, FET, 2.6);
  g += G(0, 0, 1, clipD("M-140 -130 L140 -130 L140 130 L-140 130 Z", shape("M" + f(-120 * sq) + " 30 C" + f(-130 * sq) + " -80 -40 -120 " + f(18 - 24 * m) + " -118 C" + f(10 - 24 * m) + " -40 " + f(14 - 24 * m) + " 20 " + f(30 - 24 * m) + " 60 C-40 90 -100 80 " + f(-120 * sq) + " 30 Z", "#f6e6d0", true, 2.2) + shape("M" + f(120 * sq) + " 30 C" + f(130 * sq) + " -80 40 -120 " + f(-18 + 24 * m) + " -118 C" + f(-10 + 24 * m) + " -40 " + f(-14 + 24 * m) + " 20 " + f(-30 + 24 * m) + " 60 C40 90 100 80 " + f(120 * sq) + " 30 Z", "#f1dcc0", true, 2.2)));
  g += op(1 - m, E(0, -112, 26, 12, "#f9d2c3", 1.6));   // اليافوخ
  // الوش من قدام شمال
  g += '<path d="M' + f(-125 * sq) + ' 20 q-16 26 -2 50" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' + '<path d="M' + f(-90 * sq) + ' 10 q10 8 22 0" stroke="' + INK + '" stroke-width="2.6" fill="none"/>';
  return G(x, y, s, g);
}
// منظر من فوق لمدخل الحوض (بيضاوي عرضي) وراس البيبي جواه بتلف: rot بالدرجات، والوش علامة
function inletTop(x, y, s, t, rot) {
  var g = E(0, 0, 220, 170, "#f4efe0", 3) + '<ellipse rx="220" ry="170" fill="url(#hatch)"/>' + E(0, 0, 170, 125, SECT, 2.4);
  g += T("ضهر الأم", 0, -190, 28, GREY, 800) + T("بطن الأم", 0, 216, 28, GREY, 800);
  // الراس: بيضاوي (الطول قدام-ورا للراس) + الوش
  g += G(0, 0, 1, E(0, 0, 118, 92, FET, 2.6) + '<path d="M-30 -60 Q0 -20 30 -60 M0 -20 V70" stroke="' + FETD + '" stroke-width="2.4" fill="none"/>' + G(-104, 0, 1, circle(0, 0, 22, ORANGE, false, 2.4) + T("وش", 0, 9, 22, "#fff", 900)), rot);
  return G(x, y, s, g);
}
// مولود من قدام: o.xr أشعة الصدر (رئة)، fill (0 مية، 1 هوا)، cry
function newborn(x, y, s, t, o) {
  o = o || {}; var g = "", kick = Math.sin(t * 5) * 6;
  g += tube([[-30, 120], [-60, 180 + kick], [-50, 240]], 40, FET) + tube([[30, 120], [60, 180 - kick], [50, 240]], 40, FET);
  g += tube([[-58, -40], [-110, 10 - kick], [-120, -40]], 32, FET) + tube([[58, -40], [110, 10 + kick], [120, -40]], 32, FET);
  g += E(0, 40, 80, 110, FET, 2.6) + '<ellipse cx="0" cy="40" rx="80" ry="110" fill="url(#hatch)"/>';
  if (o.cordStub) g += tube([[0, 70], [12, 110], [30, 140]], 12, CORD);
  if (o.xr) {
    var fi = clamp(o.fill || 0), br = 1 + 0.06 * Math.sin(t * 6) * fi;
    g += op(o.xr, E(0, 30, 74, 96, "#24323a", 2) + G(-30, 10, br, shape("M10 -50 C-30 -50 -40 0 -36 40 C-30 60 0 60 10 40 Z", fi > 0.5 ? "#f2a6a6" : "#9cc3d6", true, 2)) + G(30, 10, br, shape("M-10 -50 C30 -50 40 0 36 40 C30 60 0 60 -10 40 Z", fi > 0.5 ? "#f2a6a6" : "#9cc3d6", true, 2)) + line(0, -60, 0, -20, "#cfe3ea", 6));
  }
  g += circle(0, -120, 78, FET, false, 2.6) + circle(-76, -120, 14, FET, false, 2) + circle(76, -120, 14, FET, false, 2);
  g += '<path d="M-30 -186 q10 -16 26 -6 q10 -16 26 -2" stroke="#7a5236" stroke-width="4" fill="none" stroke-linecap="round"/>';
  if (o.cry) g += '<path d="M-38 -134 q12 -10 24 0 M14 -134 q12 -10 24 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>' + E(0, -86, 20, 14 + 5 * Math.abs(Math.sin(t * 8)), "#8a3a30", 2);
  else g += '<path d="M-38 -128 q12 8 24 0 M14 -128 q12 8 24 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-10 -92 q10 6 20 0" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
  g += circle(-44, -102, 10, "#f0a08e", false, 0).replace("<circle", '<circle opacity=".6"') + circle(44, -102, 10, "#f0a08e", false, 0).replace("<circle", '<circle opacity=".6"');
  return G(x, y, s, g);
}
// مشبك
function clamp_(x, y, s, k, rot) { return pbub(x, y, k, G(0, 0, s, R(-36, -10, 72, 20, "#5aa9c9", 2.4, 6) + R(-36, -10, 30, 20, "#4b8fac", 0, 4), rot)); }
// مقص
function scissors(x, y, s, open, rot) { var a = 14 * open; return G(x, y, s, G(0, 0, 1, R(-4, -100, 10, 110, STEELC, 2, 4) + circle(-10, 30, 18, "#c4532c", false, 3), a) + G(0, 0, 1, R(-6, -100, 10, 110, "#c7cbcf", 2, 4) + circle(12, 30, 18, "#c4532c", false, 3), -a) + circle(0, 0, 5, INK, false, 0), rot); }
// إيد بجوانتي (من فوق)
function gloveHand(x, y, s, rot) { return G(x, y, s, shape("M-40 40 L-44 -20 C-46 -40 -30 -42 -28 -24 L-26 -50 C-26 -70 -6 -70 -6 -50 L-4 -56 C-4 -76 16 -76 16 -56 L18 -48 C20 -66 38 -64 36 -44 L34 10 C50 -6 66 4 56 18 L30 50 C20 62 0 66 -20 62 Z", GLOVE, false, 2.4), rot); }
// جدار الرحم من جوه: ألياف عضلية متقاطعة حوالين أوعية دم. sq = انقباض (الأوعية بتتقفل)
function wallMesh(t, sq) {
  var g = R(-260, -200, 520, 400, MUS, 0) + '<rect x="-260" y="-200" width="520" height="400" fill="url(#hatch)"/>';
  for (var i = -6; i <= 6; i++) { var w = 10 + 4 * sq; g += line(i * 50 - 200, -220, i * 50 + 200, 220, MUSD, w, ' opacity=".7"') + line(i * 50 + 200, -220, i * 50 - 200, 220, MUSD, w, ' opacity=".7"'); }
  for (var j = 0; j < 3; j++) { var vx = -150 + j * 150, r = lerp(22, 3, sq); g += '<path d="M' + vx + ' -210 V210" stroke="' + INK + '" stroke-width="' + f(r * 2 + 4) + '"/><path d="M' + vx + ' -210 V210" stroke="' + BLOOD + '" stroke-width="' + f(r * 2) + '"/>'; if (sq < 0.6) for (var k = 0; k < 3; k++) { var p = ((t * 0.8 + k / 3) % 1); g += circle(vx, -200 + p * 400, 6, "#e06a5e", false, 1.2); } }
  return g;
}
// وش قرد صغير
function monkeyFace(x, y, s) { return G(x, y, s, circle(-58, -6, 22, "#7a5236", false, 2) + circle(58, -6, 22, "#7a5236", false, 2) + circle(0, 0, 62, "#8a6040", false, 2.6) + shape("M-40 -6 C-40 -40 -6 -40 0 -20 C6 -40 40 -40 40 -6 C44 30 20 48 0 48 C-20 48 -44 30 -40 -6 Z", "#e0b89a", false, 2) + circle(-16, -10, 5, INK, false, 0) + circle(16, -10, 5, INK, false, 0) + '<path d="M-12 26 q12 8 24 0" stroke="' + INK + '" stroke-width="2.4" fill="none"/>'); }
// راس بيبي صغيرة بوش في اتجاه dir (درجات)
function babyHeadDir(x, y, s, dir, t) { return G(x, y, s, circle(0, 0, 50, FET, false, 2.4) + G(0, 0, 1, circle(36, -8, 5, INK, false, 0) + '<path d="M46 10 q8 4 0 10" fill="' + FET + '" stroke="' + INK + '" stroke-width="2"/>' + '<path d="M30 26 q6 4 10 -2" stroke="' + INK + '" stroke-width="2" fill="none"/>', dir)); }
// غرفة بسيطة: حيطة وأرضية وشباك
function room(t, night) { return R(-600, -600, 1840, 1500, night ? "#d8cdb6" : WALL2, 0) + '<rect x="-600" y="-600" width="1840" height="1500" fill="url(#grid)" opacity=".5"/>' + R(-600, 860, 1840, 800, "#d9c29a", 2.4) + line(-600, 900, 1240, 900, "#b9a27a", 2) + R(380, 180, 200, 230, "#cfe3ea", 3, 6) + line(480, 180, 480, 410, INK, 2.4) + line(380, 295, 580, 295, INK, 2.4) + R(360, 160, 240, 24, "#b98a54", 2.4, 4); }
var BLOOD = "#b8483e";

// ══════════════ المشاهد ══════════════
var FL = 900;   // الأرض في مشاهد البيت

// 0: الست الحامل في البيت، إيدها على بطنها، وشباك أشعة يبيّن البيبي جوه
shot(0, camMove([340, 560, 1.0], [360, 560, 1.06]), function (u, d, t) {
  var s = room(t) + mama(250, FL, 1.08, t, { stand: 1, preg: 1, smile: 1, hand: [96, -330] });
  var xr = ease((u - 0.8) / 0.6);
  s += op(xr, line(380, 530, 440, 560, INK, 2.4, ' stroke-dasharray="8 6"'));
  s += pbub(480, 600, xr, circle(0, 0, 130, "#24323a", false, 3) + G(0, 10, 0.3, labSec({ t: t, cord: false })));
  s += qMark(500, 330, (u - 1.4) / 0.4, t, 0.8);
  return s;
});
// 1: راس قد البرتقانة، وباب مقفول ٩ شهور
shot(1, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper() + orange(180, 420, 1.3, t) + tag("الراس", 180, 270, (u - 0.6) / 0.4, ORANGE, 30);
  s += lockedDoor(470, 500, 1.0, t) + tag("٩ شهور", 470, 700, (u - 2.0) / 0.4, BLUE, 30);
  s += op(ease((u - 1.2) / 0.5), arrow(270, 420, 360, 440, ORANGE, 6, ease((u - 1.2) / 0.6)));
  s += qMark(320, 820, (u - 2.8) / 0.4, t, 0.9);
  return s;
});
// 2: القطاع: الرحم عضلة كبيرة، حوالي كيلو
shot(2, camMove([320, 520, 1.0], [330, 470, 1.08]), function (u, d, t) {
  var s = paper() + sec({ t: t, glowU: ease((u - 0.4) / 0.5) * (0.7 + 0.3 * Math.sin(t * 4)), con: 0.15 + 0.15 * Math.sin(t * 2) });
  var a = wp(210, -250); s += label(a[0], a[1], 600, 150, "الرحم", OLIVE, ease((u - 0.5) / 0.8));
  s += numBox("≈ ١ كجم", 170, 160, (u - 2.2) / 0.4, 26);
  return s;
});
// 3: رقبة الرحم: ٤ سم وقافلة
shot(3, camMove([330, 520, 1.1], [320, 740, 2.0]), function (u, d, t) {
  var s = paper() + sec({ t: t, glowC: ease((u - 0.8) / 0.5) });
  var a = wp(-16, 222); s += label(a[0], a[1], 230, 770, "رقبة الرحم", OLIVE, ease((u - 0.8) / 0.8), 13);
  var p0 = wp(-60, 196), p1 = wp(-70, 252), k = ease((u - 2.0) / 0.5);
  s += op(k, line(p0[0], p0[1], p1[0], p1[1], BLUE, 3) + line(p0[0] - 8, p0[1], p0[0] + 8, p0[1], BLUE, 3) + line(p1[0] - 8, p1[1], p1[0] + 8, p1[1], BLUE, 3) + T("٤ سم", p0[0] - 18, (p0[1] + p1[1]) / 2 + 6, 20, BLUE, 900, "end"));
  s += G(wp(60, 250)[0], wp(60, 250)[1], 0.22 * pop((u - 3.0) / 0.4), lockedDoor(0, 0, 1, t));
  return s;
});
// 4: البيبي بيقلب وراسه بتنزل لتحت: ٩٦٪
shot(4, camMove([320, 520, 1.0], [320, 500, 1.06]), function (u, d, t) {
  var fl = 1 - ease((u - 0.6) / 1.8);
  var s = paper() + sec({ t: t, flip: fl });
  s += op(ease((u - 0.4) / 0.4) * (fl > 0.05 ? 1 : 0), '<path d="M520 300 A120 120 0 0 1 520 520" stroke="' + ORANGE + '" stroke-width="6" fill="none"/>' + arrow(520, 480, 510, 530, ORANGE, 6, 1));
  s += numBox("٩٦٪", 160, 150, (u - 3.0) / 0.4, 30);
  var h = wp(0, 118); s += label(h[0] - 50, h[1], 120, 700, "الراس لتحت", ORANGE, ease((u - 2.6) / 0.6), 15);
  return s;
});
// 5: الأوكسيتوسين: من المخ للرحم
shot(5, camMove([300, 500, 1.0], [300, 520, 1.06]), function (u, d, t) {
  var s = room(t) + mama(250, FL, 1.08, t, { stand: 1, preg: 1, hand: [96, -330] });
  var hx = 250 + 6 * 1.08, hy = FL + (-518) * 1.08;
  s += pbub(hx, hy, ease((u - 0.3) / 0.4), brainS(0, 0, 0.62, t, 1));
  var P = [[hx + 4, hy + 30], [hx + 10, hy + 90], [hx + 40, hy + 160], [hx + 80, hy + 220], [hx + 110, hy + 270]];
  if (u > 0.8) s += flow(P, t, 7, HORM, 0.5, 7, ease((u - 0.8) / 1.2));
  s += pbub(390, 560, ease((u - 1.4) / 0.5), circle(0, 0, 90, "#24323a", false, 3) + G(0, 0, 0.26, labSec({ t: t, cord: false, glowU: 1, con: 0.5 + 0.5 * Math.sin(t * 4) })));
  s += tag("الأوكسيتوسين", 320, 150, (u - 1.6) / 0.4, BLUE, 32);
  return s;
});
// 6: الرحم بينقبض ويرتاح: الطلقات
shot(6, camMove([320, 500, 1.0], [320, 500, 1.04]), function (u, d, t) {
  var c = 0.5 + 0.5 * Math.sin(t * 2.6), s = paper() + sec({ t: t, con: c, glowU: c, arrowsC: c });
  s += tag("انقباض", 160, 140, (u - 0.8) / 0.4 * (c > 0.5 ? 1 : 0.999), ORANGE, 30) + tag("الطلقة", 470, 140, (u - 2.2) / 0.4, ORANGE, 30);
  return s;
});
// 7: في الأول: كل ربع ساعة ونص دقيقة
shot(7, camMove([320, 520, 1.0], [320, 520, 1.04]), function (u, d, t) {
  var s = paper() + ctgStrip(40, 300, 560, 340, t, 260, 40, ease(u / 1.2));
  s += clockS(170, 790, 90, t, 0.6) + nb("كل ١٥ دقيقة", 420, 760, (u - 1.0) / 0.4, 22) + nb("٣٠ ثانية", 420, 850, (u - 2.0) / 0.4, 22);
  s += T("الطلقات", 320, 260, 34, INK, 900);
  return s;
});
// 8: بعدين: كل ٢ لـ٣ دقايق ودقيقة كاملة
shot(8, camMove([320, 520, 1.0], [320, 520, 1.04]), function (u, d, t) {
  var g = lerp(260, 120, ease(u / 2.5)), w = lerp(40, 80, ease(u / 2.5));
  var s = paper() + ctgStrip(40, 300, 560, 340, t * 1.6, g, w, 1);
  s += clockS(170, 790, 90, t, 1.6) + nb("كل ٢-٣ دقايق", 420, 760, (u - 0.8) / 0.4, 22) + nb("دقيقة كاملة", 420, 850, (u - 2.2) / 0.4, 22);
  s += T("الطلقات", 320, 260, 34, INK, 900);
  return s;
});
// 9: كل طلقة بتشد الرقبة لفوق وتزق البيبي لتحت
shot(9, camMove([320, 500, 1.0], [320, 600, 1.25]), function (u, d, t) {
  var c = 0.5 + 0.5 * Math.sin(t * 2.6), s = paper() + sec({ t: t, con: c, eff: 0.25 * ease(u / d), desc: 0.04 * c });
  var a = wp(-110, 170), b = wp(150, 170), k = ease((u - 0.6) / 0.5);
  s += op(k, arrow(a[0] - 30, a[1] + 40, a[0] - 30, a[1] - 60, OLIVE, 6, 0.4 + 0.6 * c) + arrow(b[0] + 20, b[1] + 40, b[0] + 20, b[1] - 60, OLIVE, 6, 0.4 + 0.6 * c));
  var h = wp(0, -60); s += op(ease((u - 1.6) / 0.5), arrow(h[0], h[1], h[0], h[1] + 120, ORANGE, 8, 0.4 + 0.6 * c));
  s += tag("لفوق", 120, 820, (u - 0.8) / 0.4, OLIVE, 28) + tag("لتحت", 500, 820, (u - 1.8) / 0.4, ORANGE, 28);
  return s;
});
// 10: الرقبة بتقصر وترق لحد ما تختفي
shot(10, camMove([320, 700, 1.8], [320, 700, 2.1]), function (u, d, t) {
  var e = ease((u - 0.2) / (d - 0.6)), s = paper() + sec({ t: t, eff: lerp(0.25, 1, e), con: 0.3 + 0.3 * Math.sin(t * 2.6), glowC: 0.6 });
  s += G(0, 0, 1, '') + nb(lerp(4, 0, e).toFixed(1).replace(".", "٫").replace(/\d/g, function (q) { return "٠١٢٣٤٥٦٧٨٩"[q]; }) + " سم", 230, 880, 1, 16);
  return s;
});
// 11: بتفتح من ٠ لـ١٠ سم، قد راس البيبي
shot(11, camMove([320, 680, 1.6], [320, 660, 1.5]), function (u, d, t) {
  var dl = ease((u - 0.4) / (d - 1.2)), s = paper() + sec({ t: t, eff: 1, dil: dl, con: 0.3 + 0.3 * Math.sin(t * 2.6) });
  var n = Math.round(dl * 10);
  s += inset(440, 520, 80, circle(0, 0, 90, MUS, true, 2) + circle(0, 0, lerp(3, 70, dl), "#24323a", false, 2) + op(dl, circle(0, 0, lerp(3, 66, dl), FET, false, 1.6)), ease((u - 0.3) / 0.4));
  s += numBox(ar(n) + " سم", 440, 640, (u - 0.5) / 0.4, 18);
  return s;
});
// 12: أطول مرحلة: ١٢ ساعة أو أكتر
shot(12, camMove([320, 520, 1.0], [320, 520, 1.06]), function (u, d, t) {
  var s = paper() + clockS(320, 460, 190, t, 8);
  s += numBox(ar(counter(u, 0.3, 2.4, 0, 12)) + "+ ساعة", 320, 760, (u - 0.2) / 0.4, 30);
  s += tag("أول ولادة", 320, 200, (u - 1.0) / 0.4, BLUE, 30);
  return s;
});
// 13: الكيس بيفرقع والمية بتنزل
shot(13, camMove([320, 660, 1.45], [320, 700, 1.55]), function (u, d, t) {
  var pp = 1.4, br = u > pp, s = paper() + sec({ t: t, eff: 1, dil: 0.6, sac: br ? 0 : 1, leak: br ? ease((u - pp) / 0.5) : 0, desc: 0.05 });
  var c = wp(-10, 236); if (br) s += sparkle(c[0], c[1], t, 1 - ease((u - pp) / 0.8), 6, 60);
  s += tag("الكيس", 150, 560, (u - 0.3) / 0.4, BLUE, 26) + (br ? tag("المية بتنزل", 470, 900, (u - pp - 0.3) / 0.4, BLUE, 26) : "");
  return s;
});
// 14: الفتحة ١٠: الدفع مع كل طلقة
shot(14, camMove([320, 560, 1.1], [320, 640, 1.25]), function (u, d, t) {
  var c = 0.5 + 0.5 * Math.sin(t * 3), dsc = lerp(0.05, 0.45, ease(u / d)) + 0.03 * c;
  var s = paper() + sec({ t: t, eff: 1, dil: 1, sac: 0, desc: dsc, con: c, arrowsC: c, glowU: c });
  s += numBox("١٠ سم", 160, 160, (u - 0.2) / 0.4, 24) + tag("ادفعي!", 470, 160, (u - 1.8) / 0.4 * (c > 0.3 ? 1 : 0.999), ORANGE, 32);
  return s;
});
// 15: الحوض بيوسع شوية: الريلاكسين بيليّن الأربطة
shot(15, camMove([320, 500, 1.0], [320, 500, 1.06]), function (u, d, t) {
  var w = ease((u - 1.6) / 1.4), s = paper() + pelvisF(320, 520, 1.3, t, w, u > 1.2);
  s += tag("الحوض", 320, 230, (u - 0.3) / 0.4, OLIVE, 30) + tag("الريلاكسين", 320, 830, (u - 1.4) / 0.4, BLUE, 30);
  if (w > 0) s += op(w, arrow(150, 520, 60, 520, ORANGE, 6, w) + arrow(490, 520, 580, 520, ORANGE, 6, w));
  return s;
});
// 16: عضم الجمجمة بيركب فوق بعض والراس تصغر
shot(16, camMove([320, 500, 1.0], [320, 500, 1.06]), function (u, d, t) {
  var m = ease((u - 0.8) / 1.4), s = paper() + skullSide(320, 480, 1.6, t, m);
  s += tag("عضم الجمجمة", 320, 190, (u - 0.2) / 0.4, OLIVE, 28);
  if (m > 0) s += op(m, arrow(140, 470, 210, 470, ORANGE, 6, 1) + arrow(500, 470, 430, 470, ORANGE, 6, 1));
  s += op(ease((u - 2.0) / 0.4), '<circle cx="320" cy="470" r="' + f(lerp(200, 175, m)) + '" fill="none" stroke="' + BLUE + '" stroke-width="5" stroke-dasharray="14 10"/>') + tag("الراس تصغر", 320, 790, (u - 2.2) / 0.4, ORANGE, 28);
  return s;
});
// 17: البيبي بيلف: يدخل بجنبه، ووشه يلف ناحية ضهر أمه
shot(17, camMove([320, 500, 1.0], [320, 500, 1.04]), function (u, d, t) {
  var r = lerp(90, 0, ease((u - 2.0) / 1.8));   // ٩٠ = الوش للجنب، ٠ = الوش لضهر الأم (فوق)
  var s = paper() + inletTop(320, 500, 1.15, t, r - 90);
  s += tag("بجنبه", 140, 830, (u - 0.8) / 0.4, BLUE, 28) + tag("وشه لضهر أمه", 430, 830, (u - 3.2) / 0.4, ORANGE, 28);
  s += op(ease((u - 2.0) / 0.4) * (r > 2 ? 1 : 0), '<path d="M470 330 A220 170 0 0 0 330 270" stroke="' + ORANGE + '" stroke-width="6" fill="none"/>' + arrow(350, 272, 320, 268, ORANGE, 6, 1));
  return s;
});
// 18: الراس الأول، وبعدها كتف ورا كتف، والجسم كله
shot(18, camMove([340, 700, 1.1], [380, 800, 0.95]), function (u, d, t) {
  var dsc = lerp(0.6, 1.55, ease((u - 0.2) / (d - 0.6)));
  var s = paper() + sec({ t: t, eff: 1, dil: 1, sac: 0, desc: dsc, con: 0.4, cord: true });
  s += tag("الراس", 470, 560, (u - 0.5) / 0.4, ORANGE, 28) + tag("كتف", 470, 640, (u - 2.0) / 0.4, BLUE, 26) + tag("كتف", 470, 720, (u - 2.6) / 0.4, BLUE, 26);
  return s;
});
// 19: صدره بيتعصر، المية تطلع من الرئة، وأول نفس مع أول صرخة
shot(19, camMove([320, 500, 1.0], [320, 480, 1.08]), function (u, d, t) {
  var fi = ease((u - 2.6) / 0.8), sq = 1 - ease((u - 1.8) / 0.6), s = paper();
  s += newborn(320, 560, 1.4 * (1 - 0.04 * sq * Math.abs(Math.sin(t * 4))), t, { xr: ease((u - 0.3) / 0.4) * (1 - ease((u - 3.4) / 0.5)), fill: fi, cry: u > 3.4 });
  if (u > 0.8 && u < 2.6) for (var i = 0; i < 5; i++) { var p = (t * 0.8 + i / 5) % 1; s += op(1 - p, dropS(320 + (i - 2) * 16, 420 - p * 160, 0.45, AMND)); }
  s += tag("المية بتطلع", 150, 180, (u - 0.9) / 0.4, BLUE, 26) + (u > 3.4 ? bubble("واااء!", 480, 240, (u - 3.4) / 0.4, 36) : "") + tag("أول نفس", 320, 930, (u - 2.8) / 0.4, ORANGE, 30);
  return s;
});
// 20: الحبل السري بيتقفل ويتقص، ومفيهوش أعصاب
shot(20, camMove([320, 520, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var s = paper() + newborn(170, 500, 1.15, t, {}) + tube([[210, 590], [300, 640], [420, 600], [560, 660], [700, 640]], 22, CORD) + '<path d="' + smooth([[210, 590], [300, 640], [420, 600], [560, 660], [700, 640]]) + '" stroke="' + CORDD + '" stroke-width="4" fill="none" stroke-dasharray="8 6"/>';
  s += clamp_(330, 630, 1, (u - 0.5) / 0.3, -70) + clamp_(470, 612, 1, (u - 0.9) / 0.3, -100);
  var cut = u > 2.0, op_ = cut ? 0 : 1 - Math.abs(Math.sin(t * 6)) * 0.5;
  s += G(400, 560, 1.5, scissors(0, 0, 1, cut ? 0 : op_, 0)) + (cut ? sparkle(400, 616, t, 1 - ease((u - 2.0) / 0.6), 5, 50) : "");
  s += tag("الحبل السري", 320, 200, (u - 0.2) / 0.4, OLIVE, 28);
  if (u > 3.0) s += pbub(480, 360, ease((u - 3.0) / 0.4), card(-120, -50, 240, 100) + '<path d="M-90 0 q20 -24 40 0 t40 0 t40 0 t40 0" stroke="#d9a43a" stroke-width="5" fill="none"/>' + crossMark(0, 0, 0.9, 1)) + tag("مفيش أعصاب", 480, 470, (u - 3.3) / 0.4, ORANGE, 26);
  return s;
});
// 21: خلال نص ساعة المشيمة بتنزل
shot(21, camMove([320, 520, 1.0], [330, 640, 1.15]), function (u, d, t) {
  var pl = ease((u - 1.4) / (d - 1.6)), s = paper() + sec({ t: t, eff: 1, dil: 0.6, sac: 0, noBaby: true, sh: 0.4, plac: pl * 0.95 + (pl > 0 ? 0.05 : 0), con: 0.3 + 0.3 * Math.sin(t * 3) });
  s += clockS(130, 180, 70, t, 2) + nb("نص ساعة", 290, 180, (u - 0.6) / 0.4, 20);
  var pp = pl > 0 ? along(HEADP, clamp(pl)) : [-60, 40], q = wp(pp[0], pp[1]); s += label(q[0], q[1], 560, 330, "المشيمة", OLIVE, ease((u - 0.8) / 0.8));
  return s;
});
// 22: الرحم بينقبض جامد ويقفل الأوعية
shot(22, camMove([320, 520, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var sq = ease((u - 1.0) / 1.4), s = paper() + sec({ t: t, eff: 1, dil: 0.2, sac: 0, noBaby: true, sh: lerp(0.4, 0.6, sq), con: sq, glowU: sq, arrowsC: sq });
  s += inset(470, 300, 140, G(0, 0, 0.55, wallMesh(t, sq)), ease((u - 0.4) / 0.4));
  s += tag("الأوعية بتتقفل", 470, 480, (u - 2.0) / 0.4, OLIVE, 24);
  if (sq > 0.7) s += check(150, 160, (u - 3.0) / 0.4);
  return s;
});
// 23: الإنسان تقريبًا الوحيد اللي بيتولد ووشه بعيد عن أمه
shot(23, camMove([320, 520, 1.0], [320, 520, 1.05]), function (u, d, t) {
  var s = paper(), k1 = ease((u - 0.3) / 0.5), k2 = ease((u - 1.6) / 0.5);
  s += pbub(170, 470, k1, card(-140, -220, 280, 440) + monkeyFace(0, -110, 0.9) + babyHeadDir(0, 90, 1, -90, t) + arrow(0, 40, 0, -10, OLIVE, 6, 1) + T("وشه لأمه", 0, 190, 26, OLIVE, 900));
  s += pbub(470, 470, k2, card(-140, -220, 280, 440) + mama(-10, -40, 0.38, t, { smile: 1 }) + babyHeadDir(0, 90, 1, 90, t) + arrow(0, 150, 0, 195, ORANGE, 6, 1) + T("وشه بعيد", 0, 190, 26, ORANGE, 900));
  s += tag("القرد", 170, 200, (u - 0.6) / 0.4, GREY, 26) + tag("الإنسان", 470, 200, (u - 1.9) / 0.4, ORANGE, 26);
  return s;
});
// 24: من آلاف السنين الست مش بتولد لوحدها: الداية
shot(24, camMove([320, 520, 1.0], [320, 540, 1.06]), function (u, d, t) {
  var sep = 1 - ease((u - 3.6) / 0.8), s = R(-600, -600, 1840, 2000, SEPIA, 0) + '<rect x="-600" y="-600" width="1840" height="2000" fill="url(#hatch)"/>' + R(-600, FL, 1840, 600, "#c9b48a", 2);
  s += op(sep, mama(220, FL, 1.05, t, { preg: 1, hand: [96, -150] }) + flip(420, mom(420, FL, 1.0, t, { kneel: 1, hand: [60, -280], smile: 1 })));
  s += op(1 - sep, room(t) + mama(300, FL, 1.08, t, { stand: 1, smile: 1, hand: [100, -330] }) + G(400, 540, 0.45, newborn(0, 0, 1, t, {})) + sparkle(380, 520, t, 1, 6, 140));
  s += tag("الداية", 440, 330, (u - 1.6) / 0.4 * (sep > 0.3 ? 1 : 0.999), OLIVE, 30) + tag("أقدم المهن", 320, 180, (u - 2.8) / 0.4, ORANGE, 30);
  return s;
});
// 25: «ولو وصلت لحد هنا متنساش تدوس لايك وتابعنا»: كارت الصفحة، واللايك بينط، والإيد بتدوس «متابعة»
shot(25, camMove([320, 540, 1.0], [320, 530, 1.06]), function (u, d, t) {
  var tap = 2.3, pr = u > tap, s = paper() + pageCard(t, pr, pop((u - 0.1) / 0.4));
  var hp = ease((u - (tap - 0.8)) / 0.7) - ease((u - (tap + 0.3)) / 0.6), hx = lerp(600, 470, hp), hy = lerp(900, 670, hp) + (u > tap - 0.1 && u < tap + 0.1 ? 8 : 0);
  if (hp > 0.01) s += G(hx, hy, 1.1, shape("M0 0 L-8 -60 C-10 -76 8 -78 10 -62 L14 -20 L18 -30 C22 -44 38 -40 36 -26 L40 -30 C46 -42 60 -36 58 -22 L62 -24 C68 -34 82 -28 80 -14 L74 40 C70 60 54 70 34 70 L12 70 C0 60 -6 40 0 0 Z", SKINB, false, 2.4), -20);
  if (pr) s += sparkle(450, 655, t, ease((u - tap) / 0.4), 6, 170);
  s += likeIcon(130, 890, (u - 1.4) / 0.35, t);
  for (var i = 0; i < 3; i++) { var q = wrap(t * 0.7 + i / 3, 0, 1); s += op(ease((u - 1.5) / 0.3) * (1 - q), heart(130 + (i - 1) * 40, 830 - q * 120, 0.5, "#e0424b")); }
  return s;
});
